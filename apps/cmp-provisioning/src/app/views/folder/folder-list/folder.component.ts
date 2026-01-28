import {
  Component,
  OnDestroy,
  OnInit,
  inject,
  ViewContainerRef,
  ViewChild
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {WidgetAction} from '@/apps/cmp-provisioning/src/app/core/models/WidgetAction.model';
import {Subscription, switchMap} from 'rxjs';
import {WidgetController} from '@/apps/cmp-provisioning/src/app/controllers/widget-controller/widget.controller';
import {BreadcrumbProvisioningService} from '@/apps/cmp-provisioning/src/app/core/services/breadcrumb-provisioning-service/breadcrumb-provisioning.service';
import {TranslocoModule} from '@ngneat/transloco';
import {TemplateWizardModule} from '@/apps/cmp-provisioning/src/app/components/template-wizard/template-wizard.module';
import {
  FolderModalComponent,
  OpaPolicyService,
  SharedLibModule,
  TableService
} from 'shared-lib';
import {DeploymentActionEnum} from '../../../core/enums/deployment-action.enum';
import {ManageRequestData} from '../../../core/models/ManageRequestData.model';
import {ManageModalComponent} from '../../../components/template-wizard/manage-modal/manage-modal.component';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';
import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';

@Component({
  selector: 'aru-folder',
  templateUrl: './folder.component.html',
  styleUrls: ['./folder.component.scss'],
  imports: [TranslocoModule, TemplateWizardModule, SharedLibModule]
})
export class FolderComponent implements OnInit, OnDestroy {
  private activatedRoute = inject(ActivatedRoute);
  private widgetController = inject(WidgetController);
  private breadcrumbProvisioningService = inject(BreadcrumbProvisioningService);
  private router = inject(Router);
  private dynamicService = inject(DynamicService);
  private viewContainerRef = inject(ViewContainerRef);
  private deploymentService = inject(DeploymentService);
  private opaPolicyService = inject(OpaPolicyService);
  private tableService = inject(TableService);

  detailId: string = '';
  firstTimeData: boolean = true;
  deploymentId = '';
  deploymentChildId = '';
  templateUpdated: any;
  widgetActionSubscription!: Subscription;
  templateTable: any = {};
  actionTableSelected: any;
  onDeleting = false;
  opaActions = [];
  limitsForRegion = [];
  reload: boolean = false;

  template: any;
  searchPageTemplate: any;
  dynamicContainerRef!: ViewContainerRef;
  dataTableSubscription: Subscription;

  @ViewChild('customFolderModal')
  private customFolderModalComponent!: FolderModalComponent;

  ngOnInit() {
    this.getDeploymentActions();
    this.activatedRoute.params
      .pipe(
        switchMap((params: any) => {
          return this.activatedRoute.params;
        })
      )
      .subscribe((data: any) => {
        this.initData();
      });
    this.widgetActionSubscription =
      this.widgetController.HandleAction.subscribe((action: WidgetAction) => {
        this.customAction(action);
      });
    this.getTemplateByTypologyId();
  }

  private getTemplateByTypologyId() {
    this.dataTableSubscription = this.tableService.dataReceivedSbj.subscribe(
      (data: any) => {
        if (this.firstTimeData) {
          this.template.properties[0].actions[0]['action']['hidden'] =
            this.getValueHiddenBtnCondition(data);
          this.template.properties[0].reload =
            this.getValueHiddenBtnCondition(data);
        }
      }
    );
  }

  getValueHiddenBtnCondition(data: any) {
    if (data) {
      this.firstTimeData = false;
      return (
        data.filterData.filters.length === 0 &&
        data.filterData.search === '' &&
        data.page.totalElements === 0
      );
    }
    return false;
  }
  getDeploymentActions() {
    this.deploymentService
      .getDeploymentActions('folders')
      .subscribe((res: any) => {
        this.opaPolicyService.setPolicy(res.actions);
      });
  }

  ngOnDestroy() {
    this.widgetActionSubscription?.unsubscribe();
    this.dataTableSubscription?.unsubscribe();
    this.breadcrumbProvisioningService.resetBreadcrumb();
    this.dynamicContainerRef?.clear();
  }

  private initData() {
    this.template = this.activatedRoute.snapshot.data?.['folderData'];
  }

  public customAction(action: WidgetAction): any {
    //if (action.setActiveTab) return (this.activeTab = action.setActiveTab);
    if (action.disabled) return;

    if (action.type === DeploymentActionEnum.ManageContent) {
      this.execDynamicAction(
        action,
        this.getManageContent.bind(this),
        action.manageParams
      );
    }

    if (
      action.type === DeploymentActionEnum.CustomFolderModal ||
      action.type === DeploymentActionEnum.Create
    ) {
      this.customFolderModalComponent.fieldset = {
        title: 'PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.TITLE',
        btnCloseLabel:
          'PROVISIONING.FOLDER.DETAIL.TABS.SERVICES_MODAL.BTN_CANCEL',
        btnDismissLabel: 'PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.BTN_CONFIRM',
        createFolder: true
      };
      let callbackAction = this.handlerCustomFolderModal;
      this.customFolderModalComponent.btnDismissCallBack =
        callbackAction.bind(this);
      this.customFolderModalComponent.open();
    }

    if (action.layout === 'table') {
      this.manageActionTable(action, action.modalData);
    } else {
      //this.verifyActionType(action);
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
              callBackFuncErr({...e, extra});
            }
          }
        });
    } else {
      callBackFunc(extra);
    }
  }

  private getManageContent(manageParams: ManageRequestData) {
    this.dynamicContainerRef?.clear();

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
    hostedComponent.instance.enableOnInit = manageParams.enableOnInit;
    hostedComponent.instance.otherParams = manageParams.otherParams || {};

    hostedComponent.instance.manageDismissCallBack =
      this.refreshData.bind(this);

    if (manageParams.enableCancelCreationModal === false) {
      hostedComponent.instance.enableCancelCreationModal = false;
    }

    const hostedViewRef = this.dynamicContainerRef?.insert(
      hostedComponent.hostView
    );
    hostedViewRef.detectChanges();
  }

  private refreshData(data?: any): void {
    this.tableService.updateTable('folder');
  }

  private manageActionTable(action: any, modalCallbackData?: any) {
    //if (action.typeAction === 'multi') this.manageMultipleActionTable(action);
    if (action && action.template) {
      this.templateTable[action.template.entity] = action.template;
    }
    if (action && (action.type || action.key)) {
      this.actionTableSelected = action;
      switch (action.type || action.key) {
        case 'columns':
          this.router.navigate([`provisioning/folder/${action.row.id}`]);
          break;
        default:
          break;
      }
    }
  }

  handlerCustomFolderModal() {
    this.refreshData();
  }
}
