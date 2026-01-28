import {
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
  ViewContainerRef,
  inject
} from '@angular/core';
import {ActivatedRoute, NavigationExtras, Router} from '@angular/router';
import {WidgetAction} from '@/apps/cmp-provisioning/src/app/core/models/WidgetAction.model';
import {Subscription, switchMap} from 'rxjs';
import {WidgetController} from '@/apps/cmp-provisioning/src/app/controllers/widget-controller/widget.controller';
import {BreadcrumbProvisioningService} from '@/apps/cmp-provisioning/src/app/core/services/breadcrumb-provisioning-service/breadcrumb-provisioning.service';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {TemplateWizardModule} from '@/apps/cmp-provisioning/src/app/components/template-wizard/template-wizard.module';
import {
  CmpLegacyService,
  FolderModalComponent,
  OpaPolicyService,
  SharedLibModule,
  SignalREventEnum,
  SignalRService,
  TableDynamicService,
  TableService,
  ToastLevelEnum,
  ToastService
} from 'shared-lib';
import {DeploymentDetailInfoListComponent} from '../../manages/deployment-detail/detail-sections/deployment-detail-info-list/deployment-detail-info-list.component';
import {DeploymentDetailInfoRightComponent} from '../../manages/deployment-detail/detail-sections/deployment-detail-info-right/deployment-detail-info-right.component';
import * as YAML from 'yaml';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {DeploymentActionEnum} from '../../../core/enums/deployment-action.enum';
import {ManageRequestData} from '../../../core/models/ManageRequestData.model';
import {ManageModalComponent} from '../../../components/template-wizard/manage-modal/manage-modal.component';
import {DeploymentService} from '../../../core/services/deployment-service/deployment.service';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';
import {DynamicModalComponent} from '../../../components/template-wizard/dynamic-modal/dynamic-modal.component';
import {ProvisioningNavigationService} from '../../../core/services/provisioning-navigation/provisioning-navigation.service';
import {ManagePageEnum} from '../../../core/enums/provisioning-pages.enum';
import {CatalogueService} from '../../../core/services/catalogue-service/catalogue.service';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'aru-folder',
  templateUrl: './folder-detail.component.html',
  styleUrls: ['./folder-detail.component.scss'],
  imports: [
    TranslocoModule,
    TemplateWizardModule,
    SharedLibModule,
    DeploymentDetailInfoRightComponent,
    DeploymentDetailInfoListComponent
  ]
})
export class FolderDetailComponent implements OnInit, OnDestroy {
  private activatedRoute = inject(ActivatedRoute);
  private widgetController = inject(WidgetController);
  private breadcrumbProvisioningService = inject(BreadcrumbProvisioningService);
  private templateController = inject(TemplateController);
  private opaPolicyService = inject(OpaPolicyService);
  private viewContainerRef = inject(ViewContainerRef);
  private deploymentService = inject(DeploymentService);
  private toastService = inject(ToastService);
  private router = inject(Router);
  private translocoService = inject(TranslocoService);
  private dynamicService = inject(DynamicService);
  private tableService = inject(TableService);
  private tableDynamicService = inject(TableDynamicService);
  private navigationService = inject(ProvisioningNavigationService);
  private catalogueService = inject(CatalogueService);
  private http = inject(HttpClient);
  private cmpLegacyService = inject(CmpLegacyService);
  private signalRService = inject(SignalRService);
  private subscriptions: Subscription[] = [];
  detailId: string = '';
  deploymentId = '';
  deploymentChildId = '';
  templateUpdated: any;
  templateTable: any = {};
  actionTableSelected: any;
  isDefault: boolean = false;

  opaActions: any;

  template: any;
  templateDetailFolder: any;

  @ViewChild('dynamicHostComponent', {read: ViewContainerRef})
  dynamicContainerRef!: ViewContainerRef;

  @ViewChild('dynamicModal')
  private dynamicModalComponent!: DynamicModalComponent;

  @ViewChild('customFolderModal')
  private customFolderModalComponent!: FolderModalComponent;

  ngOnInit() {
    this.subscriptions.push(
      this.activatedRoute.params
        .pipe(
          switchMap((params: any) => {
            return this.activatedRoute.params;
          })
        )
        .subscribe((data: any) => {
          this.detailId = data.id;
          this.initData();
        })
    );

    this.subscriptions.push(
      this.widgetController.HandleAction.subscribe((action: WidgetAction) => {
        this.customAction(action);
      })
    );

    this.signalRService.onEvent(
      SignalREventEnum.FolderUpdated,
      this.refreshData
    );
  }

  ngOnDestroy() {
    while (this.subscriptions.length > 0) {
      this.subscriptions[0].unsubscribe();
      this.subscriptions.shift();
    }

    this.breadcrumbProvisioningService.resetBreadcrumb();
    this.signalRService.offEvent(SignalREventEnum.FolderUpdated);
  }

  private initData(datafromRefresh?: any) {
    let source = this.activatedRoute.snapshot.data?.['folderDetailData'];
    const template = source.template;
    const data = datafromRefresh ?? source.detailData;
    const templateParsed = this.templateController.interpolateKbLinks(
      YAML.parse(template)
    );
    const templateUpdated = this.templateController.interpolateOnTemplate(
      templateParsed,
      data
    );

    this.templateDetailFolder = templateUpdated;
    this.opaActions =
      source.detailData?.deployment?.actions ||
      source.detailData?.actions ||
      [];
    this.opaPolicyService.setPolicy(this.opaActions);
    this.setBreadcrumb();
  }

  setBreadcrumb() {
    this.breadcrumbProvisioningService.setBreadcrumbFolderDetail(
      this.templateDetailFolder.spec.details.name
    );
  }

  public customAction(action: WidgetAction): any {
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

  public verifyActionType(action: WidgetAction, modalCallbackData?: any): void {
    if (action && (action.type || action.key)) {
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
        case DeploymentActionEnum.Edit:
          this.execDynamicAction(action, () => {}, {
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
        case DeploymentActionEnum.CustomFolderModal:
          this.customFolderModalComponent.fieldset = {
            title: 'PROVISIONING.FOLDER.DETAIL.TABS.SERVICES_MODAL.TITLE',
            btnCloseLabel:
              'PROVISIONING.FOLDER.DETAIL.TABS.SERVICES_MODAL.BTN_CANCEL',
            btnDismissLabel:
              'PROVISIONING.FOLDER.DETAIL.TABS.SERVICES_MODAL.BTN_CONFIRM',
            folderId: this.detailId
          };
          let callbackAction = this.handlerCustomFolderModal;
          this.customFolderModalComponent.btnDismissCallBack =
            callbackAction.bind(this);
          this.customFolderModalComponent.open();
          break;

        default:
          break;
      }
    }
  }

  private manageActionTable(action: any, modalCallbackData?: any) {
    if (action && action.template) {
      this.templateTable[action.template.entity] = action.template;
    }
    if (action && (action.type || action.key)) {
      this.actionTableSelected = action;
      switch (action.type || action.key) {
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
        case DeploymentActionEnum.Columns:
          this.execDynamicAction(
            action,
            this.redirectToExternalDetail.bind(this),
            {
              ...action,
              action: {}
            }
          );
          break;
        default:
          break;
      }
    }
  }

  private execDynamicAction(
    action: any,
    callBackFunc: (...args: any[]) => void,
    extra?: any,
    callBackFuncErr?: (...args: any[]) => void
  ) {
    if (action && action.type && action.verb && action.url && action.service) {
      // add dynamic queryParams
      let body;
      let params: any = {};
      if (action.queryParams && extra.modalData) {
        action.queryParams.forEach((p: string, i: any) => {
          const valueParams = extra.modalData[p];
          if (typeof valueParams !== 'undefined')
            params[p] = extra.modalData[p];
        });
      } else if (!action.queryParams && extra.modalData) {
        body = extra.modalData;
      }
      ///////////////////////////
      const httpMethod = action.verb.toUpperCase();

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
              callBackFuncErr({...e, extra});
            }
          }
        });
    } else {
      if (extra.otherParams) {
        if (extra.otherParams.paramToEncode) {
          Object.keys(extra.otherParams.paramToEncode).forEach((item: any) => {
            extra.otherParams.paramToEncode[item] = encodeURIComponent(
              extra.otherParams.paramToEncode[item]
            );
          });
        }
      }
      callBackFunc(extra);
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
        }
      });
  }

  private getReloadAruWidgetHost() {
    const msg =
      this.actionTableSelected?.toast?.message ||
      this.actionTableSelected?.more?.toast?.message;
    if (msg)
      this.toastService.showToast(
        this.translocoService.translate(msg, {
          name: this.actionTableSelected.row.name
        }),
        ToastLevelEnum.Success
      );
  }

  private getManageContent(manageParams: ManageRequestData) {
    this.dynamicContainerRef.clear();

    const hostedComponent =
      this.viewContainerRef.createComponent(ManageModalComponent);

    hostedComponent.instance.manageMode = manageParams.manageMode; // create / edit / duplicate
    hostedComponent.instance.typologyId = manageParams.typologyId;
    hostedComponent.instance.controllerName = manageParams.controllerName;
    hostedComponent.instance.deploymentId = this.deploymentId =
      manageParams.deploymentId ?? '';
    hostedComponent.instance.deploymentParentId =
      manageParams.deploymentParentId ?? '';
    hostedComponent.instance.projectParentId =
      manageParams.projectParentId ?? '';
    hostedComponent.instance.categoryId = 'folder'; //this.categoryId;
    hostedComponent.instance.enableOnInit = manageParams.enableOnInit;
    hostedComponent.instance.otherParams = manageParams.otherParams || {};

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

  private setToggleOldValue(action: any) {
    this.templateDetailFolder.spec.details.costList.toggle.value =
      !this.templateDetailFolder.spec.details.costList.toggle.value;
    this.templateDetailFolder = {...this.templateDetailFolder};
  }

  private redirectToExternalDetail(data: any): void {
    if (data.row.parents && data.row.parents[0]) {
      const parent = data.row.parents[0];
      this.router.navigate(
        [
          this.navigationService.getDeploymentPagePath(
            ManagePageEnum.DetailChild,
            data.row.categoryId,
            parent.typologyId,
            parent.parentId,
            data.row.typologyId,
            data.row.serviceId
          )
        ],
        {
          queryParams: {
            deploymentName: `PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.${parent.typologyId.toUpperCase()}`,
            deploymentRootId: parent.parentId,
            typologyParent: parent.typologyId,
            deploymentParentId: parent.parentId
          }
        }
      );
    } else if (data.row.link) {
      this.cmpLegacyService.goToLegacy(data.row.link);
    } else if(data.row.enableDetailPage){
      this.router.navigate([
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Detail,
          data.row.categoryId,
          data.row.typologyId,
          data.row.serviceId
        )
      ]);
    }
  }

  private refreshData = (data?: SignalRFolderEvent): void => {
    if (data?.folderId == this.detailId)
      this.deploymentService.getFolderDetailById(this.detailId).subscribe({
        next: (deploymentData) => {
          this.initData(deploymentData);
        }
      });
  };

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

  getMoreActionPath(path: string, data: any) {
    let pathNewData: any = {queryParams: {}};
    if (path) {
      const fullPath = this.tableService
        .getDynamicUrl(path, {
          categoryId: 'folder',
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

  handlerCustomFolderModal(data: any) {}

  private deleteCallBack(data: any): void {
    this.router.navigate(['provisioning/folder']);
    if (data?.extra?.callBackMessage) {
      this.toastService.showToast(
        this.translocoService.translate(
          data.extra.callBackMessage,
          data.extra?.param
        ),
        ToastLevelEnum.Success
      );
    }
  }
}

class SignalRFolderEvent {
  folderId: string;
  userId: string;
}
