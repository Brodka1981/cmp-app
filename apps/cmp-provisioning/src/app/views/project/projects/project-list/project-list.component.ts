import {
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
  inject
} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {ColumnMode, SelectionType} from '@swimlane/ngx-datatable';
import {
  ActionsEnum,
  CustomModalComponent,
  FilterDataTable,
  KnowledgeBaseService,
  ModalButtonGenerator,
  ModalService,
  OpaPolicyService,
  PageModel,
  TableDynamicService,
  TableService,
  ToastService
} from 'shared-lib';
import {ToastLevelEnum} from '../../../../core/enums/toast.enum';

import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {ProvisioningNavigationService} from '@/apps/cmp-provisioning/src/app/core/services/provisioning-navigation/provisioning-navigation.service';
import {SharedLibModule} from 'shared-lib';
import {DynamicModalComponent} from '../../../../components/template-wizard/dynamic-modal/dynamic-modal.component';
import {TemplateWizardModule} from '../../../../components/template-wizard/template-wizard.module';
import {ProjectPageEnum} from '../../../../core/enums/provisioning-pages.enum';

const PROJECT_ID = 'project';
const PROJECT_NAME = 'projects';

@Component({
  selector: 'aru-project-list',
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.scss'],
  imports: [TranslocoModule, TemplateWizardModule, SharedLibModule]
})
export class ProjectListComponent implements OnInit, OnDestroy {
  private translocoService = inject(TranslocoService);
  private deploymentService = inject(DeploymentService);
  private tableDynamicService = inject(TableDynamicService);
  private toastService = inject(ToastService);
  private modalService = inject(ModalService);
  private router = inject(Router);
  private tableService = inject(TableService);
  private navigationService = inject(ProvisioningNavigationService);
  private opaPolicyService = inject(OpaPolicyService);
  private kbService = inject(KnowledgeBaseService);

  @ViewChild('deleteModal')
  private modalComponentDelete!: DynamicModalComponent;
  @ViewChild('notDeleteModal')
  private modalComponentNotDelete!: CustomModalComponent;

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
  getProjectsSubscribe: any;

  downloadExcelMultipleActions = false;

  configTemplateTable: any;
  templateTableSubjectSubscribe: any;

  readTransloco = 'PROVISIONING_FILE';

  opaActions = [];
  maxCreateCount = 0;
  @Output() handleActionsView = new EventEmitter();

  moreInfoLink = '';

  loader: boolean = true;

  constructor() {
    this.moreInfoLink = this.kbService.getKBLinkByID('KB_prj');
  }

  ngOnInit() {
    this.getProjectActions();
    this.getFunctionTemplate();
  }

  ngOnDestroy() {
    this.templateTableSubjectSubscribe.unsubscribe();
    this.tableService.setTemplateTableSubject(false);
  }

  getProjectActions() {
    this.deploymentService
      .getDeploymentActions(PROJECT_NAME)
      .subscribe((res: any) => {
        this.opaActions = res.actions || [];
        this.maxCreateCount = 10;
        this.opaPolicyService.setPolicy(this.opaActions);
        this.handleActionsView.emit(this.opaActions);
      });
  }

  getFunctionTemplate() {
    this.initTable(PROJECT_ID);
  }

  async initTable(templateId: string) {
    await this.tableService.getConfigTemplate(
      templateId,
      null,
      this.deploymentService,
      {}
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
          this.getProjects(
            {pageNumber, size: this.sizeValueInit},
            this.filterData
          );
        }
      });
  }

  getProjects(pageInfo: any, filterData: any) {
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
    const endpoint = this.tableService.getDynamicUrl(objApi.endpoint, {});
    this.getProjectsSubscribe && this.getProjectsSubscribe.unsubscribe();
    this.getProjectsSubscribe = this.tableDynamicService
      .dynamicAction(objApi.service, objApi.verb, endpoint, true, {}, filters, {
        observe: 'response'
      })
      .subscribe(
        async (data: any) => {
          this.loader = false;
          const {rows, rowsFormatted, totalElements} =
            this.tableService.setTableRows(data, 'x-elements-deployment');
          this.rows = rows;
          this.rowsFormatted = rowsFormatted;
          this.page.totalElements = totalElements;
          const defaultProjct = this.rows.find(
            (obj: any) => obj.defaultProject
          );
          if (defaultProjct && defaultProjct.name)
            localStorage.setItem('defaultProject', defaultProjct.name);
        },
        (error) => {
          this.loader = false;
        }
      );
  }

  getProjectDetail() {
    this.router.navigate([
      this.navigationService.getProjectPagePath(
        ProjectPageEnum.Detail,
        this.rowsActionSelected.row.id
      )
    ]);
  }

  handleColumnAction(obj: any) {
    if (obj.column.key === 'name') {
      this.rowsActionSelected = {
        more: obj.column,
        row: obj.row
      };
      this.getProjectDetail();
    }
  }

  handlePage(obj: any) {
    this.getProjects(
      {pageNumber: obj.pageNumber, size: obj.size},
      this.filterData
    );
  }

  handlePageSize(obj: any) {
    this.page.pageNumber = 0;
    this.getProjects(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleSort(obj: any) {
    this.filterData.sorts = obj.sorts;
    this.page.pageNumber = 0;
    this.getProjects(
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
    if (more.key === ActionsEnum.Detail) {
      this.getProjectDetail();
    } else if (more.key === ActionsEnum.Delete) {
      this.openModalDelete(row);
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
      case ActionsEnum.Delete:
        this.openModalMultipleDelete();
        break;
    }
  }

  handleFilterSelected(filters: any) {
    this.filterData.filters = filters || [];
    this.page.pageNumber = 0;
    this.selected = [];
    this.getProjects(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleFilterColumns(obj: any) {
    this.columns = obj.new.filter((item: any) => item.show.value);
    this.columnsTemp = obj.temp;
  }

  handleFilterSearch(obj: any) {
    this.filterData.search = obj;
    this.page.pageNumber = 0;
    this.selected = [];
    this.getProjects(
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
      ...action.parameters
    });

    const params = {
      exportRequest: encodeURIComponent(JSON.stringify(payload)),
      timeZone
    };
    this.tableDynamicService.downloadFile(action.service, url, params);
  }

  checkRowMultipleAction(obj: any) {
    const temp = JSON.parse(this.tempDataMultipleAction);
    this.dataMultipleAction = this.tableService.checkMultipleAction(
      obj,
      temp,
      this.readTransloco
    );
  }

  openModalDelete(row: any) {
    let action = ActionsEnum.Delete;
    const check = row.actions?.find((obj: any) => obj.key == action);
    if (check.executable === false) {
      return this.openModalComponentAlertDelete(check?.reasons[0]?.label);
    } else {
      this.modalComponentDelete.fieldset = {
        ...this.configTemplateTable?.modal?.deleteAction
      };
      this.modalComponentDelete.btnDismissCallBack =
        this.deleteProject.bind(this);
      this.modalComponentDelete.open({rowSelected: row});
    }
  }

  openModalMultipleDelete() {
    this.modalComponentDelete.fieldset = {
      ...this.configTemplateTable?.modal?.deleteMultipleAction
    };
    this.modalComponentDelete.btnDismissCallBack =
      this.deleteRowsSelected.bind(this);
    this.modalComponentDelete.open({
      rowSelected: this.rowsCheckboxSelected.selected
    });
  }

  openModalComponentAlertDelete(paragraph: string) {
    this.modalService.openInfo({
      header: 'PROVISIONING_FILE.PROJECT.DETAIL.MODALS.ALERT.TITLE',
      text: `${paragraph}`,
      size: 'md',
      buttons: new ModalButtonGenerator().createPrimaryButton(
        'PROVISIONING_FILE.SHARED.MODAL.BTN_LABEL.CLOSE',
        'cancel',
        () => {}
      )
    });
  }

  openModalNotDelete() {
    // return this.modalComponentNotDelete.open();
  }

  deleteRowsSelected() {
    this.deleteProject(true);
  }

  private deleteProject(multi: boolean = false) {
    let ids: any[] = [];
    let service: string = '';
    let verb: string = '';
    let endpoint: string = '';
    let url: string = '';
    let callbackToast: any;
    let nested: boolean = false;

    if (multi) {
      verb = this.rowsMultipleActionSelected.verb;
      service = this.rowsMultipleActionSelected.service;
      endpoint = this.rowsMultipleActionSelected.endpoint;
      url = this.tableService.getDynamicUrl(endpoint, {});
      ids =
        this.rowsCheckboxSelected &&
        this.rowsCheckboxSelected.selected.map((obj: any) => obj.id);

      callbackToast = {
        label:
          'PROVISIONING_FILE.PROJECT.ACTION_MESSAGES.MULTIPLE_DELETE.SUCCESS',
        params: {
          name: ''
        }
      };
    } else {
      verb = this.rowsActionSelected.more.verb;
      service = this.rowsActionSelected.more.service;
      endpoint = this.rowsActionSelected.more.endpoint;
      url = this.tableService.getDynamicUrl(endpoint, {
        ...this.rowsActionSelected.row
      });
      ids.push(this.rowsActionSelected.row.id);
      callbackToast = {
        label: 'PROVISIONING_FILE.PROJECT.ACTION_MESSAGES.DELETE.SUCCESS',
        params: {
          name: this.rowsActionSelected.row.name
        }
      };
    }
    this.tableDynamicService
      .dynamicAction(service, verb, url, true, {}, {ids}, {})
      .subscribe(async (data: any) => {
        this.toastService.showToast(
          this.translocoService.translate(
            callbackToast.label,
            callbackToast.params
          ),
          ToastLevelEnum.Success
        );
        this.getProjectActions();
        await this.tableService.getDataFilterOptions(
          this.deploymentService,
          {},
          true
        );
        this.getProjects(
          {pageNumber: 0, size: this.sizeValueInit},
          this.filterData
        );
      });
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
