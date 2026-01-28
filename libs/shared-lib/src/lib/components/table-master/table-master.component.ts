import {NgClass} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
  inject
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {ColumnMode, SelectionType} from '@swimlane/ngx-datatable';
import {BehaviorSubject, Subscription} from 'rxjs';
import {InView} from '../../core/directive/in-view.directive';
import {
  ActionsEnum,
  FilterDataTable
} from '../../core/models/filtersTable.model';
import {PageModel} from '../../core/models/page.model';
import {ButtonComponent} from '../button/button.component';
import {SymbolComponent} from '../symbol/symbol.component';
import {FiltersTableComponent} from './filters-table/filters-table.component';
import {TableDynamicService} from './table/table-dynamic.service';
import {TableComponent} from './table/table.component';
import {TableService} from './table/table.service';
import {SkeletonComponent} from '../cmp/skeleton/skeleton.component';
import {SkeletonGroupComponent} from '../cmp/skeleton-group/skeleton-group.component';

@Component({
  selector: 'aru-table-master',
  templateUrl: './table-master.component.html',
  styleUrls: ['./table-master.component.scss'],
  imports: [
    TranslocoModule,
    InView,
    FiltersTableComponent,
    TableComponent,
    SymbolComponent,
    NgClass,
    ButtonComponent,
    SkeletonComponent,
    SkeletonGroupComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TableMasterComponent implements OnInit, OnDestroy {
  private tableService = inject(TableService);
  tableDynamicService = inject(TableDynamicService);

  //DOC: https://confluence.aruba.it/pages/viewpage.action?pageId=418472153

  @Input() tableData: any;
  @Input() template: any;
  @Input() opaData: any;
  @Input() parameters: any;
  @Input() serviceController: any;
  @Input() readTransloco = 'PROVISIONING_FILE';
  @Output() handleTableActions = new EventEmitter();
  @Output() handleTableMultipleActions = new EventEmitter();
  @Output() handleEmptyTableActions = new EventEmitter();
  @Output() handleTableColumnActions = new EventEmitter();
  @Output() handleSetTemplateTable = new EventEmitter();
  @Output() handleFilterButton = new EventEmitter();
  @Output() handleRows = new EventEmitter();
  @ViewChild('baseTable') table: TableComponent;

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
  getDataSubscribe: any;
  downloadExcelMultipleActions = false;
  emptyCondition: any;

  configTemplateTable: any;
  templateTableSubjectSubscribe: any;

  statusDeploymentSubjectSubscribe!: Subscription;

  firstLoading: boolean = true;
  loader: boolean = false;
  loaderFilter: boolean = false;

  ngOnInit() {
    this.firstLoading = true;
    this.initTable(this.tableData.tableTemplateId);
    /* Update status deployment - By SignalR */
    this.getStatusDeploymentSubjectSubscribe();
  }

  ngOnDestroy() {
    this.templateTableSubjectSubscribe.unsubscribe();
    this.statusDeploymentSubjectSubscribe?.unsubscribe();
    this.tableService.setTemplateTableSubject(false);
  }

  getStatusDeploymentSubjectSubscribe() {
    this.statusDeploymentSubjectSubscribe =
      this.serviceController?.StatusDeploymentSubject?.subscribe(
        async (obj: any) => {
          if (obj.deploymentId) {
            if (
              this.rows.findIndex(
                (e: any) =>
                  e?.id === obj.deploymentId ||
                  e?.deploymentId === obj.deploymentId
              ) !== -1
            )
              this.initTable(this.tableData.tableTemplateId);
          }
        }
      );
  }

  async initTable(templateId: string) {
    await this.tableService.getConfigTemplate(
      templateId,
      this.tableService.getTemplate(
        templateId,
        this.tableData?.verb,
        this.tableData?.service,
        this.tableData?.endpoint
      ),
      this.serviceController,
      this.parameters,
      this.template
    );
    this.templateTableSubjectSubscribe =
      this.tableService.TemplateTableObjSubject.subscribe((obj: any) => {
        const data = obj && obj[templateId];
        if (data && data.update) {
          this.updateTable();
        } else if (data && data.reload && data.reload.filtersComponent) {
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
          if (this.configTemplateTable?.emptyTemplate?.condition) {
            this.emptyCondition = this.chechEmptyCondition(
              this.parameters,
              this.configTemplateTable?.emptyTemplate?.condition
            );
          }
          this.tempDataMultipleAction = JSON.stringify(
            this.configTemplateTable.multipleActions
          );
          //
          this.handleSetTemplateTable.emit(this.configTemplateTable);
          // Call service: get rows table!
          this.initDataTable(
            {pageNumber, size: this.sizeValueInit},
            this.filterData
          );
        }
      });
  }

  async initDataTable(pageInfo: any, filterData: any) {
    this.page.pageNumber = pageInfo.pageNumber;
    this.page.size = pageInfo.size;
    this.rowsCheckboxSelected = {};
    this.selected = [];
    if (this.tableData.data) {
      this.rows = this.tableData.data;
      this.rowsFormatted = [...this.tableData.data];
      this.page.totalElements = this.tableData.data.length || 0;
    } else {
      if (this.configTemplateTable.filters?.loadContext) {
        if (this.firstLoading) this.loaderFilter = true;
        this.loader = true;
      }

      const filters = this.tableService.setQueryFilters(
        this.page.pageNumber,
        this.page.size,
        filterData
      );
      const objApi = this.configTemplateTable.api;
      const endpoint = this.tableService.getDynamicUrl(
        objApi.endpoint,
        this.parameters
      );
      this.getDataSubscribe && this.getDataSubscribe.unsubscribe();
      this.getDataSubscribe = this.tableDynamicService
        .dynamicAction(
          objApi.service,
          objApi.verb,
          endpoint,
          !this.configTemplateTable.filters?.loadContext,
          {},
          filters,
          {
            observe: 'response'
          }
        )
        .subscribe(
          async (data: any) => {
            if (this.configTemplateTable.filters?.loadContext) {
              this.firstLoading = false;
              this.loaderFilter = false;
              this.loader = false;
            }

            const {rows, rowsFormatted, totalElements} =
              this.tableService.setTableRows(data, 'x-elements-deployment');
            this.rows = rows;
            this.handleRows.emit(rows);
            this.rowsFormatted = rowsFormatted;
            this.page.totalElements = totalElements;
            this.tableService.dataReceivedSbj.next({
              rows: this.rows,
              filterData: this.filterData,
              page: this.page
            });
          },
          (error) => {
            if (this.configTemplateTable.filters?.loadContext) {
              this.firstLoading = false;
              this.loaderFilter = false;
              this.loader = false;
            }
          }
        );
    }
  }

  async updateTable() {
    await this.tableService.getDataFilterOptions(
      this.serviceController,
      this.parameters,
      true,
      this.configTemplateTable
    );
    this.initDataTable(
      {pageNumber: 0, size: this.sizeValueInit},
      this.filterData
    );
  }

  handlePage(obj: any) {
    if (this.filterData.externalPaging)
      this.initDataTable(
        {pageNumber: obj.pageNumber, size: obj.size},
        this.filterData
      );
  }

  handlePageSize(obj: any) {
    this.page.pageNumber = 0;
    this.initDataTable(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleSort(obj: any) {
    this.filterData.sorts = obj.sorts;
    this.page.pageNumber = 0;
    if (this.filterData.externalSorting)
      this.initDataTable(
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

  checkRowMultipleAction(obj: any) {
    const temp = JSON.parse(this.tempDataMultipleAction);
    this.dataMultipleAction = this.tableService.checkMultipleAction(
      obj,
      temp,
      this.readTransloco
    );
  }

  handleResetFilter() {
    this.resetFilter = !this.resetFilter;
    this.filterData.search = '';
    this.handleFilterSelected([]);
  }

  handleTableBaseMoreActions(data: any) {
    this.handleTableActions.emit(data);
  }

  handleColumnAction(obj: any) {
    this.rowsActionSelected = {
      more: obj.column,
      row: obj.row
    };
    this.handleTableColumnActions.emit(this.rowsActionSelected);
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
      default:
        this.handleTableMultipleActions.emit({
          more: this.rowsMultipleActionSelected,
          rows: this.rowsCheckboxSelected
        });
        break;
    }
  }

  filterMultipleOptions(multipleActions: any) {
    return multipleActions?.filter((o: any) => o.key !== ActionsEnum.Xls);
  }

  handleFilterSelected(filters: any) {
    this.filterData.filters = filters || [];
    this.page.pageNumber = 0;
    this.selected = [];
    this.initDataTable(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleFilterColumns(obj: any) {
    this.columns = obj.new;
    this.columnsTemp = obj.temp;
    setTimeout(() => {
      this.table.onResize(null, 0);
    }, 0);
  }

  handleFilterSearch(obj: any) {
    this.filterData.search = obj;
    this.page.pageNumber = 0;
    this.selected = [];
    this.initDataTable(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleFilterBtn(obj: any) {
    if (obj.key === 'refresh') {
      this.updateTable();
      return;
    }
    this.handleFilterButton.next(obj);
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
      ...this.parameters
    });

    const params = {
      exportRequest: encodeURIComponent(JSON.stringify(payload)),
      timeZone
    };
    this.tableDynamicService.downloadFile(action.service, url, params);
  }

  getOpaEmptyCustomTemplate(btn: any, props: string) {
    if (btn.opaKey) {
      const opa = this.opaData.find((res: any) => res.key === btn.opaKey);
      return opa ? opa[props] : false;
    } else {
      switch (props) {
        case 'key':
          return true;
        case 'disabled':
          return false;
        default:
          return true;
      }
    }
  }

  getActionsBtnEmptyCustomTemplate(btn: any) {
    switch (btn.id) {
      case 'externallink':
        window.open(btn.externalLink, '_blank');
        break;
      case 'create':
        btn.type = btn.id;
        this.handleEmptyTableActions.emit(btn);
        break;
      default:
        break;
    }
  }

  chechEmptyCondition(parameters: any, obj: any) {
    let value = this.tableService.getObjKey(parameters, obj);
    return value === obj.equalValue;
  }
}
