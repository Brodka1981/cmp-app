import {
  Component,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
  ViewContainerRef
} from '@angular/core';
import {
  ActivatedRoute,
  NavigationExtras,
  Params,
  Router
} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {firstValueFrom, Subscription, switchMap} from 'rxjs';
import {
  FolderModalComponent,
  GoogleTagManagerService,
  GtmEvent,
  GtmType,
  GtmView,
  OpaPolicyService,
  SecureStorageService,
  TableDynamicService,
  TableService,
  ToastService
} from 'shared-lib';
import * as YAML from 'yaml';
import {DeploymentActionEnum} from '../../../core/enums/deployment-action.enum';
import {ToastLevelEnum} from '../../../core/enums/toast.enum';
import {Opa} from '../../../core/models/Opa.model';

import {ManageModeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/mange-mode-enum';
import {ProvisioningNavigationService} from '@/apps/cmp-provisioning/src/app/core/services/provisioning-navigation/provisioning-navigation.service';
import {HttpClient} from '@angular/common/http';
import {SharedLibModule} from 'shared-lib';
import {DynamicModalComponent} from '../../../components/template-wizard/dynamic-modal/dynamic-modal.component';
import {ManageModalComponent} from '../../../components/template-wizard/manage-modal/manage-modal.component';
import {TemplateWizardModule} from '../../../components/template-wizard/template-wizard.module';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {ManagePageEnum} from '../../../core/enums/provisioning-pages.enum';
import {ManageRequestData} from '../../../core/models/ManageRequestData.model';
import {WidgetAction} from '../../../core/models/WidgetAction.model';
import {BreadcrumbProvisioningService} from '../../../core/services/breadcrumb-provisioning-service/breadcrumb-provisioning.service';
import {CatalogueService} from '../../../core/services/catalogue-service/catalogue.service';
import {DeploymentService} from '../../../core/services/deployment-service/deployment.service';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';
import {WidgetController} from './../../../controllers/widget-controller/widget.controller';
import {DeploymentDetailInfoListComponent} from './detail-sections/deployment-detail-info-list/deployment-detail-info-list.component';
import {DeploymentDetailInfoRightComponent} from './detail-sections/deployment-detail-info-right/deployment-detail-info-right.component';

const REF_DATA_KEY = 'refData';

@Component({
  selector: 'aru-deployment-detail',
  templateUrl: './deployment-detail.component.html',
  styleUrls: ['./deployment-detail.component.scss'],
  imports: [
    TranslocoModule,
    TemplateWizardModule,
    SharedLibModule,
    DeploymentDetailInfoListComponent,
    DeploymentDetailInfoRightComponent
  ]
})
export class DeploymentDetailComponent implements OnInit, OnDestroy {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private catalogueService = inject(CatalogueService);
  private deploymentService = inject(DeploymentService);
  private translocoService = inject(TranslocoService);
  private dynamicService = inject(DynamicService);
  private toastService = inject(ToastService);
  private tableService = inject(TableService);
  private tableDynamicService = inject(TableDynamicService);
  private opaPolicyService = inject(OpaPolicyService);
  private navigationService = inject(ProvisioningNavigationService);
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private breadcrumbProvisioningService = inject(BreadcrumbProvisioningService);
  private viewContainerRef = inject(ViewContainerRef);
  private googleTagManagerService = inject(GoogleTagManagerService);
  protected secureStorageService = inject(SecureStorageService);
  private http = inject(HttpClient);

  @ViewChild('dynamicHostComponent', {read: ViewContainerRef})
  dynamicContainerRef!: ViewContainerRef;

  deploymentDetail: any | null = null;
  deploymentId = '';
  categoryId = '';
  typologyId = '';
  typologyChildId = '';
  deploymentChildId = '';
  controllerName = '';
  changeServerStateError = false;
  modalSubscription: Subscription[] = [];
  languageSubscription: any;
  opaActions: any;
  activeTab: string | null = null;

  readonly actionType = DeploymentActionEnum;

  widgetActionSubscription!: Subscription;
  statusDeploymentSubjectSubscribe!: Subscription;

  templateTable: any = {};
  actionTableSelected: any;
  reloadAruWidgetHost = false;

  isDefault: boolean = false;

  onDeleting = false;

  @ViewChild('dynamicModal')
  private dynamicModalComponent!: DynamicModalComponent;

  @ViewChild('customFolderModal')
  private customFolderModalComponent!: FolderModalComponent;

  constructor() {
    window.scrollTo(0, 0);
  }
  ngOnInit(): void {
    this.activatedRoute.params
      .pipe(
        switchMap((params: any) => {
          return this.activatedRoute.params;
        })
      )
      .subscribe((data: any) => {
        this.initData();
      });

    //this.initData();
    this.widgetActionSubscription =
      this.widgetController.HandleAction.subscribe((action: WidgetAction) => {
        this.customAction(action);
      });
    /* Update status deployment - By SignalR */
    this.getStatusDeploymentSubjectSubscribe();
    this.googleTagManagerService.pageView(
      `${GtmView.DeploymentDetail} - ${
        this.typologyChildId ? this.typologyChildId : this.typologyId
      } `
    );
  }
  ngOnDestroy() {
    this.modalSubscription.forEach((subscription: Subscription) => {
      subscription.unsubscribe();
    });
    this.widgetActionSubscription?.unsubscribe();
    this.deploymentService.setStatusDeploymentSubject({});
    this.statusDeploymentSubjectSubscribe?.unsubscribe();
    this.breadcrumbProvisioningService.resetBreadcrumb();
    this.widgetController.updateInfo$.next(null);
    this.dynamicContainerRef.clear();
  }

  private initData(datafromRefresh?: any) {
    this.categoryId =
      this.activatedRoute.snapshot.paramMap.get('categoryId') ?? '';
    this.deploymentId =
      this.activatedRoute.snapshot.paramMap.get('deploymentId') ?? '';
    this.typologyChildId =
      this.activatedRoute.snapshot.paramMap.get('typologyChildId') ?? '';
    this.deploymentChildId =
      this.activatedRoute.snapshot.paramMap.get('deploymentChildId') ?? '';

    const detailData = this.activatedRoute.snapshot.data?.['detailData'];
    this.controllerName = detailData.controllerName;
    const deploymentData = datafromRefresh ?? detailData.deploymentData;
    this.typologyId = deploymentData?.deployment?.typology?.id;

    this.opaActions =
      deploymentData?.deployment?.actions || deploymentData?.actions || [];
    //this.opaActions = OpaMock;
    this.opaPolicyService.setPolicy(this.opaActions);

    this.updateDetailData(detailData.template, deploymentData);
  }
  private setBreadcrumb(deploymentData?: any) {
    this.breadcrumbProvisioningService.setBreadcrumbDetail(
      this.categoryId,
      this.typologyId,
      this.deploymentDetail,
      deploymentData
    );
  }

  getStatusDeploymentSubjectSubscribe() {
    this.statusDeploymentSubjectSubscribe =
      this.deploymentService.StatusDeploymentSubject.subscribe(
        async (obj: any) => {
          if (!this.onDeleting) {
            if (obj.deploymentId) {
              if (
                obj.deploymentId === this.deploymentId ||
                obj.deploymentId === this.deploymentChildId ||
                this.checkBlockStorageDeletingChild(obj)
              ) {
                this.refreshData();
                //N.B Gestione eliminazione (prox sprint)
              }
            }
          }
        }
      );
  }

  private checkBlockStorageDeletingChild(obj: any): boolean {
    const blockStorageChilds = this.catalogueService.getBlockStorageChildsId();
    return (
      this.typologyId === 'blockStorage' &&
      this.typologyChildId === '' &&
      blockStorageChilds.includes(obj.typology)
    );
  }

  private updateDetailData(template: any, deploymentData: any) {
    this.isDefault = deploymentData?.deployment?.properties?.default;
    const templateParsed = this.templateController.interpolateKbLinks(
      YAML.parse(template)
    );
    const templateUpdated = this.templateController.interpolateOnTemplate(
      templateParsed,
      deploymentData
    );
    this.checkOpa(templateUpdated?.spec?.details?.costList?.link?.action);
    this.checkOpa(templateUpdated?.spec?.details?.actions, true);
    this.checkOpa(templateUpdated?.spec?.details?.extraBtn, true);
    this.deploymentDetail = templateUpdated;
    this.setBreadcrumb(deploymentData);
  }

  private checkOpa(action: any, moreActions = false): void {
    if (action) {
      if (moreActions) {
        action.btn.forEach((btn: any) => {
          if (btn?.action?.skipOPA && btn?.action?.skipOPA === true) return;
          const action = btn.action?.alias
            ? btn.action?.alias
            : btn.action.type;
          const checkOpa = this.opaActions?.find((obj: Opa) =>
            [action]?.includes(obj.key)
          );
          btn.hidden = checkOpa ? false : true;
          btn.disabled = checkOpa?.disabled ?? true;
        });
        // const allDisabled = !(
        //   this.opaActions.length > 0 &&
        //   this.opaActions?.some((a: Opa) => a.disabled === false)
        // );
        // action.disabled = allDisabled;
      } else {
        const checkOpa = this.opaActions?.find((obj: Opa) =>
          [action?.alias, action.type]?.includes(obj.key)
        );
        action.hidden = checkOpa ? false : true;
        action.disabled = checkOpa?.disabled ?? true;
      }
    }
  }

  public customAction(action: WidgetAction): any {
    if (action.setActiveTab) return (this.activeTab = action.setActiveTab);

    if (action.disabled) return;

    if (action && action.modal) {
      this.setDynamicModal(action);
    } else {
      if (action.layout === 'table') {
        this.manageActionTable(action, action.modalData);
      } else {
        this.verifyActionType(action);
      }
    }
  }

  private setDynamicModal(action: WidgetAction) {
    let {modal, ...callBack} = action;
    this.dynamicContainerRef.clear();
    const hostedComponent = this.viewContainerRef.createComponent(
      DynamicModalComponent
    );

    if (action?.condition) {
      if (action?.condition?.value) modal = action?.condition?.modal;
    }

    hostedComponent.instance.fieldset = {...modal};
    hostedComponent.instance.fieldset.deleteConfirmKeyword =
      callBack.type == DeploymentActionEnum.Delete;

    hostedComponent.instance.btnDismissCallBack = this.verifyActionType.bind(
      this,
      callBack
    );
    if (modal?.closeCallBack)
      hostedComponent.instance.btnCloseCallBack = this.verifyActionType.bind(
        this,
        {
          ...modal?.closeCallBack,
          modalData: action?.modalData
        }
      );

    const hostedViewRef = this.dynamicContainerRef.insert(
      hostedComponent.hostView
    );
    hostedViewRef.detectChanges();
    hostedComponent.instance.open();
  }

  //da pulsante
  public verifyActionType(action: WidgetAction, modalCallbackData?: any): void {
    if (action && (action.type || action.key)) {
      let link_text = `${GtmView.DeploymentDetail} - ${
        this.typologyChildId ? this.typologyChildId : this.typologyId
      } - Action: ${action?.type || action?.key}`;
      if (action?.alias) link_text += ` - Alias: ${action.alias}`;
      this.googleTagManagerService.pushEvent({
        event: GtmEvent.CtaClick,
        type: GtmType.Card,
        link_text
      });
      switch (action.type || action.key) {
        case DeploymentActionEnum.Delete:
          action.redirectOnDeleting = true;
          this.execDynamicAction(action, this.deleteCallBack.bind(this), {
            modalData: modalCallbackData,
            callBackMessage: action.messages,
            param: action?.param,
            action
          });
          break;
        case DeploymentActionEnum.GenericCallBack:
          this.execDynamicAction(action, this.genericCallBack.bind(this), {
            modalData: modalCallbackData,
            callBackMessage: action.messages,
            param: action?.param,
            action
          });
          break;
        case DeploymentActionEnum.Detail:
          this.execDynamicAction(
            action,
            this.redirectToDetail.bind(this),
            action
          );
          break;
        case DeploymentActionEnum.Download:
          this.execDynamicAction(action, this.downloadFile, {
            modalData: modalCallbackData
          });
          break;
        case DeploymentActionEnum.Duplicate:
          this.execDynamicAction(action, this.redirectToDuplicate.bind(this), {
            modalData: modalCallbackData
          });
          break;
        case DeploymentActionEnum.Edit:
          this.execDynamicAction(action, this.redirectToEdit.bind(this), {
            modalData: modalCallbackData,
            scrollTo: action?.scrollTo,
            action
          });
          break;
        case DeploymentActionEnum.ManageContent:
          this.execDynamicAction(
            action,
            this.getManageContent.bind(this),
            action.manageParams
          );
          break;
        case DeploymentActionEnum.Undo:
        case DeploymentActionEnum.Associate:
          this.execDynamicAction(action, this.refreshData.bind(this), {
            modalData: modalCallbackData,
            callBackMessage: action.messages,
            param: action.param
          });
          break;
        case DeploymentActionEnum.Create:
        case DeploymentActionEnum.Snapshot:
          this.execDynamicAction(action, this.redirectToCreate.bind(this), {
            modalData: modalCallbackData,
            action
          });
          break;

        case DeploymentActionEnum.Start:
        case DeploymentActionEnum.Shutdown:
        case DeploymentActionEnum.Reset:
        case DeploymentActionEnum.Reinit:
        case DeploymentActionEnum.SetPassword:
        case DeploymentActionEnum.Restore:
          this.execDynamicAction(
            action,
            this.refreshData.bind(this),
            {
              action,
              modalData: modalCallbackData,
              callBackMessage: action.messages,
              param: action?.param
            },
            this.showErrorToast.bind(this)
          );
          break;
        case DeploymentActionEnum.Link:
          this.execDynamicAction(
            action,
            this.redirectToLink.bind(this),
            action
          );
          break;

        case DeploymentActionEnum.ChangePassword:
          this.execDynamicAction(
            action,
            this.changePasswordCallback.bind(this),
            {
              action,
              modalData: modalCallbackData
            },
            this.errorCallback.bind(this)
          );
          break;

        case DeploymentActionEnum.Console:
          this.execDynamicAction(action, this.redirectToConsole.bind(this), {
            action
          });
          break;
        case DeploymentActionEnum.TargetBlank:
          this.execDynamicAction(action, this.openInTargetBlank.bind(this), {
            action
          });
          break;
        case DeploymentActionEnum.TargetBlankCreate:
          this.openInTargetBlankCreate(action);
          break;
        case DeploymentActionEnum.Toggle:
          this.execDynamicAction(
            action,
            this.callbackActionToggle.bind(this),
            action
          );
          break;
        case DeploymentActionEnum.ToggleManage:
          const toggleAction = action.modalData.value
            ? action?.options?.true
            : action?.options?.false;
          // commentato per non inserire il valore del toggle nel body della callback
          // toggleAction.modalData = action.modalData;
          if (toggleAction)
            toggleAction?.type == DeploymentActionEnum.ManageContent
              ? this.getManageContent({
                  ...toggleAction.manageParams
                  // modalData: toggleAction.modalData
                })
              : this.setDynamicModal(toggleAction);
          break;
        case DeploymentActionEnum.ToggleOldValue:
          this.setToggleOldValue(action);
          break;
        case DeploymentActionEnum.CreateFormAndSubmit:
          this.execDynamicAction(action, this.createFormAndSubmit.bind(this), {
            ...action,
            action: {}
          });
          break;
        case DeploymentActionEnum.CustomFolderModal:
          this.customFolderModalComponent.fieldset = {
            title:
              action.alias == 'createFolder'
                ? 'PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.TITLE'
                : 'PROVISIONING.FOLDER.EXTERNAL_TAB.MODAL.CONNECT.TITLE',
            btnCloseLabel:
              'PROVISIONING.FOLDER.DETAIL.TABS.SERVICES_MODAL.BTN_CANCEL',
            btnDismissLabel:
              action.alias == 'createFolder'
                ? 'PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.BTN_CONFIRM'
                : 'PROVISIONING.FOLDER.EXTERNAL_TAB.MODAL.CONNECT.BTN_CONFIRM',
            serviceId:
              action.param?.deploymentId ||
              this.deploymentChildId ||
              this.deploymentId,
            typologyId: action.param?.typologyId ?? this.typologyId,
            createFolder: action.alias == 'createFolder',
            addService: action.alias == 'connectFolder'
          };
          let callbackAction = this.handlerCustomFolderModal;
          this.customFolderModalComponent.btnDismissCallBack =
            callbackAction.bind(this);
          this.customFolderModalComponent.open();
          break;
        case DeploymentActionEnum.CopyToClipBoard:
          this.execDynamicAction(
            action,
            this.copyToClipboard.bind(this),
            action
          );
          break;
        default:
          break;
      }
    }
  }

  private errorCallback(obj: any) {
    if (Array.isArray(obj?.error?.errors)) {
      obj?.error?.errors.forEach((err: any) => {
        const message = this.translocoService.translate(
          err.errorLabel,
          err.params
        );
        this.toastService.showToast(message, ToastLevelEnum.Danger);
      });
    }
  }

  private execDynamicAction(
    action: any,
    callBackFunc: (...args: any[]) => void,
    extra?: any,
    callBackFuncErr?: (...args: any[]) => void
  ) {
    if (action && action.type && action.verb && action.url && action.service) {
      // add dynamic bodyParams or queryParams
      let body: any = {};
      let params: any = {};

      if (action.queryParams && extra.modalData) {
        setApiParams(params, action.queryParams, extra.modalData);
      } else if (!action.queryParams && extra.modalData) {
        if (action.body) {
          setApiParams(body, action.body, extra.modalData);
        } else {
          body = extra.modalData;
        }
      }
      ///////////////////////////
      const httpMethod = action.verb.toUpperCase();

      this.onDeleting = action?.redirectOnDeleting || false;

      this.dynamicService
        .dynamicAction(
          action.service,
          httpMethod,
          action.url,
          action.loader ?? false,
          body,
          params
        )
        .subscribe({
          next: (data) => {
            callBackFunc({...data, extra});
          },
          error: (e) => {
            console.error(e);
            if (callBackFuncErr) {
              callBackFuncErr({...e, extra}, action.showErrorMessage);
            }
          }
        });
    } else {
      callBackFunc(extra);
    }

    function setApiParams(target: any, config: any, source: any) {
      config.forEach((params: string, i: any) => {
        const valueParams = source[params];
        if (typeof valueParams !== 'undefined') target[params] = valueParams;
      });
    }
  }

  private setQueryParamsOnActionUrl(action: any, keyValues: any) {
    let params = '?';
    let index = 0;
    action.queryParams.forEach((key: any) => {
      if (typeof keyValues[key] !== 'undefined') {
        params += `${index > 0 ? '&' : ''}${key}=${keyValues[key]}`;
        index++;
      } else {
        index = index > 0 ? index-- : index;
      }
    });
    action.url = `${action.url}${params}`;
  }

  private redirectToDetail(data: any): void {
    if (data.manageParams) {
      this.redirectToDetailChildWithManageParams(data.manageParams);
    } else {
      this.catalogueService.getTypologyDetail(data.typologyId).subscribe({
        next: (typologyDetail: any) => {
          if (data.typologyId === 'blockStorage') {
            // DA ELIMINARE - Mock per Storage
            this.deploymentService.getStorages().subscribe({
              next: (res: any) => {
                if (res && res[0]) {
                  typologyDetail.deploymentId =
                    res[0].id || res[0].deploymentId;
                  //this.goTo(action, pageEnum, typologyDetail);
                }
              }
            });
          } else {
            this.router.navigate(
              [
                this.navigationService.getDeploymentPagePath(
                  ManagePageEnum.Detail,
                  typologyDetail.categoryId,
                  data.typologyId,
                  data.deploymentId
                )
              ],
              {
                queryParams: {
                  typologies: typologyDetail.category,
                  nameTypology: typologyDetail.title
                }
              }
            );
          }
        },
        error: (error) => {}
      });
    }
  }

  private redirectToDetailChildWithManageParams(manageParams: any) {
    const {deploymentId, typologyId, deploymentParentId, deploymentParentName} =
      manageParams;

    const blockStorageChilds = this.catalogueService.getBlockStorageChildsId();

    if (deploymentParentId) {
      this.navigationService.goToDetailChild(
        deploymentId,
        typologyId,
        deploymentParentId,
        deploymentParentName,
        blockStorageChilds.includes(typologyId) ? deploymentParentId : null
      );
    }
  }

  private redirectToDuplicate(data: any): void {
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Duplicate,
          this.categoryId,
          this.typologyId,
          this.deploymentId
        )
      ],
      {
        state: {placeholders: data},
        queryParams: this.getQueryParamsNavigate()
      }
    );
  }

  private redirectToEdit(data: any): void {
    const editData: NavigationExtras = {};
    editData.state = {placeholders: data};
    editData.queryParams = this.getQueryParamsNavigate();
    let parentId = null;
    let rootId;
    if (data?.scrollTo) editData.fragment = data.scrollTo.fragment;
    if (data?.scrollTo?.callBack) editData.state = data?.scrollTo.callBack;
    if (
      data?.action?.deploymentParentId &&
      this.typologyChildId &&
      this.deploymentChildId
    ) {
      this.typologyId = this.typologyChildId;
      this.deploymentId = this.deploymentChildId;
    } else {
      const manageParams = data?.action?.manageParams;
      if (manageParams) {
        parentId = manageParams.deploymentParentId;
        rootId = this.deploymentId;
      }
    }
    this.getDeploymentParentId(data, editData, rootId);

    let {path, pathNewData} = this.getMoreActionPath(
      data?.action?.path,
      data?.action
    );

    if (parentId) {
      let deploymentRootName =
        this.activatedRoute.snapshot.queryParamMap.get('deploymentName');
      let typologyRoot = editData.queryParams['typologyParent'];
      editData.queryParams['deploymentParentId'] = parentId;
      editData.queryParams['typologyParent'] = this.typologyId;
      if (deploymentRootName) {
        editData.queryParams['deploymentRootId'] = rootId;
        editData.queryParams['typologyRoot'] = typologyRoot;
        editData.queryParams['deploymentRootName'] = deploymentRootName;
        editData.queryParams['deploymentParentName'] =
          this.deploymentDetail.spec.details.name;
      }
    } else {
      delete editData.queryParams['deploymentRootId'];
    }

    this.setInitRefValues(data, editData);
    let manageParams = this.getManageParams(data?.action, editData);

    this.router.navigate(
      [
        path
          ? path
          : this.navigationService.getDeploymentPagePath(
              ManagePageEnum.Edit,
              manageParams ? manageParams.categoryId : this.categoryId,
              manageParams ? manageParams.typologyId : this.typologyId,
              manageParams ? manageParams.deploymentId : this.deploymentId
            )
      ],
      path ? pathNewData : editData
    );
  }

  private getManageParams(data: any, editData: NavigationExtras) {
    let manageParams;

    if (data.row && data.manageParams && data.manageParams.deploymentParentId) {
      manageParams = data.manageParams;

      let typologyTarget = (manageParams as ManageRequestData).typologyId ?? '';
      for (const c in this.catalogueService.categories) {
        if (!manageParams.categoryId && typologyTarget) {
          manageParams.categoryId =
            this.catalogueService.categories[c].find(
              (t) => t.id === typologyTarget
            )?.categoryId || '';
        } else break;
      }
      if (editData.queryParams)
        editData.queryParams['deploymentParentId'] =
          data.manageParams.deploymentParentId;
    }
    return manageParams;
  }

  private redirectToLink(data: {
    url: string;
    extra: {action: {errorMessage: string}};
  }): void {
    if (data.url && data.url !== '') {
      window.open(data.url, '_blank');
    } else {
      const messageError = this.translocoService.translate(
        data?.extra?.action?.errorMessage
      );
      this.toastService.showToast(messageError, ToastLevelEnum.Danger);
      let btnIdentifier = 'change_password_btn';
      let btnChangePassword: HTMLElement = document.getElementById(
        'dropdown_btn_' + btnIdentifier
      ) as HTMLElement;
      if (btnChangePassword) {
        btnChangePassword.click();
      }
    }
  }

  private copyValueToClipboard(row: any, params: any): void {
    if (!params?.fields.length) return;

    const field = params?.fields[0];
    const selBox = document.createElement('textarea');
    selBox.style.position = 'fixed';
    selBox.style.left = '0';
    selBox.style.top = '0';
    selBox.style.opacity = '0';
    selBox.value = row[field];
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    document.execCommand('copy');
    document.body.removeChild(selBox);

    if (this.actionTableSelected?.toast?.message) {
      this.toastService.showToast(
        this.translocoService.translate(
          this.actionTableSelected?.toast?.message,
          {name: this.actionTableSelected.row.name}
        ),
        ToastLevelEnum.Success
      );
    }
  }

  private changePasswordCallback(data: {
    url: string;
    extra: {action: {errorMessage: string}};
  }): void {
    const message = this.translocoService.translate(
      data?.extra?.action?.errorMessage
    );
    this.toastService.showToast(message, ToastLevelEnum.Success);
  }

  private async handleCreateFromChooseService(
    manageParams: any
  ): Promise<void> {
    const typologyData = this.catalogueService.getTypologyDetailData(
      manageParams.typologyId
    );

    if (!typologyData) return;

    //figli blockStorage
    const blockStorageChilds = this.catalogueService.getBlockStorageChildsId();

    // se la tipologia corrente è un blockStorageChild
    if (blockStorageChilds.includes(typologyData.id)) {
      if (!typologyData.parentId) {
        const deploymentParentId = await firstValueFrom(
          this.deploymentService.getStorages()
        );
        if (deploymentParentId?.length) {
          typologyData.parentId = deploymentParentId[0].id; //ITBG-Bergamo
          manageParams.deploymentParentId = typologyData.parentId ?? null;
        }
      } else {
        manageParams.deploymentParentId = typologyData.parentId;
      }
      manageParams.typologyParent = typologyData.availableParents[0];
      manageParams.deploymentName = this.catalogueService
        .getCategoryDetailData(typologyData.categoryId)
        .find((t) => t.id === typologyData.availableParents[0])?.title;
    } else if (
      typologyData.availableParents.length &&
      manageParams.deploymentParentId
    ) {
      manageParams.typologyParent = typologyData.availableParents[0];
    }
  }

  private async redirectToCreate(createParams: any): Promise<void> {
    let data = createParams;
    if (data.action?.chooseService) {
      data.action.manageParams = this.templateController.interpolateOnTemplate(
        data.action.manageParams,
        data.modalData
      );
      await this.handleCreateFromChooseService(data.action.manageParams);
    }

    let categoryTarget;
    let typologyTarget =
      data.action.manageParams?.typologyId ||
      data.action.typologyId ||
      data.action.typology?.id ||
      this.typologyId;
    let parentId = null;
    let rootId;
    if (data.action?.deploymentParentId) {
      //FROM TABLE -> deploymentParentId = true
      if (typeof data.action?.deploymentParentId === 'boolean') {
        data.action.deploymentParentId = this.deploymentId;
      } else {
        parentId = data.action.deploymentParentId;
        rootId = this.deploymentId;
      }
    }

    for (const c in this.catalogueService.categories) {
      if (!categoryTarget) {
        categoryTarget = this.catalogueService.categories[c].find(
          (t) => t.id === typologyTarget
        );
      } else break;
    }

    const newData: NavigationExtras = {};
    newData.queryParams = {};
    if (categoryTarget?.categoryId === this.categoryId) {
      newData.queryParams = this.getQueryParamsNavigate();
      this.getDeploymentParentId(data, newData, rootId);
    } else {
      newData.queryParams = {
        typologies: categoryTarget?.category,
        nameTypology: categoryTarget?.title
      };
    }

    this.setInitRefValues(data, newData);

    if (data.action?.manageParams?.snapshotId)
      newData.queryParams['snapshotId'] = data.action.manageParams.snapshotId;

    if (parentId) {
      let deploymentRootName =
        this.activatedRoute.snapshot.queryParamMap.get('deploymentName');
      newData.queryParams['deploymentParentId'] = parentId;
      newData.queryParams['typologyParent'] = this.typologyId;
      if (deploymentRootName) {
        newData.queryParams['deploymentRootName'] = deploymentRootName;
        newData.queryParams['deploymentParentName'] =
          this.deploymentDetail.spec.details.name;
      }
    } else {
      this.setUrlQueryParamsFromManageData(
        data?.action?.manageParams,
        newData.queryParams
      );
    }
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Create,
          categoryTarget?.categoryId,
          typologyTarget
        )
      ],
      newData
    );
  }

  private setInitRefValues(data: any, newData: NavigationExtras) {
    if (data?.action?.manageParams && data?.action?.manageParams.initValues) {
      if (newData.queryParams)
        newData.queryParams[REF_DATA_KEY] = this.secureStorageService.cryptData(
          data?.action?.manageParams.initValues
        );
    }
  }

  private setUrlQueryParamsFromManageData(
    manageParams: any,
    queryParams: Params
  ) {
    if (manageParams && queryParams) {
      if (manageParams.snapshotId)
        queryParams['snapshotId'] = manageParams.snapshotId;

      if (manageParams.deploymentParentId)
        queryParams['deploymentParentId'] = manageParams.deploymentParentId;

      if (manageParams.deploymentRootId)
        queryParams['deploymentRootId'] = manageParams.deploymentRootId;

      if (manageParams.typologyParent)
        queryParams['typologyParent'] = manageParams.typologyParent;

      if (manageParams.deploymentName) {
        queryParams['deploymentName'] = manageParams.deploymentName;

        queryParams['nameTypology'] = null;
      }
    }
  }

  private openInTargetBlankCreate(action: any): void {
    let url = new URL(
      `${location.origin}/${this.navigationService.getDeploymentPagePath(
        ManagePageEnum.Create,
        action.categoryId,
        action.typologyId
      )}`
    );

    if (action?.manageParams && action?.manageParams?.initValues) {
      action.manageParams.initValues.forEach((v: any) => {
        url.searchParams.set(v.property, v.value);
      });

      if (action.manageParams.initValues.length > 0) {
        var refDataCrypted = this.secureStorageService.cryptData(
          action.manageParams.initValues
        );
        var refDataCryptEncoded = encodeURIComponent(refDataCrypted);

        window.open(
          `#${url.pathname}${url.search}&${REF_DATA_KEY}=${refDataCryptEncoded}`,
          '_blank'
        );
      } else {
        window.open(`#${url.pathname}${url.search}`, '_blank');
      }
    } else {
      window.open(`#${url.pathname}`, '_blank');
    }
  }

  private openInTargetBlank(data: any): void {
    let typologyId = data?.extra?.action?.typologyId || this.typologyId;
    let categoryId =
      data?.deployment?.category?.id || data.extra?.action?.categoryId;
    let deploymentParentId = data?.id || data.extra?.action?.deploymentParentId;
    // const path =
    //   '#/' +
    //   this.navigationService.getDeploymentPagePath(
    //     ManagePageEnum.Create,
    //     categoryId || this.categoryId,
    //     typologyId || this.typologyId
    //   ) +
    //   (deploymentParentId ? `?deploymentParentId=${deploymentParentId}` : '');

    // window.open(path, '_blank');

    let url = new URL(
      `${location.origin}/${
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Create,
          categoryId || this.categoryId,
          typologyId || this.typologyId
        ) +
        (deploymentParentId ? `?deploymentParentId=${deploymentParentId}` : '')
      }`
    );

    this.setInitialReferenceValues(url, data?.extra?.action?.manageParams);

    window.open(
      // TODO: fix hashtag
      `#${url.pathname}${url.search}`,
      '_blank'
    );
  }

  private redirectToDetailChild(data: any): void {
    if (data?.manageParams) {
      this.redirectToDetailChildWithManageParams(data.manageParams);
    } else {
      const newData: NavigationExtras = {};
      newData.queryParams = this.getQueryParamsNavigate();
      if (
        data?.deploymentParentId ||
        data?.more?.optionsType?.deploymentParentId
      )
        data.action.deploymentParentId = this.deploymentId;
      this.getDeploymentParentId(data, newData);
      let {path, pathNewData} = this.getMoreActionPath(
        data?.more?.path || data?.more?.optionsType?.path,
        data
      );

      this.router.navigate(
        [
          path
            ? path
            : this.navigationService.getDeploymentPagePath(
                ManagePageEnum.DetailChild,
                this.categoryId,
                this.typologyId,
                this.deploymentId,
                data.row.typology.id,
                data.row.id || data.row.deploymentId
              )
        ],
        path ? pathNewData : newData
      );
    }
  }

  private redirectToExternalDetailNested(data: any): void {
    const newData: NavigationExtras = {};
    newData.queryParams = this.getQueryParamsNavigate();

    if (data?.deploymentParentId || data?.more?.optionsType?.deploymentParentId)
      data.action.deploymentParentId = this.deploymentId;
    this.getDeploymentParentId(data, newData);
    let {path, pathNewData} = this.getMoreActionPath(
      data?.more?.path || data?.more?.optionsType?.path,
      data
    );

    this.router.navigate(
      [
        path
          ? path
          : this.navigationService.getDeploymentPagePath(
              ManagePageEnum.ExternalDetailNested,
              this.categoryId,
              this.typologyId,
              this.deploymentId,
              '',
              '',
              '',
              data?.action?.detailId ||
                data?.manageParams?.detailId ||
                data?.more?.optionsType?.manageParams?.detailId,
              data?.row?.deploymentId ||
                data?.row?.id ||
                data?.row?.name ||
                data?.row?.username
            )
      ],
      path ? pathNewData : newData
    );
  }

  private redirectToConsole(data: any) {
    var queryParams = this.getQueryParamsNavigate();
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Console,
          this.categoryId,
          this.typologyId
        )
      ],
      {
        queryParams: {
          typologies: queryParams.typologies,
          nameTypology: queryParams.nameTypology,
          url: data.url,
          token: data.token,
          projectId: data.extra.action.projectId,
          deploymentId: this.deploymentId,
          deploymentName: queryParams.deploymentName,
          typologyId: this.typologyId,
          categoryId: this.categoryId
        }
      }
    );
  }

  getMoreActionPath(path: string, data: any) {
    let pathNewData: any = {queryParams: {}};
    if (path) {
      const fullPath = this.tableService
        .getDynamicUrl(path, {
          categoryId: this.categoryId,
          ...data.row
        })
        .split('?');
      path = fullPath[0];
      let pathParamas: string[] = fullPath[1] ? fullPath[1].split('&') : [];
      pathParamas?.forEach((str: string) => {
        const s = str.split('=');
        pathNewData.queryParams[s[0]] = s[1];
      });
    }
    return {path, pathNewData};
  }

  private setInitialReferenceValues(url: URL, manageParams: ManageRequestData) {
    if (manageParams && manageParams.initValues) {
      url.searchParams.append(
        REF_DATA_KEY,
        this.secureStorageService.cryptData(manageParams.initValues)
      );
    }
  }

  private getDeploymentParentId(
    data: any,
    newData: NavigationExtras,
    rootId?: string
  ) {
    const nameTypology =
      this.activatedRoute.snapshot.queryParamMap.get('nameTypology');
    const typologyParent =
      this.activatedRoute.snapshot.queryParamMap.get('typologyParent');
    const deploymentParentId =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentParentId');
    const deploymentName =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentName');

    if (data?.action?.deploymentParentId && newData.queryParams) {
      newData.queryParams['deploymentRootId'] =
        rootId ?? data?.action?.deploymentParentId;
      newData.queryParams['typologyRoot'] = typologyParent;
      newData.queryParams['typologyParent'] = this.typologyId;
      newData.queryParams['deploymentParentId'] =
        rootId ?? data?.action?.deploymentParentId;
    }

    //Gestione rotte breadcrumb secondo livello
    if (
      typologyParent &&
      deploymentParentId &&
      deploymentName &&
      newData.queryParams
    ) {
      newData.queryParams['nameTypology'] = nameTypology;
      newData.queryParams['typologyParent'] = typologyParent;
      newData.queryParams['deploymentParentId'] = deploymentParentId;
      newData.queryParams['deploymentParentName'] = deploymentName;
      newData.queryParams['deploymentRootName'] = deploymentName;
    }
  }

  private getQueryParamsNavigate() {
    return {
      typologies: this.activatedRoute.snapshot.queryParamMap.get('typologies'),
      nameTypology:
        this.activatedRoute.snapshot.queryParamMap.get('nameTypology'),
      projectId: this.activatedRoute.snapshot.queryParamMap.get('projectId'),
      nameProject:
        this.activatedRoute.snapshot.queryParamMap.get('nameProject'),
      deploymentName: this.deploymentDetail.spec.details.name
    };
  }

  private redirectToDeploymentList(): void {
    const typologies =
      this.activatedRoute.snapshot.queryParamMap.get('typologies');
    //N.B Da gestire eventuale redirect verso project Detail
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Typology,
          this.categoryId,
          this.typologyId
        )
      ],
      {queryParams: {typologies}}
    );
  }

  private redirectToDeploymentDetail(): void {
    //N.B Da gestire eventuale redirect verso project Detail
    const nameTypology =
      this.activatedRoute.snapshot.queryParamMap.get('nameTypology');
    const typologies =
      this.activatedRoute.snapshot.queryParamMap.get('typologies');
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Detail,
          this.categoryId,
          this.typologyId,
          this.deploymentId
        )
      ],
      {queryParams: {nameTypology, typologies}}
    );
  }

  private copyToClipboard(data: any) {
    navigator.clipboard.writeText(data.payload.text);
  }

  private downloadFile(data: any): void {
    const byteCharacters = atob(data.content);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob: Blob = new Blob([byteArray]);
    const fileName = data.name;
    const objectUrl: string = URL.createObjectURL(blob);
    const a: HTMLAnchorElement = document.createElement(
      'a'
    ) as HTMLAnchorElement;

    a.href = objectUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(objectUrl);
  }

  private deleteCallBack(data: any): void {
    const nested =
      this.activatedRoute.snapshot.data?.['detailData'].deploymentData
        ?.deployment?.nestedResources ?? false;

    //figli blockStorage
    const blockStorageChilds = this.catalogueService.getBlockStorageChildsId();

    // se la tipologia corrente è un blockStorageChild
    if (blockStorageChilds.includes(this.typologyChildId)) {
      this.typologyId =
        this.activatedRoute.snapshot.paramMap.get('typologyParent') ||
        'blockStorage';
      this.redirectToDeploymentDetail();
    } else {
      if (data?.extra?.action?.deploymentParentId) {
        this.typologyId =
          this.activatedRoute.snapshot.paramMap.get('typologyId') || '';
        this.deploymentId = data?.extra?.action?.deploymentParentId;
        this.redirectToDeploymentDetail();
      } else {
        this.redirectToDeploymentList();
      }
    }

    if (data?.extra?.callBackMessage) {
      this.toastService.showToast(
        this.translocoService.translate(
          nested
            ? data.extra.action.messagesNested
            : data.extra.callBackMessage,
          data.extra?.param
        ),
        ToastLevelEnum.Success
      );
    }
  }

  private genericCallBack(data: any): void {
    const nested =
      this.activatedRoute.snapshot.data?.['detailData'].deploymentData
        ?.deployment?.nestedResources ?? false;

    // if (data?.extra?.action?.deploymentParentId) {
    //   this.typologyId =
    //     this.activatedRoute.snapshot.paramMap.get('typologyId') || '';
    //   this.deploymentId = data?.extra?.action?.deploymentParentId;
    //   this.redirectToDeploymentDetail();
    // } else {
    //   this.redirectToDeploymentList();
    // }
    if (data?.extra?.callBackMessage) {
      this.toastService.showToast(
        this.translocoService.translate(
          nested
            ? data.extra.action.messagesNested
            : data.extra.callBackMessage,
          data.extra?.param
        ),
        ToastLevelEnum.Success
      );
      this.refreshData();
    }
  }

  private refreshData(data?: any): void {
    this.deploymentService
      .getDetailById(
        this.deploymentChildId || this.deploymentId,
        this.typologyChildId || this.typologyId,
        this.controllerName,
        this.deploymentChildId ? this.deploymentId : ''
      )
      .subscribe({
        next: (deploymentData) => {
          this.widgetController.updateInfo$.next({activeTab: this.activeTab});
          this.initData(deploymentData);
          if (data?.extra?.callBackMessage) {
            this.toastService.showToast(
              this.translocoService.translate(data?.extra?.callBackMessage, {
                ...data,
                ...data?.extra?.param
              }),
              ToastLevelEnum.Success
            );
          }
        },
        error: (error) => {
          this.router.navigate([
            this.navigationService.getDeploymentPagePath(
              ManagePageEnum.Typology,
              this.categoryId,
              this.typologyId
            )
          ]);
        }
      });
  }

  // N.B Refresh pagina ManagePageEnum.ExternalDetailNested
  private refreshDataExternalDetailNested(data: any): void {
    const detailId =
      this.activatedRoute.snapshot.paramMap.get('detailId') || '';
    this.typologyId =
      this.activatedRoute.snapshot.paramMap.get('typologyId') || '';
    this.deploymentId =
      this.activatedRoute.snapshot.paramMap.get('deploymentId') || '';
    const templateUpdated = this.templateController.interpolateOnTemplate(
      this.deploymentDetail,
      {
        typologyId: this.typologyId,
        detailId: detailId,
        deploymentId: this.deploymentId
      }
    );

    const deploymentData = templateUpdated?.spec?.services?.deploymentData;
    if (deploymentData) {
      this.dynamicService
        .dynamicAction(
          deploymentData.service,
          deploymentData.verb,
          deploymentData.url
        )
        .subscribe({
          next: (deploymentData) => {
            this.widgetController.updateInfo$.next({activeTab: this.activeTab});
            this.initData(deploymentData);
          },
          error: (error) => {
            this.router.navigate(['/not-available']);
          }
        });
    } else {
      this.router.navigate(['/not-available']);
    }
  }

  private getManageContent(manageParams: ManageRequestData) {
    this.dynamicContainerRef.clear();

    const hostedComponent =
      this.viewContainerRef.createComponent(ManageModalComponent);

    hostedComponent.instance.manageMode = manageParams.manageMode; // create / edit / duplicate
    hostedComponent.instance.typologyId = manageParams.typologyId;
    hostedComponent.instance.controllerName = manageParams.controllerName;
    hostedComponent.instance.deploymentId = manageParams.deploymentId ?? '';
    hostedComponent.instance.deploymentParentId =
      manageParams.deploymentParentId ?? '';
    hostedComponent.instance.projectParentId =
      manageParams.projectParentId ?? '';
    hostedComponent.instance.categoryId = this.categoryId;
    hostedComponent.instance.enableOnInit = manageParams.enableOnInit;
    hostedComponent.instance.otherParams = manageParams.otherParams || {};

    hostedComponent.instance.manageDismissCallBack =
      manageParams.refreshDataExternalDetailNested
        ? this.refreshDataExternalDetailNested.bind(this, manageParams)
        : this.refreshData.bind(this);
    if (manageParams?.closeCallBack)
      hostedComponent.instance.manageCloseCallBack = this.verifyActionType.bind(
        this,
        {
          ...manageParams?.closeCallBack,
          modalData: manageParams?.modalData
        }
      );

    if (manageParams.enableCancelCreationModal === false) {
      hostedComponent.instance.enableCancelCreationModal = false;
    }

    const hostedViewRef = this.dynamicContainerRef.insert(
      hostedComponent.hostView
    );
    hostedViewRef.detectChanges();
  }

  private callbackActionToggle() {
    console.log('CALLBACK ACTION TOGGLE');
  }

  private setToggleOldValue(action: any) {
    this.deploymentDetail.spec.details.costList.toggle.value =
      !this.deploymentDetail.spec.details.costList.toggle.value;
    this.deploymentDetail = {...this.deploymentDetail};
  }

  // START - TABLE FUNCTION

  //da tabella
  private manageActionTable(action: any, modalCallbackData?: any) {
    if (action.typeAction === 'multi') this.manageMultipleActionTable(action);
    if (action && action.template) {
      this.templateTable[action.template.entity] = action.template;
    }
    if (action && (action.type || action.key)) {
      this.actionTableSelected = action;
      switch (action.type || action.key) {
        case DeploymentActionEnum.ThenOrElse:
          const callBackCustom = (backEndData: any) => {
            if (!backEndData.value) {
              let thenAction =
                this.templateTable[action.entity]?.modal?.thenAction;
              const newAction = {
                ...thenAction.action,
                ...action.row,
                ...action.parameters,
                row: action.row
              };
              let newCallback = () =>
                this.manageActionTable(newAction, newAction?.modalCallbackData);
              this.openDynamicModal(action.row, thenAction, newCallback);
            } else {
              let elseAction =
                this.templateTable[action.entity]?.modal?.elseAction;
              const newAction = {
                ...elseAction.action,
                ...action.row,
                ...action.parameters,
                row: action.row
              };
              let newCallback = () =>
                this.manageActionTable(newAction, newAction?.modalCallbackData);
              this.openDynamicModal(action.row, elseAction, newCallback);
            }
          };
          action.type = 'placeholder';
          action.loader = true;
          this.execDynamicAction(
            action,
            callBackCustom,
            {scrollTo: action?.scrollTo, action},
            this.showErrorToast.bind(this)
          );
          break;
        case DeploymentActionEnum.ActionAndReloadWidget:
          if (!action.type) action.type = 'placeholder';
          action.url = this.tableService.getDynamicUrl(
            action.url || action.endpoint,
            {
              ...action
            }
          );
          this.execDynamicAction(
            action,
            this.getReloadAruWidgetHost.bind(this),
            {
              modalData: modalCallbackData,
              callBackMessage: action.messages,
              param: action.param
            }
          );
          break;
        case DeploymentActionEnum.Link:
          this.execDynamicAction(
            action,
            this.redirectToLink.bind(this),
            action
          );
          break;
        case DeploymentActionEnum.Delete:
          let temp = this.templateTable[action.entity]?.modal?.deleteAction;
          let callbackAction = this.deleteDeploymentTable;
          if (temp?.condition && temp?.condition?.value) {
            const value = this.tableService.getDynamicUrl(
              temp.condition.value,
              {
                ...action?.row
              }
            );
            if (value && value != '0' && value != 'false') {
              temp = temp.condition.modal;
              callbackAction = () => {};
            }
          }
          this.openDynamicModal(action.row, temp, callbackAction);
          break;
        case DeploymentActionEnum.Remove:
          this.openDynamicModal(
            action.row,
            this.templateTable[action.entity]?.modal?.removeAction,
            this.removeDeploymentTable
          );
          break;
        case DeploymentActionEnum.Edit:
          /* N.B NodePool */
          this.execDynamicAction(action, this.redirectToEdit.bind(this), {
            //modalData: modalCallbackData,
            scrollTo: action?.scrollTo,
            action
          });
          break;
        /* (emptyButton) */
        case DeploymentActionEnum.Create:
          this.execDynamicAction(action, this.redirectToCreate.bind(this), {
            action
          });
          break;
        case DeploymentActionEnum.Detail:
          this.execDynamicAction(
            action,
            this.redirectToDetailChild.bind(this),
            {
              ...action,
              action: {}
            }
          );
          break;
        case DeploymentActionEnum.ExternalDetailNested:
          this.execDynamicAction(
            action,
            this.redirectToExternalDetailNested.bind(this),
            {
              ...action,
              action: {}
            }
          );
          break;
        case DeploymentActionEnum.Columns:
          //Container action columns by key
          if (
            action?.more?.optionsType?.typeAction ===
            DeploymentActionEnum.ExternalDetailNested
          ) {
            this.execDynamicAction(
              action,
              this.redirectToExternalDetailNested.bind(this),
              {
                ...action,
                action: {}
              }
            );
          } else if (action.more.key === 'name') {
            const extraParams = {
              ...action,
              action: {}
            };

            const manageParams = action.more?.optionsType?.manageParams;
            if (manageParams) extraParams.manageParams = manageParams;

            this.execDynamicAction(
              action,
              this.redirectToDetailChild.bind(this),
              extraParams
            );
          }
          break;
        case DeploymentActionEnum.ManageContent:
          if (action?.manageParams) {
            Object.keys(action?.manageParams).forEach((key: any) => {
              if (typeof action.manageParams[key] !== 'boolean') {
                if (key === 'otherParams') {
                  Object.keys(action?.manageParams[key]).forEach(
                    (keyOtherParams: any) => {
                      action.manageParams[key][keyOtherParams] =
                        this.tableService.getDynamicUrl(
                          action?.manageParams[key][keyOtherParams],
                          {
                            ...action?.row
                          }
                        );
                    }
                  );
                } else {
                  action.manageParams[key] = this.tableService.getDynamicUrl(
                    action.manageParams[key],
                    {
                      ...action?.row
                    }
                  );
                }
              }
            });
          }

          const manageParams = {
            manageMode: action?.manageParams?.manageMode || ManageModeEnum.Edit,
            typologyId:
              action?.manageParams?.typologyId ||
              action?.row?.typology?.id ||
              this.typologyId,
            controllerName:
              action?.manageParams?.controllerName ||
              action?.row?.typology?.name ||
              this.controllerName,
            deploymentId:
              action?.manageParams?.deploymentId ||
              action?.row?.id ||
              action?.row?.deploymentId ||
              action?.row?.name,
            deploymentParentId:
              action?.manageParams?.deploymentParentId ||
              action?.row?.parentId ||
              this.deploymentChildId,
            projectParentId:
              action?.manageParams?.projectParentId ||
              action?.row?.projectParentId,
            enableCancelCreationModal:
              action?.manageParams?.enableCancelCreationModal ||
              action?.more?.enableCancelCreationModal,
            refreshDataExternalDetailNested:
              action?.manageParams?.refreshDataExternalDetailNested,
            otherParams: action?.manageParams?.otherParams
          };
          this.execDynamicAction(
            action,
            this.getManageContent.bind(this),
            manageParams
          );
          break;
        case DeploymentActionEnum.Disassociate:
          this.openDynamicModal(
            action.row,
            this.templateTable[action.entity]?.modal?.disassociateAction,
            this.disassociateDeploymentTable
          );
          break;
        case DeploymentActionEnum.Retry:
          this.openDynamicModal(
            action.row,
            this.templateTable[action.entity]?.modal?.retryAction,
            this.disassociateDeploymentTable
          );
          break;
        case DeploymentActionEnum.Activate:
          this.openDynamicModal(
            action.row,
            this.templateTable[action.entity]?.modal?.activateAction,
            this.disassociatePageRefreshTable
          );
          break;
        case DeploymentActionEnum.Deactivate:
          this.openDynamicModal(
            action.row,
            this.templateTable[action.entity]?.modal?.deactivateAction,
            this.disassociatePageRefreshTable
          );
          break;
        case DeploymentActionEnum.DeassociateSubnet:
          //dissassocazione subnet
          this.openDynamicModal(
            action.row,
            this.templateTable[action.entity]?.modal?.deassociateSubnetAction,
            //this.disassociateDeploymentTable
            this.disassociatePageRefreshTable
          );
          break;
        case DeploymentActionEnum.DeassociateSecurityGroup:
          this.openDynamicModal(
            action.row,
            this.templateTable[action.entity]?.modal
              ?.deassociateSecurityGroupAction,
            //this.disassociateDeploymentTable
            this.disassociatePageRefreshTable
          );
          break;
        case DeploymentActionEnum.DeassociateElasticIp:
          this.openDynamicModal(
            action.row,
            this.templateTable[action.entity]?.modal
              ?.deassociateElasticIpAction,
            //this.disassociateDeploymentTable
            this.disassociatePageRefreshTable
          );
          break;
        case DeploymentActionEnum.Restore:
          this.openDynamicModal(
            action.row,
            this.templateTable[action.entity]?.modal?.restoreAction,
            this.restoreDeploymentTable
          );
          break;
        case DeploymentActionEnum.KeyLabel:
          this.execDynamicAction(action, () => this.getKey(), {
            ...action,
            action: {}
          });
          break;
        case DeploymentActionEnum.ChangeName:
          this.openDynamicModal(
            action.row,
            this.templateTable[action.entity]?.modal?.changeNameAction,
            this.reloadWidgetHost
          );
          break;
        case DeploymentActionEnum.CopyToClipBoard:
          this.copyValueToClipboard(action.row, action.more);
          break;
        case DeploymentActionEnum.DownloadFile:
          action.url = this.tableService.getDynamicUrl(action.endpoint, {
            ...action?.row
          });
          this.tableDynamicService.downloadFile(action.service, action.url);
          break;
        default:
          break;
      }
    }
  }
  private manageMultipleActionTable(action: any) {
    const key = action.more.key;
    if (key) {
      this.actionTableSelected = action;
      switch (key) {
        case DeploymentActionEnum.Remove:
        case DeploymentActionEnum.Delete:
          this.openDynamicModal(
            action.rows.selected,
            this.templateTable[action.entity]?.modal[`${key}MultipleAction`],
            this.removeSelectedDeploymentTable
          );
          break;
      }
    }
  }
  private openDynamicModal(
    row: any,
    modal: any,
    callback: any,
    closeCallBack: any = () => {}
  ) {
    this.dynamicModalComponent.fieldset = {
      ...modal
    };
    this.dynamicModalComponent.btnDismissCallBack = callback.bind(this);
    this.dynamicModalComponent.btnCloseCallBack = closeCallBack.bind(this);
    this.dynamicModalComponent.open({rowSelected: row});
  }

  private deleteDeploymentTable(event: any) {
    const more = this.actionTableSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.actionTableSelected.parameters,
      ...this.actionTableSelected.row
    });

    this.tableDynamicService
      .dynamicAction(
        more.service,
        more.verb,
        endpoint,
        true,
        {},
        {...event},
        {}
      )
      .subscribe({
        next: async (data: any) => {
          this.getReloadAruWidgetHost();
        },
        error: (error: any) => {
          this.showErrorToast(error, this.actionTableSelected?.toast?.message);
        }
      });
  }
  private restoreDeploymentTable(event: any) {
    const more = this.actionTableSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.actionTableSelected.row
    });
    let nested = false;
    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, {}, {nested}, {})
      .subscribe({
        next: async (data: any) => {
          this.getReloadAruWidgetHost();
        }
      });
  }
  private removeDeploymentTable(event: any) {
    const more = this.actionTableSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.actionTableSelected.row
    });
    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, {}, {}, {})
      .subscribe({
        next: async (data: any) => {
          this.getReloadAruWidgetHost();
        }
      });
  }
  private removeSelectedDeploymentTable(event: any) {
    const more = this.actionTableSelected.more;
    let ids: any[] = [];
    let params = {};
    ids =
      this.actionTableSelected.rows?.selected &&
      this.actionTableSelected.rows?.selected.map((obj: any) => obj.id);

    params = {
      ids
    };

    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.actionTableSelected.rows?.selected
    });
    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, {}, params, {})
      .subscribe({
        next: async (data: any) => {
          this.getReloadAruWidgetHost();
        }
      });
  }

  private getReloadAruWidgetHost() {
    this.widgetController.updateInfo$.next({activeTab: this.activeTab});
    this.reloadAruWidgetHost = !this.reloadAruWidgetHost;
    const msg =
      this.actionTableSelected?.toast?.message ||
      this.actionTableSelected?.more?.toast?.message;
    if (msg)
      this.toastService.showToast(
        this.translocoService.translate(msg, {
          //Fix toast message in delete dbaas user
          name: this.actionTableSelected.row.name || this.actionTableSelected.row.username
        }),
        ToastLevelEnum.Success
      );
  }

  private showErrorToast(errorBE: any = null, showErrorMessage = false) {
    let message;
    if (!showErrorMessage) {
      return;
    }
    if (errorBE) {
      if (errorBE?.error?.errors?.length) {
        if (errorBE?.error?.errors[0].errorLabel) {
          message = errorBE?.error?.errors[0].errorLabel;
        }
      }
    }
    if (this.actionTableSelected?.toast?.error) {
      message = this.actionTableSelected?.toast?.error;
    }
    if (message) {
      this.toastService.showToast(
        this.translocoService.translate(message, {
          name: this.actionTableSelected?.row?.name
        }),
        ToastLevelEnum.Danger
      );
    }
  }

  private disassociateDeploymentTable(event: any) {
    let more = this.actionTableSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.actionTableSelected.row,
      ...this.actionTableSelected.parameters
    });
    const body = {
      uri: this.actionTableSelected.row.uri
    };
    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, body, {}, {})
      .subscribe({
        next: async (data: any) => {
          this.getReloadAruWidgetHost();
        }
      });
  }

  private disassociatePageRefreshTable(event: any) {
    let more = this.actionTableSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.actionTableSelected.row,
      ...this.actionTableSelected.parameters
    });
    const body = {
      uri: this.actionTableSelected.row.uri
    };
    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, body, {}, {})
      .subscribe({
        next: async (data: any) => {
          //this.getReloadAruWidgetHost();
          if (more?.toast?.message) {
            this.toastService.showToast(
              this.translocoService.translate(more?.toast?.message, {
                name: this.actionTableSelected.row.name
              }),
              ToastLevelEnum.Success
            );
          }
          this.refreshData();
        }
      });
  }

  private reloadWidgetHost() {
    const more = this.actionTableSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.actionTableSelected.row,
      ...this.actionTableSelected.parameters
    });

    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, {}, {}, {})
      .subscribe({
        next: async (data: any) => {
          this.getReloadAruWidgetHost();
        },
        error: (err) => {}
      });
  }

  private getKey() {
    const more = this.actionTableSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.actionTableSelected.row,
      ...this.actionTableSelected.parameters
    });
    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, {}, {}, {})
      .subscribe(async (data: any) => {
        if (data.key) data.key = data.key.replaceAll('\n', '\\n');
        if (data.cert) data.cert = data.cert.replaceAll('\n', '\\n');
        this.actionTableSelected.row = {
          ...this.actionTableSelected.row,
          keyToDownload: {key: data.key, cert: data.cert}
        };

        this.openDynamicModal(
          this.actionTableSelected.row,
          this.templateTable[this.actionTableSelected.entity]?.modal
            ?.keyLabelAction,
          () => {
            this.getReloadAruWidgetHost();
          },
          () => {
            this.widgetController.updateInfo$.next({activeTab: this.activeTab});
            this.reloadAruWidgetHost = !this.reloadAruWidgetHost;
          }
        );
      });
  }

  private createFormAndSubmit(data: any): void {
    const form = document.createElement('form');
    form.method = data.method;
    form.action = data.formUrl;
    form.target = '_blank';
    const inputData = data.data;

    for (const key in inputData) {
      const hiddenField = document.createElement('input');
      hiddenField.type = 'hidden';
      hiddenField.name = key;
      hiddenField.value = inputData[key];

      form.appendChild(hiddenField);
    }

    document.body.appendChild(form);
    form.submit();
  }

  handlerCustomFolderModal(data: any) {
    this.refreshData();
  }

  // END - TABLE FUNCTION
}
