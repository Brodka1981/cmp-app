import {ManagePageEnum} from '@/apps/cmp-provisioning/src/app/core/enums/provisioning-pages.enum';
import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {ProjectService} from '@/apps/cmp-provisioning/src/app/core/services/project-service/project.service';
import {ProvisioningNavigationService} from '@/apps/cmp-provisioning/src/app/core/services/provisioning-navigation/provisioning-navigation.service';
import {TableConfigurationService} from '@/apps/cmp-provisioning/src/app/core/services/table-configuration/table-configuration.service';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
  inject
} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {ColumnMode, SelectionType} from '@swimlane/ngx-datatable';
import {Subscription} from 'rxjs';
import {
  ActionsEnum,
  CustomModalComponent,
  FilterDataTable,
  PageModel,
  SharedLibModule,
  TableDynamicService,
  TableService,
  ToastLevelEnum,
  ToastService
} from 'shared-lib';
import {MoveResourcesComponent} from '../move-resources/move-resources.component';

const PROJECT_RESOURCE_ID = 'project_detail_resources';

@Component({
  selector: 'aru-project-resources-list',
  templateUrl: './project-resources-list.component.html',
  styleUrls: ['./project-resources-list.component.scss'],
  imports: [TranslocoModule, SharedLibModule, MoveResourcesComponent]
})
export class ProjectResourcesListComponent implements OnInit {
  private translocoService = inject(TranslocoService);
  private projectService = inject(ProjectService);
  private deploymentService = inject(DeploymentService);
  private router = inject(Router);
  private toastService = inject(ToastService);
  private tableService = inject(TableService);
  tableDynamicService = inject(TableDynamicService);
  private tableConfigurationService = inject(TableConfigurationService);
  private navigationService = inject(ProvisioningNavigationService);

  @ViewChild('moveResourceModal')
  private modalMoveResourceComponent!: CustomModalComponent;
  @Input() projectDetail: any;
  @Output() showimportResource = new EventEmitter<any>();
  @Output() existResources = new EventEmitter<any>();
  showResourceList = true;
  noRecordsMessage = 'SHARED.TABLE.NO_RECORDS';

  private moveData: any | null = null;

  rowsFormatted: any;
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
  getAllDeploymentsByProjectIdSubscribe: any;

  downloadExcelMultipleActions = false;

  configTemplateTable: any;
  templateTableSubjectSubscribe: any;

  readTransloco = 'PROVISIONING_FILE';

  actionsView = [];
  @Output() handleActionsView = new EventEmitter();

  statusDeploymentSubjectSubscribe!: Subscription;

  resourceListSubscribe!: Subscription;

  ngOnInit(): void {
    this.getFunctionTemplate();

    this.resourceListSubscribe =
      this.projectService.updateResourceList.subscribe(async (res) => {
        if (res) {
          await this.tableService.getDataFilterOptions(
            this.deploymentService,
            {
              projectId: this.projectDetail.id
            },
            true
          );
          this.getResources(
            {pageNumber: 0, size: this.sizeValueInit},
            this.filterData
          );
        }
      });
    /* Update status deployment - By SignalR */
    this.getStatusDeploymentSubjectSubscribe();
  }

  ngOnDestroy() {
    this.templateTableSubjectSubscribe.unsubscribe();
    this.deploymentService.setStatusDeploymentSubject({});
    this.statusDeploymentSubjectSubscribe.unsubscribe();
    this.tableService.setTemplateTableSubject(false);
    this.resourceListSubscribe.unsubscribe();
  }

  getFunctionTemplate() {
    this.initTable(PROJECT_RESOURCE_ID);
  }

  getStatusDeploymentSubjectSubscribe() {
    this.statusDeploymentSubjectSubscribe =
      this.deploymentService.StatusDeploymentSubject.subscribe(
        async (obj: any) => {
          if (obj.deploymentId) {
            //Check params after Test
            if (this.rows.find((o: any) => o.id === obj.deploymentId)) {
              await this.tableService.getDataFilterOptions(
                this.deploymentService,
                {
                  projectId: this.projectDetail.id
                },
                true
              );
              this.getResources(
                {pageNumber: this.page.pageNumber, size: this.sizeValueInit},
                this.filterData
              );
            }
          }
        }
      );
  }

  async initTable(templateId: string) {
    await this.tableService.getConfigTemplate(
      templateId,
      null,
      this.deploymentService,
      {
        projectId: this.projectDetail.id
      }
    );
    this.templateTableSubjectSubscribe =
      this.tableService.TemplateTableSubject.subscribe((data: any) => {
        if (data && data.reload && data.reload.filtersComponent) {
          this.configTemplateTable = data.reload.configTemplateTable;
          this.filtersComponent = data.reload.filtersComponent;
        } else if (data) {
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
          this.getResources(
            {pageNumber, size: this.sizeValueInit},
            this.filterData
          );
        }
      });
  }

  private getResources(pageInfo: any, filterData: any) {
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
      projectId: this.projectDetail.id
    });
    this.getAllDeploymentsByProjectIdSubscribe &&
      this.getAllDeploymentsByProjectIdSubscribe.unsubscribe();
    this.getAllDeploymentsByProjectIdSubscribe = this.tableDynamicService
      .dynamicAction(objApi.service, objApi.verb, endpoint, true, {}, filters, {
        observe: 'response'
      })
      .subscribe(async (res: any) => {
        const {rows, rowsFormatted, totalElements} =
          this.tableService.setTableRows(res, 'x-elements-deployment');
        this.rows = rows;
        this.rowsFormatted = rowsFormatted;
        this.page.totalElements = totalElements;

        this.projectService.saveDeploymentLength(this.page.totalElements);
        this.existResources.emit(true);
        this.showResourceList = true;
        if (
          filterData.filters.length === 0 &&
          filterData.search === '' &&
          res.body.length === 0
        ) {
          this.existResources.emit(false);
          this.showResourceList = false;
          this.projectService.saveDeploymentLength(0);
        }
      });
  }

  getDeploymentDetail(
    event: any,
    deploymentId: string,
    typologyId: string,
    categoryId: string
  ) {
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Detail,
          categoryId,
          typologyId,
          deploymentId
        )
      ],
      {
        queryParams: {
          projectId: this.projectDetail.id,
          nameProject: this.projectDetail.name
        }
      }
    );
  }

  handleColumnAction(obj: any) {
    if (obj.column.key === 'name') {
      this.getDeploymentDetail(
        null,
        obj.row.id,
        obj.row.typology.id,
        obj.row.typology.categoryId
      );
    }
  }

  handlePageSize(obj: any) {
    this.page.pageNumber = 0;
    this.getResources(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleSort(obj: any) {
    this.filterData.sorts = obj.sorts;
    this.page.pageNumber = 0;
    this.getResources(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handlePage(obj: any) {
    this.getResources(
      {pageNumber: obj.pageNumber, size: obj.size},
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
        this.getDeploymentDetail(
          null,
          row.id,
          row.typology.id,
          row.typology.categoryId
        );
        break;
      case ActionsEnum.Move:
        this.modalMoveResourceComponent.btnDismissDisabled = true;
        this.modalMoveResourceComponent.open({more, row});
        break;
      default:
        break;
    }
  }

  handleChangeMultipleAction(event: any) {
    this.rowsMultipleActionSelected =
      this.configTemplateTable.multipleActions.find(
        (obj: any) => obj.key === event
      );
    switch (event) {
      case ActionsEnum.Xls:
        this.downloadExcelMultipleActions = !this.downloadExcelMultipleActions;
        break;
      case ActionsEnum.Move:
        this.modalMoveResourceComponent.btnDismissDisabled = true;
        this.modalMoveResourceComponent.open({
          row: this.rowsCheckboxSelected
        });
        break;
    }
  }

  handleFilterSelected(filters: any) {
    this.filterData.filters = filters || [];
    this.page.pageNumber = 0;
    this.selected = [];
    this.getResources(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleFilterColumns(obj: any) {
    this.columns = obj.new.filter((item: any) => item.show.value);
    this.columnsTemp = obj.temp;
  }

  handleDownloadExcel({payload, timeZone}: any) {
    const action = this.configTemplateTable.multipleActions.find(
      (obj: any) => obj.key === ActionsEnum.Xls
    );
    let url = this.tableService.getDynamicUrl(action.endpoint, {
      ...action.parameters
    });
    const params = {
      exportRequest: encodeURIComponent(JSON.stringify(payload)),
      idProject: this.projectDetail.id,
      timeZone
    };
    this.tableDynamicService.downloadFile(action.service, url, params);
  }

  handleFilterSearch(obj: any) {
    this.filterData.search = obj;
    this.page.pageNumber = 0;
    this.getResources(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleRefreshFilterSearch(obj: any) {
    this.filterData.search = obj;
  }

  handleMoveResourceValue(data: any) {
    this.moveData = data ?? null;
    this.modalMoveResourceComponent.btnDismissDisabled = !(data && data.valid);
  }

  dismissCallbackMoveResource() {
    this.moveProjectResource();
  }

  closeCallbackMoveResource() {
    this.modalMoveResourceComponent.close();
  }

  private moveProjectResource() {
    const deploymentsId = [];
    deploymentsId.push(this.moveData.resourceId);
    const moveResource = {
      projectIdToMove: this.moveData.projectId,
      deploymentsId: Array.isArray(this.moveData.resourceId)
        ? this.moveData.resourceId.map((obj: any) => obj)
        : deploymentsId
    };
    const action = this.configTemplateTable.multipleActions.find(
      (obj: any) => obj.key === ActionsEnum.Move
    );
    let url = this.tableService.getDynamicUrl(action.endpoint, {
      ...action.parameters
    });
    const row =
      this.rowsActionSelected?.row?.name ??
      this.rowsCheckboxSelected.selected[0].name;
    this.projectService
      .moveDynamicProjectResource(url, moveResource)
      .subscribe({
        next: async (res) => {
          this.modalMoveResourceComponent.close();
          await this.tableService.getDataFilterOptions(
            this.deploymentService,
            {
              projectId: this.projectDetail.id
            },
            true
          );
          this.getResources(
            {pageNumber: 0, size: this.sizeValueInit},
            this.filterData
          );
          this.projectService.setUpdateDetail(this.projectDetail);
          this.toastService.showToast(
            this.translocoService.translate(
              moveResource.deploymentsId.length == 1
                ? 'PROVISIONING_FILE.PROJECT.ACTION_MESSAGES.EXPORT.SINGLE_RESOURCE'
                : 'PROVISIONING_FILE.PROJECT.ACTION_MESSAGES.EXPORT.MULTIPLE_RESOURCES',
              {name: row}
            ),
            ToastLevelEnum.Success
          );
        },
        error: (e) => {
          this.modalMoveResourceComponent.close();
          console.error(e);
        }
      });
  }

  checkRowMultipleAction(obj: any) {
    const temp = JSON.parse(this.tempDataMultipleAction);
    this.dataMultipleAction = this.tableService.checkMultipleAction(
      obj,
      temp,
      this.readTransloco
    );
  }

  showModalImportResources() {
    this.showimportResource.emit(true);
  }

  handleResetFilter() {
    this.resetFilter = !this.resetFilter;
    this.filterData.search = '';
    this.handleFilterSelected([]);
  }

  filterMultipleOptions(multipleActions: any) {
    return multipleActions?.filter((o: any) => o.key !== ActionsEnum.Xls);
  }
}
