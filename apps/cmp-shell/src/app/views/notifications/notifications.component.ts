import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {
  modalExcelColumnOptions,
  modalExcelOptions
} from '@/apps/cmp-shell/src/app/views/notifications/model/config-table.model';
import {Component, OnDestroy, OnInit, inject} from '@angular/core';
import {Router} from '@angular/router';
import {ColumnMode, SelectionType} from '@swimlane/ngx-datatable';
import {
  ActionsEnum,
  FilterDataTable,
  GoogleTagManagerService,
  GtmView,
  KnowledgeBaseService,
  NotificationPatchEnum,
  NotificationService,
  PageModel,
  TableDynamicService,
  TableService
} from 'shared-lib';

@Component({
  selector: 'aru-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss'],
  standalone: false
})
export class NotificationsComponent implements OnInit, OnDestroy {
  private tableService = inject(TableService);
  tableDynamicService = inject(TableDynamicService);
  private notificationService = inject(NotificationService);
  private deploymentService = inject(DeploymentService);
  private router = inject(Router);
  private kbService = inject(KnowledgeBaseService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  rowsFormatted: any;
  rows: Array<any> = [];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  page = new PageModel();
  columns: any[] = [];
  columnsTemp: any[] = [];
  resetFilter = false;
  selected: any[] = [];
  rowsCheckboxSelected: any;
  filterData = new FilterDataTable();
  filtersComponent: any;
  excelDownloadOptions = modalExcelOptions;
  excelDownloadColumnsOptions = modalExcelColumnOptions;
  dataMultipleAction: any;
  tempDataMultipleAction: any;
  rowsActionSelected: any;
  rowsMultipleActionSelected: any;
  getNotificationsSubscribe: any;

  downloadExcelMultipleActions = false;

  configTemplateTable: any;
  templateTableSubjectSubscribe: any;
  updateNotificationSubject: any;
  updateNotificationPatchSubject: any;

  readTransloco = 'SHELL_FILE';

  infoBtns: any[] = [];

  constructor() {
    this.googleTagManagerService.pageView(GtmView.Notifications);
  }

  ngOnInit() {
    this.infoBtns.push({
      id: 'more-info-notifications',
      label: 'SHELL_FILE.NOTIFICATIONS.MORE_INFO',
      kind: 'ghost',
      href: this.kbService.getKBLinkByID('KB_notification')
    });
    this.initTable();
    this.updateNotificationSubject =
      this.notificationService.UpdateNotificationSubject.subscribe(
        (res: number) => {
          if (res) this.initTable();
        }
      );
    this.updateNotificationPatchSubject =
      this.notificationService.UpdateNotificationPatchSubject.subscribe(
        (res: string) => {
          if (res && res === NotificationPatchEnum.NotificationHeader) {
            this.initTable();
          }
        }
      );
  }

  ngOnDestroy() {
    this.templateTableSubjectSubscribe.unsubscribe();
    this.updateNotificationSubject.unsubscribe();
    this.updateNotificationPatchSubject.unsubscribe();
    this.tableService.setTemplateTableSubject(false);
  }

  async initTable(templateId?: string) {
    templateId = templateId || 'notifications';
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
          const pageNumber = data.pageNumber;
          const size = data.size;
          this.dataMultipleAction = this.configTemplateTable.multipleActions;
          this.tempDataMultipleAction = JSON.stringify(
            this.configTemplateTable.multipleActions
          );
          // Call service: get rows table!
          this.getNotifications({pageNumber, size}, this.filterData);
        }
      });
  }

  getNotifications(pageInfo: any, filterData: any) {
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
    const endpoint = objApi.endpoint || 'request';
    this.getNotificationsSubscribe &&
      this.getNotificationsSubscribe.unsubscribe();
    this.getNotificationsSubscribe = this.tableDynamicService
      .dynamicAction(objApi.service, objApi.verb, endpoint, true, {}, filters, {
        observe: 'response'
      })
      .subscribe(async (data: any) => {
        const {rows, rowsFormatted, totalElements} =
          this.tableService.setTableRows(data, 'x-elements-deployment');
        this.rows = rows;
        this.rowsFormatted = rowsFormatted;
        this.page.totalElements = totalElements;
      });
  }

  handleColumnAction(obj: any) {
    if (obj.column.key === 'navigate') {
      const url = obj.row.url;
      const path = this.notificationService.getNavigatePath(url);
      this.router.navigate([path]);
    }
  }

  handleCellAction(obj: any) {
    if (obj.column.type === 'notification' && !obj.row?.readStatus) {
      this.notificationService
        .patchNotificationStatusById(obj.row.id, true)
        .subscribe(async (res: any) => {
          await this.tableService.getDataFilterOptions(
            this.notificationService,
            {},
            true
          );
          this.getNotifications(
            {pageNumber: this.page.pageNumber, size: this.page.size},
            this.filterData
          );
          this.notificationService.setUpdateNotificationPatch(
            NotificationPatchEnum.NotificationCenter
          );
        });
    }
  }

  handlePageSize(obj: any) {
    this.page.pageNumber = 0;
    this.getNotifications(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleSort(obj: any) {
    this.filterData.sorts = obj.sorts;
    this.page.pageNumber = 0;
    this.getNotifications(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handlePage(obj: any) {
    this.getNotifications(
      {pageNumber: obj.pageNumber, size: obj.size},
      this.filterData
    );
  }

  handleRowsCheckboxSelected(selected: any) {
    //N.B select custom
    this.rowsCheckboxSelected = {selected};
    this.selected = [...selected];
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

  checkRowMultipleAction(obj: any) {
    const temp = JSON.parse(this.tempDataMultipleAction);
    this.dataMultipleAction = this.tableService.checkMultipleAction(
      obj,
      temp,
      this.readTransloco
    );
  }

  handleActionMore({more, row}: any) {}

  handleChangeMultipleAction(event: any) {
    this.rowsMultipleActionSelected =
      this.configTemplateTable.multipleActions.find(
        (obj: any) => obj.key === event
      );
    switch (event) {
      case ActionsEnum.Xls:
        this.downloadExcelMultipleActions = !this.downloadExcelMultipleActions;
        break;
      default:
        break;
    }
  }

  handleFilterSelected(filters: any) {
    this.filterData.filters = filters || [];
    this.page.pageNumber = 0;
    this.selected = [];
    this.getNotifications(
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
    this.getNotifications(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleFilterButtons(btn: any) {
    switch (btn.key) {
      case ActionsEnum.ReadAll:
        this.setReadAll(this.rowsCheckboxSelected);
        break;
    }
  }

  setReadAll(rowsCheckboxSelected: any) {
    let data: any;
    let url = '';
    let ids: any[] = [];
    if (rowsCheckboxSelected?.selected?.length >= 1) {
      rowsCheckboxSelected.selected.forEach((res: any) => {
        ids.push(res.id);
      });
    } else {
      this.rows.forEach((res: any) => {
        ids.push(res.id);
      });
    }

    data = encodeURIComponent(JSON.stringify(ids));
    this.notificationService.setReadAll(data).subscribe((res: any) => {
      this.initTable();
      this.notificationService.setUpdateNotificationPatch(
        NotificationPatchEnum.NotificationCenter
      );
    });
  }

  handleRefreshFilterSearch(obj: any) {
    this.filterData.search = obj;
  }

  handleResetFilter() {
    this.resetFilter = !this.resetFilter;
    this.filterData.search = '';
    this.handleFilterSelected([]);
  }

  handleDownloadExcel({payload, timeZone}: any) {
    const action = this.configTemplateTable.multipleActions.find(
      (obj: any) => obj.key === ActionsEnum.Xls
    );
    let url = this.tableService.getDynamicUrl(action.endpoint, {
      ...action.parameters
    });
    /* this.projectService.downloadDynamicExcelProjects(
      url,
      JSON.stringify(payload),
      timeZone
    );*/
  }

  filterMultipleOptions(multipleActions: any) {
    return multipleActions?.filter((o: any) => o.key !== ActionsEnum.Xls);
  }
}
