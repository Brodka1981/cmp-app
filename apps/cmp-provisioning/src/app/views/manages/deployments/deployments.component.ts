import {ActionsViewEnumDeployment} from '@/apps/cmp-provisioning/src/app/core/enums/actions-view.enum';
import {WidgetLayoutDeploymentsEnum} from '@/apps/cmp-provisioning/src/app/core/enums/widget-layout-deployments.enum';
import {WidgetLayoutEnum} from '@/apps/cmp-provisioning/src/app/core/enums/widget-layout.enum';
import {BreadcrumbProvisioningService} from '@/apps/cmp-provisioning/src/app/core/services/breadcrumb-provisioning-service/breadcrumb-provisioning.service';
import {CatalogueService} from '@/apps/cmp-provisioning/src/app/core/services/catalogue-service/catalogue.service';
import {ProvisioningNavigationService} from '@/apps/cmp-provisioning/src/app/core/services/provisioning-navigation/provisioning-navigation.service';
import {NavigateButtonsCard} from '@/apps/cmp-provisioning/src/app/views/manages/deployment-typologies/model/config-template-typologies.model';
import {NgClass} from '@angular/common';
import {Component, inject, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, NavigationExtras, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {ColumnMode, SelectionType} from '@swimlane/ngx-datatable';
import {firstValueFrom, Subscription} from 'rxjs';
import {
  ActionsEnum,
  CmpLegacyService,
  Configuration,
  FilterDataTable,
  GoogleTagManagerService,
  GtmEvent,
  GtmType,
  GtmView,
  OpaPolicyService,
  PageModel,
  ProfileService,
  SecureStorageService,
  SharedLibModule,
  TableDynamicService,
  TableService,
  ToastService
} from 'shared-lib';
import {DynamicModalComponent} from '../../../components/template-wizard/dynamic-modal/dynamic-modal.component';
import {TemplateWizardModule} from '../../../components/template-wizard/template-wizard.module';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {ManagePageEnum} from '../../../core/enums/provisioning-pages.enum';
import {ToastLevelEnum} from '../../../core/enums/toast.enum';
import {Typology} from '../../../core/models/Typology.model';
import {DeploymentService} from '../../../core/services/deployment-service/deployment.service';
import {WidgetController} from './../../../controllers/widget-controller/widget.controller';
import * as _ from 'lodash';

const REF_DATA_KEY = 'refData';

@Component({
  selector: 'aru-deployments',
  templateUrl: './deployments.component.html',
  styleUrls: ['./deployments.component.scss'],
  imports: [TranslocoModule, TemplateWizardModule, SharedLibModule, NgClass]
})
export class DeploymentsComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private profileService = inject(ProfileService);
  private activatedRoute = inject(ActivatedRoute);
  private deploymentService = inject(DeploymentService);
  private toastService = inject(ToastService);
  private translocoService = inject(TranslocoService);
  private tableService = inject(TableService);
  tableDynamicService = inject(TableDynamicService);
  private opaPolicyService = inject(OpaPolicyService);
  private navigationService = inject(ProvisioningNavigationService);
  private widgetController = inject(WidgetController);
  private breadcrumbProvisioningService = inject(BreadcrumbProvisioningService);
  private googleTagManagerService = inject(GoogleTagManagerService);
  private catalogueService = inject(CatalogueService);
  private cmpLegacyService = inject(CmpLegacyService);
  protected secureStorageService = inject(SecureStorageService);
  private templateController = inject(TemplateController);

  //layouts
  header: any;
  banner: any;
  table: any;
  templateTypology: any;
  tempTemplateTypology: any;

  categoryId!: string;
  state!: any;
  deploymentsList: any[] | null = null;
  showTableComponent = true;
  typologyId = '';
  controllerName = '';
  deploymentIdOnCreation = '';
  provisioningNotification: any;
  notifications: any[] = [];
  routeParamsSubscription!: Subscription;

  rowsFormatted: Array<any> = [];
  rows: Array<any> = [];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  page = new PageModel();
  sizeValueInit = 8;
  columns: any[] = [];
  columnsTemp: any[] = [];
  resetFilter = false;
  selected: any[] = [];
  rowsCheckboxSelected: any;
  filterData = new FilterDataTable();
  filtersComponent: any;
  excelDownloadOptions: any;
  excelDownloadColumnsOptions: any;
  dataMultipleAction: any;
  tempDataMultipleAction: any;
  rowsActionSelected: any;
  rowsMultipleActionSelected: any;
  getProjectsSubscribe: any;
  downloadExcelMultipleActions = false;

  configTemplateTable: any;
  templateTableSubjectSubscribe: any;
  deleteModalTemplate: any;
  readTransloco = 'PROVISIONING_FILE';

  opaActions = [];
  limitsForRegion = [];

  @ViewChild('dynamicModal')
  private modalComponent!: DynamicModalComponent;

  reloadAruWidgetHost = false;

  widgetActionSubscription!: Subscription;
  statusDeploymentSubjectSubscribe!: Subscription;

  typologiesParam: any;

  actionHeader: any = {};

  loader: boolean = true;

  constructor() {
    this.routeParamsSubscription = this.activatedRoute.params.subscribe(
      (params: any) => {
        this.filterData = new FilterDataTable();
        this.categoryId = params.categoryId;
        this.typologyId = params.typologyId;
        this.controllerName = this.catalogueService.getTypologyControllerName(
          this.categoryId,
          this.typologyId
        );
        if (this.typologyId) {
          this.rows = [];
          this.columns = [];
          this.page.totalElements = 0;
          this.resetFilter = !this.resetFilter;
          if (this.categoryId === 'soon') {
            this.initCategorySoon();
          } else {
            this.getTemplateByTypologyId();
            /* Update status deployment - By SignalR */
            this.getStatusDeploymentSubjectSubscribe();
          }
          this.googleTagManagerService.pageView(
            `${GtmView.Deployments} - ${this.typologyId} `
          );
        }
      }
    );
  }

  ngOnInit() {
    this.widgetActionSubscription =
      this.widgetController.HandleAction.subscribe((action) => {
        this.handleSectionActions(action);
      });
  }

  private handleSectionActions(action: any, fromChooseServiceAction = false) {
    if (action.type === ActionsViewEnumDeployment.Create) {
      if (
        fromChooseServiceAction ||
        (action.typologyId && action.typologyId !== this.typologyId)
      ) {
        this.createService(action);
      } else {
        this.goToCreateServer(this.actionHeader.label);
      }
    }

    if (action.type === ActionsViewEnumDeployment.GoToTechnicalPanel)
      this.goToTechnicalPanel();
    if (action.type === ActionsViewEnumDeployment.ExternalDetail)
      this.goToExternalDetail(this.actionHeader.label, action);
    if (action.type === ActionsViewEnumDeployment.ExternalPage)
      window.open(action.url, '_blank');
    if (action.type === ActionsViewEnumDeployment.chooseService)
      this.openModal({modal: action.modal, chooseService: true});
  }

  ngOnDestroy() {
    this.opaPolicyService.resetPolicy();
    this.routeParamsSubscription.unsubscribe();
    this.deploymentService.setStatusDeploymentSubject({});
    this.statusDeploymentSubjectSubscribe &&
      this.statusDeploymentSubjectSubscribe.unsubscribe();
    this.table && this.templateTableSubjectSubscribe.unsubscribe();
    this.table && this.tableService.setTemplateTableSubject(false);
    this.breadcrumbProvisioningService.resetBreadcrumb();
    this.widgetActionSubscription.unsubscribe();
  }

  setBreadcrumb() {
    this.typologiesParam =
      this.activatedRoute.snapshot.queryParamMap.get('typologies');
    if (this.typologiesParam) {
      this.breadcrumbProvisioningService.setBreadcrumb(
        this.categoryId,
        this.templateTypology
      );
    } else {
      this.breadcrumbProvisioningService.resetBreadcrumb();
    }
  }

  getStatusDeploymentSubjectSubscribe() {
    this.statusDeploymentSubjectSubscribe =
      this.deploymentService.StatusDeploymentSubject.subscribe(
        async (obj: any) => {
          if (obj.deploymentId) {
            //Check params after Test
            if (
              this.rows.find(
                (o: any) =>
                  o.id === obj.deploymentId ||
                  o.deploymentId === obj.deploymentId
              )
            ) {
              this.getDeploymentActions();
              await this.tableService.getDataFilterOptions(
                this.deploymentService,
                {
                  categoryId: this.categoryId,
                  typologyId: this.typologyId
                },
                true
              );
              this.getAllDeploymentsByCategory(
                {pageNumber: this.page.pageNumber, size: this.page.size},
                this.filterData,
                true
              );
            }
          }
        }
      );
  }

  getDeploymentActions(callback?: () => Promise<void>) {
    this.deploymentService
      .getDeploymentActions(this.controllerName)

      .subscribe({
        next: (res: any) => {
          //MockOpa
          //res.actions = OpaMock;
          this.opaActions = res.actions;
          this.limitsForRegion = res.limitsForRegion || [];
          this.opaPolicyService.setPolicy(this.opaActions);
          if (callback) callback();
        },
        error: () => {
          this.opaActions = [];
          this.limitsForRegion = [];
          this.opaPolicyService.resetPolicy();
          if (callback) callback();
        }
      });
  }

  async initTable(templateId: string) {
    await this.tableService.getConfigTemplate(
      templateId,
      null,
      this.deploymentService,
      {
        categoryId: this.categoryId,
        typologyId: this.typologyId
      }
    );

    this.templateTableSubjectSubscribe =
      this.tableService.TemplateTableSubject.subscribe((data: any) => {
        if (data && data.reload && data.reload.filtersComponent) {
          this.configTemplateTable = data.reload.configTemplateTable;
          this.filtersComponent = data.reload.filtersComponent;
        } else if (data) {
          data.configTemplateTable.emptyTemplate =
            data && data.configTemplateTable.emptyTemplate
              ? this.tableService.interpoleKbLinks(
                  data.configTemplateTable.emptyTemplate
                )
              : {};
          this.configTemplateTable = data.configTemplateTable;
          this.columns = data.columns;
          this.columnsTemp = data.columnsTemp;
          this.filterData = data.filterData;
          this.filtersComponent = data.filtersComponent;
          this.excelDownloadOptions = data.excel.rows;
          this.excelDownloadColumnsOptions = data.excel.columns;
          const pageNumber = data.pageNumber;
          this.sizeValueInit = data.size;
          this.dataMultipleAction = this.configTemplateTable.multipleActions;
          this.tempDataMultipleAction = JSON.stringify(
            this.configTemplateTable.multipleActions
          );
          // Call service: get rows table!
          this.getAllDeploymentsByCategory(
            {pageNumber, size: this.sizeValueInit},
            this.filterData,
            true
          );
        }
      });
  }

  initCategorySoon() {
    this.table = false;
    const t = this.typologyId.toUpperCase();
    let soon = [
      {
        layout: 'soon',
        title: `PROVISIONING_FILE.PROVISIONING.CATEGORY_SOON.${t}.TITLE`,
        badge: `PROVISIONING_FILE.PROVISIONING.CATEGORY_SOON.${t}.BADGE`,
        description: `PROVISIONING_FILE.PROVISIONING.CATEGORY_SOON.${t}.DESCRIPTION`,
        bodyTitle: `PROVISIONING_FILE.PROVISIONING.CATEGORY_SOON.${t}.BODY.TITLE`,
        bodyDescription: `PROVISIONING_FILE.PROVISIONING.CATEGORY_SOON.${t}.BODY.DESCRIPTION`,
        badgeClass: 'bg-blue-gradient text-uppercase'
      }
    ];
    this.mappingLayoutDeployments(soon);
  }

  resetTable() {
    this.rows = [];
    this.columnsTemp = [];
    this.columns = [];
    this.filterData = new FilterDataTable();
    this.filtersComponent = null;
    this.page.totalElements = 0;
    this.configTemplateTable = null;
  }

  private getTemplateByTypologyId() {
    this.deploymentService
      .getTemplateViewDeployments(this.typologyId)
      .subscribe(
        (res: any) => {
          this.tempTemplateTypology = res.properties;
          this.getDeploymentActions(this.initTable.bind(this, this.typologyId));
        },
        (error: any) => this.mappingLayoutError()
      );
  }

  getAllDeploymentsByCategory(
    pageInfo: any,
    filterData: any,
    mapping: boolean = false
  ) {
    this.page.pageNumber = pageInfo.pageNumber;
    this.page.size = pageInfo.size;
    this.rowsCheckboxSelected = {};
    this.selected = [];
    const filters = this.tableService.setQueryFilters(
      this.page.pageNumber,
      this.page.size,
      filterData
    );
    const objApi = this.configTemplateTable.api;
    const endpoint = this.tableService.getDynamicUrl(objApi.endpoint, {
      categoryId: this.categoryId,
      typologyId: this.typologyId
    });
    this.getProjectsSubscribe && this.getProjectsSubscribe.unsubscribe();

    this.getProjectsSubscribe = this.tableDynamicService
      .dynamicAction(objApi.service, objApi.verb, endpoint, true, {}, filters, {
        observe: 'response'
      })
      .subscribe(
        async (data: any) => {
          const {rows, rowsFormatted, totalElements} =
            this.tableService.setTableRows(data, 'x-elements-deployment');
          this.rows = rows;
          this.rowsFormatted = rowsFormatted;
          this.page.totalElements = totalElements;
          if (mapping || this.getValueHiddenBtnCondition())
            this.mappingLayoutDeployments(this.tempTemplateTypology);
        },
        (error) => {
          this.mappingLayoutError();
        }
      );
  }

  mappingLayoutDeployments(templateTypology: any) {
    if (templateTypology)
      templateTypology = this.tableService.interpoleKbLinks(templateTypology);

    let widgetMapped: any[] = [];
    if (templateTypology)
      widgetMapped = templateTypology.map((widget: any) => {
        switch (widget.layout) {
          case WidgetLayoutDeploymentsEnum.Header:
            this.actionHeader = widget.actions[0];
            widget.actions[0]['action']['hidden'] = this.actionHeader['action']
              .internal
              ? false
              : this.getValueHiddenBtnCondition();
            break;
          case WidgetLayoutDeploymentsEnum.Message:
            // Inserire eventuali parametri da passare per crowdin
            if (widget.key === 'location-limits') {
              widget.parameters = {
                typologyId: this.typologyId,
                limitsForRegion: this.limitsForRegion,
                key: widget.key
              };
            }
            break;
          case WidgetLayoutDeploymentsEnum.Table:
            widget.bodyChildTemplate = true;
            this.table = widget;
            break;
          case WidgetLayoutDeploymentsEnum.ContainerCard:
            if (widget.apiRowsTableEmpty && this.getValueHiddenBtnCondition()) {
              widget.api = widget.apiRowsTableEmpty;
            }
            break;
          case WidgetLayoutEnum.Conditional:
            return this.templateController.interpolateOnTemplate(widget, {
              actions: this.opaActions
            });
        }
        return widget;
      });

    if (_.isEmpty(widgetMapped)) {
      this.mappingLayoutError();
    } else {
      this.loader = false;
      this.templateTypology = widgetMapped;
      this.reloadAruWidgetHost = !this.reloadAruWidgetHost;
      this.setBreadcrumb();
    }
  }

  mappingLayoutError() {
    this.templateTypology = [
      {
        layout: 'message',
        title: 'PROVISIONING_FILE.ERRORS.WARNING',
        description: 'PROVISIONING_FILE.ERRORS.DEPLOYMENTS',
        type: 'warning',
        direction: 'vertical'
      }
    ];
    this.loader = false;
    this.setBreadcrumb();
  }

  getValueHiddenBtnCondition() {
    return (
      this.filterData.filters.length === 0 &&
      this.filterData.search === '' &&
      this.page.totalElements === 0
    );
  }

  getDeploymentDetail() {
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Detail,
          this.categoryId,
          this.typologyId,
          this.rowsActionSelected.row.id ||
            this.rowsActionSelected.row.deploymentId
        )
      ],
      {
        queryParams: {
          typologies: this.typologiesParam,
          nameTypology: this.templateTypology[0]?.title
        }
      }
    );
  }

  createDeployment(more: any, row: any) {
    const newData: NavigationExtras = {};
    newData.queryParams = {
      typologies: this.typologiesParam,
      nameTypology: more?.typology?.label
        ? more?.typology?.label
        : this.templateTypology[0]?.title,
      typologyParent: this.typologyId
    };

    if (more?.typology?.id) this.typologyId = more?.typology?.id;
    const path = this.navigationService.getDeploymentPagePath(
      ManagePageEnum.Create,
      this.categoryId,
      this.typologyId
    );

    if (more?.manageParams && more?.manageParams.initValues) {
      // more?.manageParams?.initValues.forEach((p: any) => {
      //   p.value = this.tableService.getDynamicUrl(p.value, row);
      // });
      newData.queryParams[REF_DATA_KEY] = this.secureStorageService.cryptData(
        more.manageParams.initValues
      );
    }

    this.router.navigate([path], newData);
  }

  duplicateDeployment() {
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Duplicate,
          this.categoryId,
          this.typologyId,
          this.rowsActionSelected.row.id ||
            this.rowsActionSelected.row.deploymentId
        )
      ],
      {
        queryParams: {
          typologies: this.typologiesParam,
          nameTypology: this.templateTypology[0]?.title
        }
      }
    );
  }

  editDeployment() {
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Edit,
          this.categoryId,
          this.typologyId,
          this.rowsActionSelected.row.id ||
            this.rowsActionSelected.row.deploymentId
        )
      ],
      {
        queryParams: {
          typologies: this.typologiesParam,
          nameTypology: this.templateTypology[0]?.title
        }
      }
    );
  }

  consoleDeployment() {
    let service: string = '';
    let verb: string = '';
    let endpoint: string = '';

    let projectId: string = '';
    let deploymentId: string = '';

    service = this.rowsActionSelected.more.service;
    verb = this.rowsActionSelected.more.verb;
    endpoint = this.rowsActionSelected.more.endpoint;

    projectId = this.rowsActionSelected.row.project.id;
    deploymentId = this.rowsActionSelected.row.deploymentId;

    const url = this.tableService.getDynamicUrl(endpoint, {
      projectId: projectId,
      deploymentId: deploymentId
    });

    this.tableDynamicService
      .dynamicAction(service, verb, url, false, {}, {}, {})
      .subscribe(async (data: any) => {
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
              typologies: this.typologiesParam,
              nameTypology: this.templateTypology[0]?.title,
              url: data.url,
              token: data.token,
              projectId: projectId,
              deploymentId: deploymentId,
              deploymentName: this.rowsActionSelected.row.name,
              typologyId: this.typologyId,
              categoryId: this.categoryId
            }
          }
        );
      });
  }

  createService(action: any) {
    const typologyData = this.catalogueService.getTypologyDetailData(
      action.typologyId
    );

    if (typologyData) {
      let {category, categoryId, name} = typologyData;

      const path = this.navigationService.getDeploymentPagePath(
        ManagePageEnum.Create,
        categoryId,
        action.typologyId
      );
      const link_url = `${Configuration.host}/#/${path}`;
      this.googleTagManagerService.pushEvent({
        event: GtmEvent.CtaClick,
        link_text: action.label || `create_${action.typologyId}`,
        link_url,
        type: GtmType.Table,
        name: '',
        index: ''
      });

      let navParams: NavigationExtras = {
        queryParams: {
          typologies: category,
          nameTypology: name
        }
      };
      const blockStorageChilds =
        this.catalogueService.getBlockStorageChildsId();
      if (blockStorageChilds.includes(typologyData.id)) {
        this.getStorageTypologyChildNavigationParams(
          typologyData,
          path,
          navParams
        );
      } else {
        this.router.navigate([path], navParams);
      }
    }
  }

  private getStorageTypologyChildNavigationParams(
    typologyData: Typology,
    path: string,
    extras: NavigationExtras
  ) {
    if (!typologyData.parentId) {
      this.deploymentService.getStorages().subscribe({
        next: (res: any) => {
          if (res && res[0]) {
            typologyData.parentId = res[0].id || res[0].deploymentId;

            this.router.navigate(
              [path],
              this.setStorageChildsQueryParams(extras, typologyData)
            );
          }
        }
      });
    } else {
      this.router.navigate(
        [path],
        this.setStorageChildsQueryParams(extras, typologyData)
      );
    }
  }

  private setStorageChildsQueryParams(
    navParams: NavigationExtras,
    typology: any
  ) {
    if (navParams.queryParams) {
      delete navParams.queryParams['nameTypology'];

      navParams.queryParams = {
        ...navParams.queryParams,
        ...{
          deploymentRootId: typology.parentId,
          deploymentParentId: typology.parentId,
          typologyParent: typology.availableParents[0],
          deploymentName: this.catalogueService
            .getCategoryDetailData(typology.categoryId)
            .find((t) => t.id === typology.availableParents[0])?.title
        }
      };
      return navParams;
    } else {
      return navParams;
    }
  }

  goToCreateServer(link_text?: string) {
    const path = this.navigationService.getDeploymentPagePath(
      ManagePageEnum.Create,
      this.categoryId,
      this.typologyId
    );
    const link_url = `${Configuration.host}/#/${path}`;
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.CtaClick,
      link_text: link_text || `create_${this.typologyId}`,
      link_url,
      type: GtmType.Table,
      name: '',
      index: ''
    });
    this.router.navigate([path], {
      queryParams: {
        typologies: this.typologiesParam,
        nameTypology: this.templateTypology[0]?.title
      }
    });
  }

  goToExternalDetail(link_text: string, action: any) {
    const path = this.navigationService.getDeploymentPagePath(
      ManagePageEnum.ExternalDetail,
      this.categoryId,
      this.typologyId,
      '',
      '',
      '',
      '',
      action.detailId,
      action?.type
    );
    const link_url = `${Configuration.host}/#/${path}`;
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.CtaClick,
      link_text: link_text || `externalDetail_${this.typologyId}`,
      link_url,
      type: GtmType.Table,
      name: '',
      index: ''
    });
    this.router.navigate([path], {
      queryParams: {
        typologies: this.typologiesParam,
        nameTypology: this.templateTypology[0]?.title
      }
    });
  }

  getProvisioningNotificationUpdate(event: any): void {
    this.provisioningNotification = event;
  }

  handleColumnAction(obj: any) {
    this.rowsActionSelected = {
      more: obj.column,
      row: obj.row
    };

    if (obj.column.key === 'name') {
      this.navigateToDetail(obj.row, obj.column?.optionsType?.manageParams);
    }
    if (obj.column.type === 'modalLink') {
      this.openModal({modalTarget: obj.column.optionsType.modal, row: obj.row});
    }
  }

  handlePage(obj: any) {
    this.getAllDeploymentsByCategory(
      {pageNumber: obj.pageNumber, size: obj.size},
      this.filterData
    );
  }

  handlePageSize(obj: any) {
    this.page.pageNumber = 0;
    this.getAllDeploymentsByCategory(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleSort(obj: any) {
    this.filterData.sorts = obj.sorts;
    this.page.pageNumber = 0;
    this.getAllDeploymentsByCategory(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleSelected(obj: any) {
    this.rowsCheckboxSelected = obj;
    this.checkRowMultipleAction(obj);
  }

  handleSelectedAll() {
    this.rowsCheckboxSelected = {selected: this.rowsFormatted};
    this.selected = [...this.rowsFormatted];
    this.checkRowMultipleAction(this.rowsCheckboxSelected);
  }

  handleActionMore({more, row}: any) {
    this.rowsActionSelected = {more, row};
    switch (more.key) {
      case ActionsEnum.Detail:
        this.navigateToDetail(row, more.manageParams);
        break;
      case ActionsEnum.Delete:
        this.openDeleteModal(row);
        break;
      case ActionsEnum.FileConfig:
        this.downloadFileConfig();
        break;
      case ActionsEnum.DownloadFile:
        this.downloadFile();
        break;
      case ActionsEnum.Create:
      case ActionsEnum.Snapshot:
        this.createDeployment(more, row);
        break;
      case ActionsEnum.Duplicate:
        this.duplicateDeployment();
        break;
      case ActionsEnum.Edit:
        this.editDeployment();
        break;
      case ActionsEnum.Console:
        this.consoleDeployment();
        break;
      case ActionsEnum.Restore:
        this.openRestoreModal(row);
        break;
      case ActionsEnum.Reset:
        this.openResetModal(row);
        break;
      case ActionsEnum.Shutdown:
        this.openShutdownModal(row);
        break;
      case ActionsEnum.Start:
        this.startServer(row);
        break;
      case ActionsEnum.SetPassword:
        this.openSetPasswordModal(row);
        break;
      case ActionsEnum.GenericModal:
        this.openModalById(
          row,
          more?.manageParams.modalKey,
          this.genericActionDeploymentModalAndRefresh.bind(this)
        );
        break;
    }
  }

  private navigateToDetail(row: any, manageParams: any) {
    if (manageParams) {
      manageParams = this.templateController.interpolateOnTemplate(
        manageParams,
        row
      );
      this.redirectToDetailWithManageParams(manageParams);
    } else {
      this.getDeploymentDetail();
    }
  }

  startServer(multi: boolean = false) {
    let ids: any[] = [];
    let service: string = '';
    let verb: string = '';
    let endpoint: string = '';

    verb = this.rowsActionSelected.more.verb;
    service = this.rowsActionSelected.more.service;
    endpoint = this.rowsActionSelected.more.endpoint;
    ids.push(
      this.rowsActionSelected.row.deploymentId || this.rowsActionSelected.row.id
    );

    let projectId = this.rowsActionSelected.row.project.id;
    let deploymentId = this.rowsActionSelected.row.deploymentId;

    const url = this.tableService.getDynamicUrl(endpoint, {
      projectId: projectId,
      deploymentId: deploymentId
    });

    let nested: boolean = false;

    this.tableDynamicService
      .dynamicAction(service, verb, url, true, {}, {ids}, {})
      .subscribe(async (data: any) => {
        this.toastService.showToast(
          this.translocoService.translate(
            nested
              ? this.rowsActionSelected.more?.toastNested?.message
              : this.rowsActionSelected.more?.toast?.message,
            {
              name: this.rowsActionSelected.row.name
            }
          ),
          ToastLevelEnum.Success
        );
        await this.handlerRefreshDeployment();
      });
  }

  /* Modale generica */
  /* Utilizziamo questa, non creiamo altri metodi per fare la stessa cosa */
  private openModalById(row: any, id: string, callback: any) {
    this.modalComponent.fieldset = {
      ...this.configTemplateTable?.modal[id]
    };
    this.modalComponent.btnDismissCallBack = callback;
    this.modalComponent.open({rowSelected: row});
  }

  private openRestoreModal(row: any) {
    this.modalComponent.fieldset = {
      ...this.configTemplateTable?.modal?.restoreAction
    };
    this.modalComponent.btnDismissCallBack = this.restoreDeployment.bind(this);
    this.modalComponent.open({rowSelected: row});
  }

  private openResetModal(row: any) {
    this.modalComponent.fieldset = {
      ...this.configTemplateTable?.modal?.resetAction
    };
    this.modalComponent.btnDismissCallBack = this.resetDeployment.bind(this);
    this.modalComponent.open({rowSelected: row});
  }

  private openDeleteModal(row: any) {
    this.modalComponent.fieldset = {
      ...this.configTemplateTable?.modal?.deleteAction
    };
    this.modalComponent.btnDismissCallBack = this.deleteDeployment.bind(this);
    this.modalComponent.open({rowSelected: row});
  }

  private openShutdownModal(row: any) {
    this.modalComponent.fieldset = {
      ...this.configTemplateTable?.modal?.shutdownAction
    };
    this.modalComponent.btnDismissCallBack = this.shutdownDeployment.bind(this);
    this.modalComponent.open({rowSelected: row});
  }

  private openSetPasswordModal(row: any) {
    this.modalComponent.fieldset = {
      ...this.configTemplateTable?.modal?.setpasswordAction
    };
    this.modalComponent.btnDismissCallBack =
      this.setPasswordDeployment.bind(this);
    this.modalComponent.open({rowSelected: row});
  }

  handleChangeMultipleAction(event: any) {
    this.rowsMultipleActionSelected =
      this.configTemplateTable.multipleActions.find(
        (obj: any) => obj.key === event
      );
    switch (event) {
      case ActionsEnum.FileConfig:
        this.downloadFileConfig(true);
        break;
      case ActionsEnum.Delete:
        this.openMultipleDeleteModal();
        break;
      case ActionsEnum.Xls:
        this.downloadExcelMultipleActions = !this.downloadExcelMultipleActions;
        break;
    }
  }

  private openMultipleDeleteModal() {
    this.modalComponent.fieldset = {
      ...this.configTemplateTable?.modal?.deleteMultipleAction
    };
    this.modalComponent.btnDismissCallBack =
      this.deleteMultipleDeployment.bind(this);
    this.modalComponent.open({
      rowSelected: this.rowsCheckboxSelected.selected
    });
  }

  private openModal({
    modalTarget,
    row,
    modal,
    chooseService
  }: {
    modalTarget?: string;
    row?: any;
    modal?: any;
    chooseService?: boolean;
  }) {
    if (modal) {
      this.setModalCallBack(modal, chooseService);
      this.modalComponent.open();
    } else {
      // from Table
      const targetModal = this.configTemplateTable?.modal?.[modalTarget || ''];
      this.setModalCallBack(targetModal, chooseService);
      this.modalComponent.btnCloseCallBack = this.modalComponent.close();
      this.modalComponent.open({rowSelected: row});
    }
  }

  private setModalCallBack(modal: any, chooseService = false) {
    this.modalComponent.fieldset = {...modal};
    if (modal.callBack) {
      this.modalComponent.btnDismissCallBack = (callbackData) => {
        if (modal.callBack.action) {
          const actionData = this.templateController.interpolateOnTemplate(
            modal.callBack.action,
            callbackData
          );
          this.handleSectionActions(actionData, chooseService);
        }
      };
    }
  }

  downloadFileConfig(multi: boolean = false) {
    let ids: any[] = [];
    let service: string = '';
    let verb: string = '';
    let endpoint: string = '';
    if (multi) {
      verb = this.rowsMultipleActionSelected.verb;
      service = this.rowsMultipleActionSelected.service;
      endpoint = this.rowsMultipleActionSelected.endpoint;

      ids =
        this.rowsCheckboxSelected &&
        this.rowsCheckboxSelected.selected.map((obj: any) => obj.deploymentId);
    } else {
      verb = this.rowsActionSelected.more.verb;
      service = this.rowsActionSelected.more.service;
      endpoint = this.rowsActionSelected.more.endpoint;
      ids.push(
        this.rowsActionSelected.row.deploymentId ||
          this.rowsActionSelected.row.id
      );
    }
    const url = this.tableService.getDynamicUrl(endpoint, {});
    this.tableDynamicService
      .dynamicAction(service, verb, url, true, {}, {ids}, {})
      .subscribe(async (data: any) => {
        this.downloadFileBlob(data);
      });
  }

  downloadFile() {
    const service = this.rowsActionSelected.more.service;
    const endpoint = this.rowsActionSelected.more.endpoint;
    const url = this.tableService.getDynamicUrl(
      endpoint,
      this.rowsActionSelected.row
    );
    this.tableDynamicService.downloadFile(service, url);
  }

  deleteMultipleDeployment(deleteOption: any) {
    this.deleteDeployment(deleteOption, true);
  }

  resetDeployment(resetOption: any) {
    const more = this.rowsActionSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.rowsActionSelected.row,
      ...this.rowsActionSelected.more.parameters
    });

    let nested: boolean = false;
    if (resetOption?.resetOption != null) {
      nested = resetOption.resetOption;
    }

    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, {}, {nested}, {})
      .subscribe(async (data: any) => {
        this.toastService.showToast(
          this.translocoService.translate(
            nested
              ? this.rowsActionSelected.more?.toastNested?.message
              : this.rowsActionSelected.more?.toast?.message,
            {
              name: this.rowsActionSelected.row.name
            }
          ),
          ToastLevelEnum.Success
        );
        await this.handlerRefreshDeployment();
      });
  }

  shutdownDeployment(shutdownOption: any) {
    const more = this.rowsActionSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.rowsActionSelected.row,
      ...this.rowsActionSelected.more.parameters
    });

    let nested: boolean = false;
    if (shutdownOption?.shutdownOption != null) {
      nested = shutdownOption.shutdownOption;
    }

    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, {}, {nested}, {})
      .subscribe(async (data: any) => {
        this.toastService.showToast(
          this.translocoService.translate(
            nested
              ? this.rowsActionSelected.more?.toastNested?.message
              : this.rowsActionSelected.more?.toast?.message,
            {
              name: this.rowsActionSelected.row.name
            }
          ),
          ToastLevelEnum.Success
        );
        await this.handlerRefreshDeployment();
      });
  }

  setPasswordDeployment(setPasswordOption: any) {
    const more = this.rowsActionSelected.more;

    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.rowsActionSelected.row,
      ...this.rowsActionSelected.more.parameters
    });

    let nested: boolean = false;
    if (setPasswordOption?.setPasswordOption != null) {
      nested = setPasswordOption.setPasswordOption;
    }

    this.tableDynamicService
      .dynamicAction(
        more.service,
        more.verb,
        endpoint,
        true,
        setPasswordOption,
        {nested},
        {}
      )
      .subscribe(async (data: any) => {
        this.toastService.showToast(
          this.translocoService.translate(
            nested
              ? this.rowsActionSelected.more?.toastNested?.message
              : this.rowsActionSelected.more?.toast?.message,
            {
              name: this.rowsActionSelected.row.name
            }
          ),
          ToastLevelEnum.Success
        );
        await this.handlerRefreshDeployment();
      });
  }

  startDeployment(startOption: any) {
    const more = this.rowsActionSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.rowsActionSelected.row,
      ...this.rowsActionSelected.more.parameters
    });

    let nested: boolean = false;
    if (startOption?.startOption != null) {
      nested = startOption.startOption;
    }

    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, {}, {nested}, {})
      .subscribe(async (data: any) => {
        this.toastService.showToast(
          this.translocoService.translate(
            nested
              ? this.rowsActionSelected.more?.toastNested?.message
              : this.rowsActionSelected.more?.toast?.message,
            {
              name: this.rowsActionSelected.row.name
            }
          ),
          ToastLevelEnum.Success
        );
        await this.handlerRefreshDeployment();
      });
  }

  restoreDeployment(restoreOption: any) {
    const more = this.rowsActionSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.rowsActionSelected.row,
      ...this.rowsActionSelected.more.parameters
    });

    let nested: boolean = false;
    if (restoreOption?.restoreOption != null) {
      nested = restoreOption.restoreOption;
    }

    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, {}, {nested}, {})
      .subscribe(async (data: any) => {
        this.toastService.showToast(
          this.translocoService.translate(
            nested
              ? this.rowsActionSelected.more?.toastNested?.message
              : this.rowsActionSelected.more?.toast?.message,
            {
              name: this.rowsActionSelected.row.name
            }
          ),
          ToastLevelEnum.Success
        );
        await this.handlerRefreshDeployment();
      });
  }

  genericActionDeploymentModalAndRefresh() {
    const more = this.rowsActionSelected.more;
    const endpoint = this.tableService.getDynamicUrl(more.endpoint, {
      ...this.rowsActionSelected.row,
      ...this.rowsActionSelected.more.parameters
    });

    this.tableDynamicService
      .dynamicAction(more.service, more.verb, endpoint, true, {}, {}, {})
      .subscribe(async (data: any) => {
        this.toastService.showToast(
          this.translocoService.translate(
            this.rowsActionSelected.more?.toast?.message,
            {
              name: this.rowsActionSelected.row.name
            }
          ),
          ToastLevelEnum.Success
        );
        await this.handlerRefreshDeployment();
      });
  }

  deleteDeployment(deleteOption: any, multi: boolean = false) {
    let ids: any[] = [];
    let service: string = '';
    let verb: string = '';
    let endpoint: string = '';
    let url: string = '';
    let callbackToast: any;
    let nested: boolean = false;
    let params = {};
    if (deleteOption) {
      nested = Object.values(deleteOption).some((opt) => opt == true);
    }
    if (multi) {
      verb = this.rowsMultipleActionSelected.verb;
      service = this.rowsMultipleActionSelected.service;
      endpoint = this.rowsMultipleActionSelected.endpoint;
      url = this.tableService.getDynamicUrl(endpoint, {});
      ids =
        this.rowsCheckboxSelected &&
        this.rowsCheckboxSelected.selected.map((obj: any) => obj.deploymentId);

      callbackToast = {
        label: nested
          ? this.rowsMultipleActionSelected?.toastNested?.message
          : this.rowsMultipleActionSelected?.toast?.message,
        params: {
          name: ''
        }
      };
      params = {
        ids,
        ...deleteOption
      };
    } else {
      verb = this.rowsActionSelected.more.verb;
      service = this.rowsActionSelected.more.service;
      endpoint = this.rowsActionSelected.more.endpoint;
      url = this.tableService.getDynamicUrl(endpoint, {
        ...this.rowsActionSelected.row
      });
      if (deleteOption != null) {
        params = deleteOption;
      }
      /*ids.push(
        this.rowsActionSelected.row.deploymentId ||
          this.rowsActionSelected.row.id
      );*/
      callbackToast = {
        label: nested
          ? this.rowsActionSelected.more?.toastNested?.message
          : this.rowsActionSelected.more?.toast?.message,
        params: {
          name: this.rowsActionSelected.row.name
        }
      };
    }
    this.tableDynamicService
      .dynamicAction(service, verb, url, true, {}, params, {})
      .subscribe(async (data: any) => {
        this.toastService.showToast(
          this.translocoService.translate(
            callbackToast.label,
            callbackToast.params
          ),
          ToastLevelEnum.Success
        );
        await this.handlerRefreshDeployment();
      });
  }

  /* Refresh generico */
  /* Utilizziamo questo, non creiamo altri metodi per fare la stessa cosa */
  async handlerRefreshDeployment() {
    this.page.pageNumber = 0;
    this.getDeploymentActions();
    await this.tableService.getDataFilterOptions(
      this.deploymentService,
      {
        categoryId: this.categoryId,
        typologyId: this.typologyId
      },
      true
    );
    this.getAllDeploymentsByCategory(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  checkRowMultipleAction(obj: any) {
    const temp = JSON.parse(this.tempDataMultipleAction);
    this.dataMultipleAction = this.tableService.checkMultipleAction(
      obj,
      temp,
      this.readTransloco
    );
  }

  handleFilterSelected(filters: any) {
    this.filterData.filters = filters || [];
    this.page.pageNumber = 0;
    this.selected = [];
    this.getAllDeploymentsByCategory(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleFilterColumns(obj: any) {
    this.columns = obj.new;
    this.columnsTemp = obj.temp;
  }

  handleFilterSearch(obj: any) {
    this.filterData.search = obj;
    this.page.pageNumber = 0;
    this.selected = [];
    this.getAllDeploymentsByCategory(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleRefreshFilterSearch(obj: any) {
    this.filterData.search = obj;
  }

  handleDownloadExcel({payload, timeZone}: any) {
    const action = this.configTemplateTable.multipleActions.find(
      (obj: any) => obj.key === ActionsEnum.Xls
    );
    let url = this.tableService.getDynamicUrl(action.endpoint, {
      ...action.parameters,
      categoryId: this.categoryId,
      typologyId: this.typologyId
    });
    const params = {
      exportRequest: encodeURIComponent(JSON.stringify(payload)),
      timeZone
    };
    this.tableDynamicService.downloadFile(action.service, url, params);
  }

  downloadFileBlob(data: any): void {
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

  handleResetFilter() {
    this.resetFilter = !this.resetFilter;
    this.filterData.search = '';
    this.handleFilterSelected([]);
  }

  handleWidgetEventLayout(event: any) {
    switch (event.layout) {
      case WidgetLayoutEnum.SectionHeader:
        if (event.output.type === ActionsViewEnumDeployment.Create)
          this.goToCreateServer();
        break;
      case WidgetLayoutEnum.ContainerCard:
        const {action, obj} = event.output;
        if (action.id === NavigateButtonsCard.List)
          this.navigateTo(ManagePageEnum.Typology, action);
        else if (action.id === NavigateButtonsCard.Legacy) {
          this.emitGtmEventContainerCard(
            action?.text,
            '',
            action?.payload?.pathLegacy
          );
          this.goToLegacy(action?.payload?.pathLegacy);
        } else if (action.id === NavigateButtonsCard.Path)
          this.goToPath(action);
        break;
      default:
        break;
    }
  }

  getOpaEmptyCustomTemplate(btn: any, props: string) {
    if (btn.opaKey) {
      const opa = this.opaActions.find((res: any) => res.key === btn.opaKey);
      btn.disabled = opa ? opa[props] : false;
      return btn.disabled;
    } else {
      switch (props) {
        case 'key':
          btn.disabled = true;
          return btn.disabled;
        case 'disabled':
          btn.disabled = false;
          return btn.disabled;
        default:
          btn.disabled = true;
          return btn.disabled;
      }
    }
  }

  getActionsBtnEmptyCustomTemplate(btn: any) {
    if (!btn.disabled) {
      switch (btn.id) {
        case 'create':
          this.goToCreateServer(btn.label);
          break;
        case 'externallink':
          window.open(btn.externalLink, '_blank');
          break;
        case ActionsViewEnumDeployment.chooseService:
          this.openModal({modalTarget: btn.modal, chooseService: true});
          break;
        case 'externalDetail':
          this.goToExternalDetail(this.actionHeader.label, btn);
          break;
        default:
          break;
      }
    }
  }

  filterMultipleOptions(multipleActions: any) {
    return multipleActions?.filter((o: any) => o.key !== ActionsEnum.Xls);
  }

  goToTechnicalPanel() {
    this.cmpLegacyService.goToTechnicalPanel();
  }

  goToLegacy(url?: string) {
    this.cmpLegacyService.goToLegacy(url);
  }

  goToPath(action: any) {
    let {path, pathNewData} = this.getMoreActionPath(
      action?.payload.path,
      action
    );
    this.emitGtmEventContainerCard(action?.text, path);
    this.router.navigate([path], pathNewData);
  }

  getMoreActionPath(path: string, data: any) {
    let pathNewData: any = {queryParams: {}};
    if (path) {
      const fullPath = this.tableService
        .getDynamicUrl(path, {
          ...data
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

  navigateTo(pageEnum: string, action: any, deploymentId?: string) {
    const typologies = this.catalogueService.typologies;
    if (typologies && action?.payload?.typologyId) {
      const t = typologies.find(
        (obj: any) => obj.id === action?.payload?.typologyId
      );
      if (t?.id) {
        const url = this.navigationService.getDeploymentPagePath(
          pageEnum,
          t.categoryId,
          t.id,
          deploymentId
        );
        this.emitGtmEventContainerCard(action?.text, url);
        this.router.navigate([url], {
          queryParams: {typologies: t.category}
        });
      }
    } else if (action?.href) {
      this.emitGtmEventContainerCard(action?.text, '', action.href);
    }
  }

  emitGtmEventContainerCard(
    link_text: string,
    link_url: string,
    link_external?: string
  ) {
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.CtaClick,
      type: GtmType.Card,
      link_text,
      link_url: link_external
        ? link_external
        : `${Configuration.host}/#/${link_url}`,
      index: '1'
    });
  }

  private async redirectToDetailWithManageParams(manageParams: any) {
    let typologyData = this.catalogueService.getTypologyDetailData(
      manageParams.typologyId
    );

    if (!typologyData) return;

    //figli blockStorage
    const blockStorageChilds = this.catalogueService.getBlockStorageChildsId();

    // se la tipologia corrente è un blockStorageChild
    if (blockStorageChilds.includes(typologyData.id)) {
      if (!typologyData.parentId) {
        const resourceParentId = await firstValueFrom(
          this.deploymentService.getStorages()
        );
        if (resourceParentId?.length) {
          typologyData.parentId = resourceParentId[0].id; //ITBG-Bergamo
          manageParams.deploymentParentId = typologyData.parentId ?? null;
        }
      } else {
        manageParams.deploymentParentId = typologyData.parentId;
      }
    }

    const {deploymentId, typologyId, deploymentParentId, deploymentParentName} =
      manageParams;

    if (deploymentParentId) {
      this.navigationService.goToDetailChild(
        deploymentId,
        typologyId,
        deploymentParentId,
        deploymentParentName,
        blockStorageChilds.includes(typologyId) ? deploymentParentId : null
      );
    } else {
      this.navigationService.goToDetail(deploymentId, typologyId);
    }
  }
}
