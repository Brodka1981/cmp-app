import {ManageModeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/mange-mode-enum';
import {DynamicService} from '@/apps/cmp-provisioning/src/app/core/services/dynamic-service/dynamic.service';
import {
  AfterViewInit,
  Component,
  inject,
  Input,
  ViewChild
} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import * as _ from 'lodash';
import {
  catchError,
  combineLatest,
  EMPTY,
  forkJoin,
  map,
  Observable,
  of
} from 'rxjs';
import {CustomModalComponent, ToastService} from 'shared-lib';
import * as YAML from 'yaml';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {ToastLevelEnum} from '../../../core/enums/toast.enum';
import {CatalogueService} from '../../../core/services/catalogue-service/catalogue.service';
import {DeploymentService} from '../../../core/services/deployment-service/deployment.service';
import {DynamicModalComponent} from '../dynamic-modal/dynamic-modal.component';

@Component({
  selector: 'aru-manage-modal',
  templateUrl: './manage-modal.component.html',
  styleUrls: ['./manage-modal.component.scss'],
  standalone: false
})
export class ManageModalComponent implements AfterViewInit {
  private manageController = inject(ManageController);
  private templateController = inject(TemplateController);
  private toastService = inject(ToastService);
  private catalogueService = inject(CatalogueService);
  private deploymentService = inject(DeploymentService);
  private translocoService = inject(TranslocoService);
  private dynamicService = inject(DynamicService);

  private _manageMode: ManageModeEnum = ManageModeEnum.Create;
  @Input() set manageMode(value: string | ManageModeEnum) {
    this._manageMode = Object.values<string | ManageModeEnum>(
      ManageModeEnum
    ).includes(value.toUpperCase())
      ? (value.toUpperCase() as ManageModeEnum)
      : this._manageMode;
  }
  @Input() categoryId!: string;
  @Input() typologyId!: string;
  @Input() controllerName!: string;
  @Input() deploymentId: string = '';
  @Input() deploymentParentId!: string;
  @Input() projectParentId!: string;
  @Input() templateId!: string;
  @Input() otherParams!: object;

  @Input() manageDismissCallBack?: (data?: any) => any;
  @Input() manageCloseCallBack?: (data?: any) => any;

  template: any | null = null;
  placeholders: any;
  manageConfig: any;
  manageValid = false;
  changes = false;

  @ViewChild('dynamicModal')
  private modalComponent!: DynamicModalComponent;

  @ViewChild('cancelCreationModal')
  private cancelCreationModal!: CustomModalComponent;
  @Input() enableCancelCreationModal = true;
  @Input() enableOnInit: boolean | undefined = false;

  firstElementModal: any;
  templateUpdated: any;

  ngAfterViewInit(): void {
    this.manageController.init();
    this.manageController.setParsingMode(this._manageMode);

    this.getManageData();
  }

  private getManageData() {
    this.deploymentService.getTemplateProvisioning(this.typologyId).subscribe({
      next: (template: any) => {
        const content = YAML.parse(template.content);
        //Mock
        // content.spec.services = {
        //   datasource: {
        //     verb: 'get',
        //     service: 'deployment',
        //     url: '/web/{{controllerName}}/datasource?id=&parentId={{deploymentParentId}}'
        //   },
        //   placeholders: {},
        //   create: {},
        //   edit: {}
        // };

        this.templateUpdated = this.templateController.interpolateOnTemplate(
          content,
          {
            typologyId: this.typologyId,
            controllerName: this.controllerName,
            deploymentId: this.deploymentId,
            deploymentParentId: this.deploymentParentId,
            projectParentId: this.projectParentId,
            categoryId: this.categoryId,
            otherParams: this.otherParams
          }
        );
        forkJoin({
          datasource: _.isEmpty(
            this.templateUpdated?.spec?.services?.datasource
          )
            ? this.deploymentService.getDataSource(
                this.typologyId,
                this.controllerName,
                this.deploymentId,
                this.deploymentParentId
              )
            : this.templateUpdated.spec.services.datasource.disabled
              ? of({})
              : this.templateUpdated.spec.services.datasource.initializeOn
                ? this.templateUpdated.spec.services.datasource.initializeOn?.some(
                    (mode: string) => {
                      return (
                        mode.toLowerCase() === this._manageMode.toLowerCase()
                      );
                    }
                  )
                  ? this.getDynamicAction(
                      this.templateUpdated.spec.services.datasource
                    )
                  : of({})
                : this.getDynamicAction(
                    this.templateUpdated.spec.services.datasource
                  ),
          placeholders: _.isEmpty(
            this.templateUpdated?.spec?.services?.placeholders
          )
            ? this.getPlaceholders(
                this.typologyId,
                this.controllerName,
                this.deploymentId
              )
            : this._manageMode !== ManageModeEnum.Create
              ? this.templateUpdated.spec.services.placeholders.disabled
                ? of({})
                : this.getDynamicAction(
                    this.templateUpdated.spec.services.placeholders
                  )
              : of(null)
        }).subscribe((res) => {
          this.manageController.datasource = res.datasource;
          if (this.otherParams) {
            this.manageController.datasource = {
              ...this.manageController.datasource,
              otherParams: this.otherParams
            };
          }
          this.manageController.setDeploymentId(this.deploymentId);
          this.manageController.setDeploymentParentId(this.deploymentParentId);
          this.manageController.saveTypologyId(
            this.typologyId,
            this.controllerName
          );

          this.manageConfig = {
            template: template,
            datasource: res.datasource,
            placeholders: res.placeholders
          };

          this.initManageData();
          this.openManageModal();

          combineLatest([
            this.modalComponent.dynamicForm.valueChanges,
            this.modalComponent.dynamicForm.statusChanges
          ]).subscribe(() => {
            this.manageValid = this.modalComponent.dynamicForm.valid;
            this.manageController.setWidgetValue(
              this.modalComponent.dynamicForm.getRawValue()
            );
            if (this.modalComponent?.fieldset && this.enableOnInit) {
              this.modalComponent.fieldset.enableOnInit = this.enableOnInit;
            }
            this.changes = this.modalComponent.dynamicForm.dirty;
          });
        });
        catchError(() => {
          // this.router.navigate(['/not-available']);
          return EMPTY;
        });
      },
      error: (err: any) => {
        return EMPTY;
      }
    });
  }

  private initManageData() {
    if (this._manageMode !== ManageModeEnum.Create) {
      this.placeholders = this.manageConfig.placeholders;
      this.manageController.saveInitValues({
        ...this.manageConfig.placeholders
      });
      this.manageController.setWidgetValue(this.placeholders);
    }

    const content = YAML.parse(this.manageConfig.template.content);
    if (content) {
      this.templateController.saveTemplate(
        this.manageConfig.template.id,
        content.spec
      );
      this.templateId = this.templateController.TemplateId;
      this.template = this.templateController.Template;
    }
    if (this._manageMode !== ManageModeEnum.Create) {
      this.templateController.fillTemplate(this.placeholders);
      if (this.template && this._manageMode === ManageModeEnum.Edit) {
        this.template.title = `${this.template.title}_ON_${this._manageMode}`;
        if (this.template.button.length) {
          this.template.button[0].label = `${this.template.button[0].label}_ON_${this._manageMode}`;
        }
      }
    }
  }

  private openManageModal() {
    this.modalComponent.fieldset = {
      ...this.templateController.Template
    };
    this.template.dismissGuardModal =
      this.template.dismissGuardModal[this._manageMode.toLowerCase()];
    this.modalComponent.btnDismissCallBack = this.submitData.bind(this);
    this.modalComponent.btnCloseCallBack =
      this.openCancelCreationModal.bind(this);
    this.modalComponent.open(null, this.template?.attributes?.dimensionModal);
  }

  /**
   *  Come callBack può esser richiamata la funzione {@link manageDismissCallBack},
   *  nel caso della pagina di dettaglio o della tabella (da capire) deve effettuare un refresh
   */
  private submitData(formValues: any) {
    let manageData: any = {};
    manageData = this.mergeUpgradableValues(formValues);
    // manageData.typologyId = this.typologyId;
    // if (this.deploymentParentId) manageData.parentId = this.deploymentParentId;

    const submitFn =
      this._manageMode == ManageModeEnum.Create
        ? this.getCreate.bind(this)
        : this.getEdit.bind(this);
    return submitFn(this.templateUpdated, manageData).pipe(
      map((res: any) => {
        this.submitSuccessCallback(res, manageData);
        this.closeAndCleanData();
        if (this.manageDismissCallBack) this.manageDismissCallBack();
        return true;
      }),
      catchError((e) => {
        this.submitErrorsCallback(e);
        return of(false);
      })
    );
  }

  getEdit(templateUpdated: any, data: any) {
    const edit = templateUpdated?.spec?.services?.edit;
    return _.isEmpty(edit)
      ? this.deploymentService.editResource(
          this.manageController.ControllerName,
          this.deploymentId,
          this.manageController.DeploymentParentId,
          data
        )
      : this.dynamicService.dynamicAction(
          edit.service,
          edit.verb,
          edit.url,
          true,
          data
        );
  }

  getCreate(templateUpdated: any, data: any) {
    const create = templateUpdated?.spec?.services?.create;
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

  private mergeUpgradableValues(manageData: any) {
    manageData = {
      ...manageData,
      ...this.manageController.upgradableValues
    };
    return manageData;
  }

  private submitSuccessCallback(response: any, data: any) {
    const msg =
      this._manageMode == ManageModeEnum.Create
        ? this.template?.action?.messages?.pendingCreation
        : this.template.action.messages[this._manageMode.toLowerCase()];
    this.toastService.showToast(
      this.translocoService.translate(msg, {
        ...response,
        ...this.otherParams,
        ...data,
        name: data?.name || data?.username
      }),
      ToastLevelEnum.Success
    );
  }

  private submitErrorsCallback(e: any) {
    if (e.status === 400 && e.error.errors) {
      this.submitErrorValidationCallback(e.error.errors);
    }
  }

  private submitErrorValidationCallback(errors: any) {
    errors?.forEach((er: any) => {
      this.toastService.showToast(
        this.translocoService.translate(er.errorLabel, er.params),
        ToastLevelEnum.Danger
      );
    });
  }

  private closeAndCleanData(): void {
    this.manageController.cleanManageData();
    this.templateController.cleanTemplate();
  }

  private getPlaceholders(
    typologyId: string,
    controllerName: string,
    deploymentId: string
  ): Observable<any> {
    return this._manageMode !== ManageModeEnum.Create
      ? this.deploymentService.getPlaceholders(
          typologyId,
          controllerName,
          deploymentId
        )
      : of(null);
  }

  openCancelCreationModal() {
    if (!this.changes) this.dismissCallbackCancel();
    else if (this.enableCancelCreationModal) {
      this.cancelCreationModal.open();
    } else {
      this.dismissCallbackCancel();
    }
    if (this.manageCloseCallBack) this.manageCloseCallBack();
  }

  dismissCallbackCancel() {
    //Delete All modal
    this.changes = false;
    this.cancelCreationModal.close();
    this.modalComponent.close(false);
    this.closeAndCleanData();
  }

  getDynamicAction(data: any) {
    return this.dynamicService.dynamicAction(data.service, data.verb, data.url);
  }
}
