import {ManagePageEnum} from '@/apps/cmp-provisioning/src/app/core/enums/provisioning-pages.enum';
import {BreadcrumbProvisioningService} from '@/apps/cmp-provisioning/src/app/core/services/breadcrumb-provisioning-service/breadcrumb-provisioning.service';
import {
  AfterViewInit,
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {UntypedFormControl} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {Guid} from 'guid-typescript';
import * as _ from 'lodash';
import {Subject, Subscription, debounceTime, throttleTime} from 'rxjs';
import {
  CustomModalComponent,
  GoogleTagManagerService,
  GtmEvent,
  GtmType,
  GtmView,
  LanguagesService,
  ProfileService,
  SecureStorageService,
  SharedLibModule,
  ToastService
} from 'shared-lib';
import * as YAML from 'yaml';
import {CartCustomComponent} from '../../../components/cart-custom/cart-custom.component';
import {TemplateWizardComponent} from '../../../components/template-wizard/template-wizard.component';
import {TemplateWizardModule} from '../../../components/template-wizard/template-wizard.module';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {DeploymentActionEnum} from '../../../core/enums/deployment-action.enum';
import {ManageModeEnum} from '../../../core/enums/mange-mode-enum';
import {ToastLevelEnum} from '../../../core/enums/toast.enum';
import {WidgetConfigAction} from '../../../core/enums/widget-config-action.enum';
import {ManageRequestData} from '../../../core/models/ManageRequestData.model';
import {WidgetAction} from '../../../core/models/WidgetAction.model';
import {ProvisioningNavigationService} from '../../../core/services/provisioning-navigation/provisioning-navigation.service';
import {WidgetController} from './../../../controllers/widget-controller/widget.controller';
import {CartService} from './../../../core/services/cart-service/cart-service.service';
import {CatalogueService} from './../../../core/services/catalogue-service/catalogue.service';
import {DeploymentService} from './../../../core/services/deployment-service/deployment.service';
import {DynamicService} from './../../../core/services/dynamic-service/dynamic.service';

const REF_DATA_KEY = 'refData';

@Component({
  selector: 'aru-manage',
  templateUrl: './manage.component.html',
  styleUrls: ['./manage.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [
    SharedLibModule,
    CartCustomComponent,
    TranslocoModule,
    TemplateWizardModule
  ]
})
export class ManageComponent implements OnInit, AfterViewInit, OnDestroy {
  protected manageController = inject(ManageController);
  protected templateController = inject(TemplateController);
  protected widgetController = inject(WidgetController);
  protected activatedRoute = inject(ActivatedRoute);
  protected navigationService = inject(ProvisioningNavigationService);
  protected toastService = inject(ToastService);
  protected router = inject(Router);
  protected catalogueService = inject(CatalogueService);
  protected deploymentService = inject(DeploymentService);
  protected translocoService = inject(TranslocoService);
  protected languagesService = inject(LanguagesService);
  protected cartService = inject(CartService);
  protected breadcrumbProvisioningService = inject(
    BreadcrumbProvisioningService
  );
  protected googleTagManagerService = inject(GoogleTagManagerService);
  protected secureStorageService = inject(SecureStorageService);
  protected dynamicService = inject(DynamicService);
  protected profileService = inject(ProfileService);

  @ViewChild('templateWizard') templateWizard!: TemplateWizardComponent;

  @ViewChild('cancelCreationModal')
  private modalComponent!: CustomModalComponent;

  template: any | '' = '';
  templateId!: string;
  categoryId!: string;
  deploymentId!: string;
  typologyId!: string;
  routeSubscription?: Subscription;
  cartSubscription?: Subscription;
  loadCompleteSubscription!: Subscription;
  widgetActionSubscription!: Subscription;
  wizardStateSubscription!: Subscription;
  mode: ManageModeEnum = ManageModeEnum.Create;
  placeholders: any;
  confirmDismiss = new Subject<boolean>();
  changes = false;
  manageValid = false;
  cartData: any = null;
  guid: any = Guid.create().toString();

  constructor() {
    this.manageController.extraState =
      this.router.getCurrentNavigation()?.extras.state;
  }

  ngOnInit() {
    this.manageController.init();
    this.categoryId =
      this.activatedRoute.snapshot.paramMap.get('categoryId') ?? '';
    this.typologyId =
      this.activatedRoute.snapshot.paramMap.get('typologyId') ?? '';
    this.initData();
    this.initCart(
      this.mode === ManageModeEnum.Edit ? this.deploymentId : undefined
    );

    this.handleWidgetsActionRequest();
    this.googleTagManagerService.pageView(
      `${GtmView.DeploymentManage} - ${this.mode} - ${this.typologyId}`
    );
  }

  ngAfterViewInit() {
    this.wizardStateSubscription = this.templateWizard?.wizardState
      .pipe(throttleTime(600))
      .subscribe((v: boolean) => {
        this.manageValid = v;
      });
  }

  ngOnDestroy() {
    this.changes = false;
    this.manageController.cleanManageData();
    this.templateController.cleanTemplate();
    this.routeSubscription?.unsubscribe();
    this.cartService.destroyCart();
    this.cartSubscription?.unsubscribe();
    this.loadCompleteSubscription?.unsubscribe();
    this.breadcrumbProvisioningService.resetBreadcrumb();
    this.widgetActionSubscription?.unsubscribe();
    this.wizardStateSubscription.unsubscribe();
  }

  hasChanges(dirty: boolean) {
    this.changes = dirty;
  }

  submitData(form: UntypedFormControl) {
    const data = this.formatRetrievedData(form);
    const templateUpdated = this.templateController.interpolateOnTemplate(
      this.template,
      {
        typologyId: this.typologyId,
        controllerName: this.manageController.ControllerName,
        deploymentId: this.deploymentId,
        deploymentParentId: this.manageController.DeploymentParentId,
        categoryId: this.categoryId
      }
    );
    this.getCreate(templateUpdated, data).subscribe({
      next: (res) => {
        this.submitSuccessCallback(res.deploymentId || res?.metadata?.id, data);
      },
      error: (e) => {
        this.submitErrorsCallback(e);
      }
    });
  }

  getCreate(templateUpdated: any, data: any) {
    const create = templateUpdated?.services?.create;
    return _.isEmpty(create)
      ? this.deploymentService.createResource(
          this.manageController.ControllerName,
          this.manageController.DeploymentParentId,
          data
        )
      : this.dynamicService.dynamicAction(
          create.service,
          create.verb,
          create.url,
          true,
          data
        );
  }

  protected submitErrorsCallback(e: any) {
    if (e.status === 400 && e.error.errors) {
      this.submitErrorValidationCallback(e.error.errors);
    }
  }

  private submitErrorValidationCallback(errors: any) {
    errors.forEach((er: any) => {
      this.toastService.showToast(
        this.translocoService.translate(er.errorLabel, er.params),
        ToastLevelEnum.Danger,
        ''
      );
    });
    // handle to show errors under inputField
    // this.templateController.handleSubmitErrors(e.error.errors);
  }

  protected submitSuccessCallback(deploymentId: string, data: any) {
    this.goBackToProvisioningPage();

    const {
      typologies,
      nameTypology,
      deploymentName,
      typologyParent,
      deploymentParentId
    } = this.getQueryParams();

    const queryParams = `?typologies=${typologies}${
      nameTypology ? '&nameTypology=' + nameTypology : ''
    }&deploymentName=${deploymentName}&typologyParent=${typologyParent}&deploymentParentId=${deploymentParentId}`;

    const url =
      typologyParent && deploymentParentId
        ? `/#/${this.navigationService.getDeploymentPagePath(
            ManagePageEnum.DetailChild,
            this.categoryId,
            typologyParent,
            deploymentParentId,
            this.typologyId,
            deploymentId
          )}${queryParams}`
        : `/#/${this.navigationService.getDeploymentPagePath(
            ManagePageEnum.Detail,
            this.categoryId,
            this.typologyId,
            deploymentId
          )}${typologies ? '?typologies=Networking' : ''}`; // Perchè networking statico??

    this.toastService.showToast(
      this.translocoService.translate(
        this.template.action.messages.pendingCreation,
        {name: data.name}
      ),
      ToastLevelEnum.Success,
      this.template.action?.buttons
        ? this.translocoService.translate(this.template.action?.buttons)
        : '',
      url
    );
    this.emitGtmPurchaseEvent();

    this.googleTagManagerService.pushEvent({
      event: GtmEvent.CtaClick,
      link_text: 'PROVISIONING_FILE.PROVISIONING.CART.BTN_CONFIRM',
      link_url: ``,
      type: GtmType.StickyBar,
      name: this.template?.title,
      index: ''
    });

    this.ngOnDestroy();
  }

  private getQueryParams() {
    const deploymentParentId =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentParentId');
    const typologyParent =
      this.activatedRoute.snapshot.queryParamMap.get('typologyParent');
    const typologies =
      this.activatedRoute.snapshot.queryParamMap.get('typologies');
    const nameTypology =
      this.activatedRoute.snapshot.queryParamMap.get('nameTypology');
    const deploymentName =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentName');
    return {
      typologies,
      nameTypology,
      deploymentName,
      typologyParent,
      deploymentParentId
    };
  }

  protected setBreadcrumb() {
    this.breadcrumbProvisioningService.setBreadcrumbManage(
      this.categoryId,
      this.typologyId,
      this.template
    );
  }

  protected initData() {
    const manageData = this.activatedRoute.snapshot.data?.['manageData'];
    const content = YAML.parse(manageData.template.content);

    if (content) {
      this.templateController.saveTemplate(
        manageData.template.id,
        content.spec
      );
      this.setPageProperties();
    }
  }

  protected initCart(deploymentId?: string) {
    if (this.manageController.datasource?.context?.enableEcommerce) {
      this.manageController.hasCart = true;
      this.cartService.initCart(
        this.manageController.ControllerName,
        deploymentId,
        this.guid
      );
      this.cartSubscription = this.cartService.getCart$.subscribe((data) => {
        this.cartData = data;
      });
    }

    this.loadCompleteSubscription =
      this.manageController.loadComplete?.subscribe(() => {
        if (
          this.mode === ManageModeEnum.Edit &&
          this.manageController.GetReferenceValues
        ) {
          this.templateWizard.wizardForm.form?.markAsDirty();
        }
        this.manageController.updateCart();
      });
  }

  protected setPageProperties() {
    this.templateId = this.templateController.TemplateId;
    this.template = this.templateController.Template;
    this.template.dismissGuardModal = this.template.dismissGuardModal.create;
    this.manageController.setParsingMode(this.mode);
    this.setInitRefValues();
    this.setBreadcrumb();
  }

  protected setInitRefValues() {
    const refData = this.activatedRoute.snapshot.queryParams[REF_DATA_KEY];
    if (refData)
      this.manageController.saveReferenceValues(
        JSON.parse(this.secureStorageService.decriptData(refData))
      );
  }

  protected formatRetrievedData(form: UntypedFormControl) {
    const formatedData: any = {};
    // formatedData.typologyId = this.typologyId;
    // if (this.manageController.DeploymentParentId.length > 0)
    //   formatedData.parentId = this.manageController.DeploymentParentId;
    // formatedData.values = {};

    const formRawValues = form.getRawValue();
    Object.keys(formRawValues).forEach((section: any) => {
      Object.entries(formRawValues[section]).forEach((entry) => {
        const [key, value] = entry;
        formatedData[key] = value;
      });
    });

    return this.mergeUpgradableValues(formatedData);
  }

  private handleWidgetsActionRequest() {
    this.widgetActionSubscription = this.widgetController.HandleAction.pipe(
      debounceTime(200)
    ).subscribe(async (action: WidgetAction) => {
      switch (action.type) {
        case DeploymentActionEnum.Create:
          if (action.typologyId) {
            this.goToPage(action, ManagePageEnum.Create);
          }
          break;
        case DeploymentActionEnum.Detail:
          if (action.typologyId) this.goToPage(action, ManagePageEnum.Detail);
          break;
        case DeploymentActionEnum.Typology:
          if (action.typologyId) this.goToPage(action, ManagePageEnum.Typology);
          break;
        case WidgetConfigAction.Refresh:
          if (action.widgetTarget) {
            this.manageController.updateData$.next({
              key: `refresh_${action.widgetTarget}`,
              value: true
            });
          }
          break;
        case WidgetConfigAction.OpenModal:
          if (action.widgetTarget) {
            this.manageController.updateData$.next({
              key: `openModal_${action.widgetTarget}`,
              value: true
            });
          }
          break;
        default:
          break;
      }
    });
  }

  goToPage(action: any, pageEnum: ManagePageEnum) {
    this.catalogueService.getTypologyDetail(action.typologyId).subscribe({
      next: (typologyDetail: any) => {
        if (action.typologyId === 'blockStorage') {
          // DA ELIMINARE - Mock per Storage
          this.deploymentService.getStorages().subscribe({
            next: (res: any) => {
              if (res && res[0]) {
                typologyDetail.deploymentId = res[0].id || res[0].deploymentId;
                this.goTo(action, pageEnum, typologyDetail);
              }
            }
          });
        } else this.goTo(action, pageEnum, typologyDetail);
      },
      error: (error) => {}
    });
  }

  goTo(action: any, pageEnum: ManagePageEnum, typologyDetail: any) {
    let url = new URL(
      `${location.origin}/${this.navigationService.getDeploymentPagePath(
        pageEnum,
        typologyDetail.categoryId,
        typologyDetail.id,
        typologyDetail.deploymentId,
        typologyDetail.typologyChildId,
        typologyDetail.deploymentChildId,
        action.deploymentParentId
      )}`
    );

    this.setInitialReferenceValues(url, action.manageParams);

    window.open(
      // TODO: fix hashtag
      `#${url.pathname}${url.search}`,
      action.openTarget
    );
  }

  private setInitialReferenceValues(url: URL, manageParams: ManageRequestData) {
    if (manageParams && manageParams.initValues) {
      url.searchParams.append(
        REF_DATA_KEY,
        this.secureStorageService.cryptData(manageParams.initValues)
      );
    }
  }

  protected emitGtmPurchaseEvent() {
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.Purchase,
      ecommerce: {
        currency:
          this.cartData?.currency || this.profileService?.userProfile?.currency,
        value: this.cartData?.total || 0,
        transaction_id: this.guid,
        items: [
          {
            item_name: this.typologyId,
            item_id: this.typologyId,
            price: this.cartData?.total || 0,
            quantity: 1
          }
        ]
      },
      type: GtmType.StickyBar
    });
  }

  mergeUpgradableValues(formatedData: any) {
    formatedData = {
      ...formatedData,
      ...this.manageController.upgradableValues
    };
    return formatedData;
  }

  openConfirmCancelModal() {
    return this.modalComponent.open();
  }

  goBackToProvisioningPage() {
    this.navigationService.goBack(
      this.navigationService.getDeploymentPagePath(
        ManagePageEnum.Typology,
        this.categoryId,
        this.typologyId
      )
    );
  }

  dismissCallbackCancel() {
    this.confirmDismiss.next(true);
    this.ngOnDestroy();
  }

  closeCallbackCancel() {
    this.confirmDismiss.next(false);
  }

  checkValidWizard(valid: boolean) {
    this.manageValid = valid;
  }
}
