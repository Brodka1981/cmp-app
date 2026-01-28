import {NgClass} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectorRef,
  Component,
  Input,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {SelectionType} from '@swimlane/ngx-datatable';
import {
  BehaviorSubject,
  Observable,
  Subscription,
  catchError,
  forkJoin,
  throwError
} from 'rxjs';
import {
  CustomModalComponent,
  CustomModalComponent as CustomModalComponent_1,
  FiltersTableComponent,
  ListItem,
  PageModel,
  TableMasterComponent,
  TableMasterComponent as TableMasterComponent_1,
  TableService,
  ToastLevelEnum,
  ToastService,
  modalExcelColumnOptions,
  modalExcelOptions
} from 'shared-lib';
import {AlertService} from '../../../core/services/alerts.service';
import {AlertResponse} from '../../../models/alert.model';
import {Datasource, ResourceName} from '../../../models/observability.enum';
import {MetricConfig} from '../../observability/resource-container/manage-resources/model/model';

@Component({
  selector: 'aru-observability-created-alerts-list',
  templateUrl: './created-alerts-list.component.html',
  styleUrls: ['./created-alerts-list.component.scss'],
  imports: [
    TranslocoModule,
    TableMasterComponent_1,
    NgClass,
    CustomModalComponent_1
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CreatedAlertsListComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private readonly tableService = inject(TableService);
  private readonly router = inject(Router);
  private alertsService = inject(AlertService);
  private translocoService = inject(TranslocoService);
  private cd = inject(ChangeDetectorRef);
  private toastService = inject(ToastService);

  @ViewChild('tableAlertCreated') tableAlertCreated: TableMasterComponent;
  @Input() tmpResourceTypology: string;
  dataSource: any;
  routeSubscription!: Subscription;
  fileName: string = '';

  parameters: any = [];
  opaData: any = [];
  templateTable: any;
  tableData: any = {};
  readTransloco = 'OBSERVABILITY_FILE';

  page = new PageModel();
  pageLimitOptions = [
    {value: 8, name: 8},
    {value: 15, name: 15},
    {value: 25, name: 25},
    {value: 50, name: 50}
  ];
  sizeValueInit = 8;

  @ViewChild('CreatedAlertstFilterTable')
  private CreatedAlertstFilterTable!: FiltersTableComponent;

  configTable: any;
  rows: any = [];
  rowsFormatted: any;
  columns: any = [];
  columnsTemp: any = [];
  SelectionType = SelectionType;
  resetFilter = false;
  selected: any[] = [];
  filterData = {
    sorts: [],
    filters: [{}],
    search: '',
    externalPaging: false,
    externalSorting: false
  };
  filterDataForFilter = {
    sorts: [],
    filters: [{Filter: 'filter', Values: ''}],
    search: '',
    externalPaging: false,
    externalSorting: false
  };
  filtersComponent: any;
  excelDownloadOptions = modalExcelOptions;
  excelDownloadColumnsOptions = modalExcelColumnOptions;

  rowsCheckboxSelected: any;
  dataMultipleAction: any;
  tempDataMultipleAction: any;
  rowsActionSelected: any;
  rowsMultipleActionSelected: any;

  configTemplateTable: any;
  languageSubscription!: Subscription;
  currentLang: any;

  showFilter: boolean = true;
  responseEvents: AlertResponse[];
  @ViewChild('deleteConfirmModal')
  private deleteConfirmModal!: CustomModalComponent;
  label: any;
  metricConfig: MetricConfig;
  serviceCategoryConfig: ListItem[];
  selectedRowToDelete: any[] = [];
  parametersTab: any;

  statusDeploymentSubject!: BehaviorSubject<object>;

  ngOnInit() {
    if (this.tmpResourceTypology) {
      this.parametersTab = {
        serviceTypology: this.mapResourceTypology(this.tmpResourceTypology)
      };
      this.tableData = {
        tableTemplateId: 'alert-table-tab',
        verb: 'get',
        service: 'deployment',
        endpoint: '/web/templates/filters?id=alert-table-tab&api-version=1.0'
      };
    } else {
      this.tableData = {
        tableTemplateId: 'alert-table',
        verb: 'get',
        service: 'deployment',
        endpoint: '/web/templates/filters?id=alert-table&api-version=1.0'
      };
    }
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;
      this.fileName = this.dataSource.dataSource.toUpperCase();
    });

    //    this.tableInit();
    // Deep copy - not the fastest but do not require an external library
    // this.configTable = JSON.parse(JSON.stringify(config));
    // if (this.tmpResourceTypology) {
    //   this.columns = this.configTable.tabColumns; // Set columns
    //   this.columnsTemp = this.configTable.tabColumnsTemp; // Set temp columns
    //   this.filtersComponent = this.configTable.tabFiltersComponent;
    // } else {
    //   this.columns = this.configTable.columns; // Set columns
    //   this.columnsTemp = this.configTable.columnsTemp; // Set temp columns
    //   this.filtersComponent = this.configTable.filtersComponent;
    // }
    // this.getAlerts({pageNumber: 0, size: 8}, this.filterData);
    // this.getAlertsFilters();
    // this.rowsCheckboxSelected = {};

    // const pageNumber = this.configTable.pageNumber;
    // this.sizeValueInit = this.configTable.size;

    // // Config table
    // this.page.pageNumber = this.configTable.pageNumber; // Initial number of page
    // this.page.size = this.configTable.size; // Initial page size
    // this.configTemplateTable = this.configTable.configTemplateTable; // Initial config

    // // Config filters
    // this.filterData = this.configTable.filterData;
    // this.dataMultipleAction = this.configTemplateTable.multipleActions;
    // this.tempDataMultipleAction = JSON.stringify(
    //   this.configTemplateTable.multipleActions
    // );
  }

  handleTableActions(event: any) {
    if (
      event.more.key === 'detail' &&
      event.row.actions.find((item: any) => item.key == 'detail')
    ) {
      this.getAlertDetail(event);
    } else if (
      (event.more.key === 'disable' &&
        event.row.actions.find((item: any) => item.key == 'disable')) ||
      (event.more.key === 'enable' &&
        event.row.actions.find((item: any) => item.key == 'enable'))
    ) {
      this.activeDisableValue(event.row);
    } else if (
      event.more.key === 'delete' &&
      event.row.actions.find((item: any) => item.key == 'delete')
    ) {
      this.selectedRowToDelete = [event.row];
      this.openDeleteModal();
    }
  }
  handleTableColumnActions(event: any) {
    if (
      event.more.key === 'request.name' &&
      event.row.actions.find((item: any) => item.key == 'detail')
    ) {
      this.getAlertDetail(event);
    }
  }

  handleTableMultipleActions(event: any) {
    if (event.more.key === 'delete') {
      this.selectedRowToDelete = event.rows.selected;
      this.openDeleteModal();
    } else if (event.more.key === 'enable' || event.more.key === 'disable') {
      this.activeDisableValue(event.rows.selected);
    }
  }

  // tableInit() {
  //   this.page = {...this.page, pageNumber: 0, size: 8};
  //   this.configTemplateTable = {
  //     columns: this.columns,
  //     columnsTemp: this.columnsTemp,
  //     multipleActions: this.dataMultipleAction
  //   };
  //   this.filterData = {
  //     sorts: [],
  //     filters: [],
  //     search: '',
  //     externalPaging: true,
  //     externalSorting: true
  //   };
  // }

  mapResourceTypology(typology: string) {
    let tmpType = '';
    switch (typology) {
      case 'Cluster Kubernetes':
        tmpType = 'observability';
        break;
      case 'Virtual Private Cloud (VMware)':
        tmpType = 'vpc';
        break;
      case 'Cloud PRO VMware':
        tmpType = 'cloud';
        break;
      case 'Cloud Server':
        tmpType = 'computing';
        break;
      case ResourceName.vpnTunnel:
        tmpType = Datasource.vpnTunnels;
        break;
    }
    return tmpType;
  }

  // getAlerts(pageInfo: any, filterData: any) {
  //   this.page.pageNumber = pageInfo.pageNumber;
  //   this.page.size = pageInfo.size;
  //   this.rowsCheckboxSelected = {};
  //   this.selected = [];

  //   if (this.tmpResourceTypology) {
  //     this.filterData.filters.push({
  //       Filter: 'serviceTypology',
  //       Values: this.mapResourceTypology(this.tmpResourceTypology)
  //     });
  //   }

  //   let filters = this.alertsService.setQueryFilters(
  //     this.page.pageNumber * this.page.size,
  //     this.page.size,
  //     filterData
  //   );

  //   /* filters = filters.replaceAll('Filter', 'field');
  //   filters = filters.replaceAll('Values', 'value'); */

  //   this.alertsService
  //     .getAlerts(filters, this.alertsService.projectId)
  //     .subscribe((alerts) => {
  //       this.responseEvents = alerts?.body?.values
  //         ? structuredClone(alerts?.body?.values)
  //         : null;
  //       this.alertsService.createdResponse = alerts.body
  //         ? structuredClone(alerts?.body.values)
  //         : null;
  //       let resp: any = alerts.body;
  //       resp = {...alerts};
  //       resp.body = resp.body.values ? [...resp.body.values] : [];
  //       if (resp.body.length == 0) {
  //         this.showFilter = false;
  //       } else this.showFilter = true;

  //       const {rows, rowsFormatted, totalElements} =
  //         this.tableService.setTableRows(resp, 'x-elements-alerts');

  //       this.rows = rows;
  //       this.rowsFormatted = rowsFormatted;
  //       this.page.totalElements = alerts.body.total;

  //       if (this.tmpResourceTypology) {
  //         let tmp = this.filterData.filters.find(
  //           (item: any) => item.Filter == 'serviceTypology'
  //         );
  //         if (tmp) {
  //           this.filterData.filters.splice(
  //             this.filterData.filters.indexOf(tmp),
  //             1
  //           );
  //         }
  //       }

  //       this.rows = this.rows.map((x: any) => {
  //         return {
  //           optionalLink: true,
  //           alertName: x.request.name,
  //           state: x.request?.state ? x.request?.state : 'INACTIVE',
  //           alertId: x.alertModel.labels.eventId,
  //           id: x.alertModel.labels.eventId,
  //           serviceTypology: x.request.serviceTypology,
  //           serviceCategory: x.request.serviceCategory,
  //           serviceNumber: x.request.serviceNumber,
  //           resourceId: x.request.resourceId,
  //           resourceName: x.request.resourceName,
  //           metric: x.request.metric,
  //           lastReception: x.lastReception ? moment(x.lastReception) : '',
  //           lastActivation: x.lastActivation ? moment(x.lastActivation) : '',
  //           creationDatetime: x.request.creationDatetime
  //             ? moment(x.request.creationDatetime)
  //             : '',
  //           lastEdit: x.lastEdit ? moment(x.lastEdit) : '',
  //           rule: x.request.rule,
  //           theshold: x.request.theshold,
  //           duration: x.request.duration,
  //           resourceTypology: x.request.resourceTypology,
  //           vdc: x.request.vdc,
  //           vm: x.request.vm,
  //           notes: x.request.description,
  //           tags: x.request.tags,
  //           description: x.request.description,
  //           sms: x.request.sms,
  //           email: x.request.email,
  //           emailValue: x.request.emailValue,
  //           smsValue: x.request.smsValue,
  //           active: x.request.active,
  //           um: x.request.um,
  //           panel: x.request.panel,
  //           serviceName: x.request.serviceName
  //         };
  //       });

  //       this.rows.forEach((item: any) => {
  //         if (item.state && item.state == 'ACTIVE') {
  //           this.columns;
  //         }
  //         this.serviceCategoryConfig = this.alertsService.getMetricLabel(item);
  //         let foundMetric = this.serviceCategoryConfig.find(
  //           (metric) => metric.value === item.metric
  //         );
  //         if (foundMetric) item.metric = foundMetric.label;
  //         item.actions = [
  //           {
  //             key: 'detail',
  //             disabled: false
  //           },
  //           {
  //             key: 'delete',
  //             disabled: false
  //           },
  //           {
  //             key: 'edit-d',
  //             disabled: false
  //           },
  //           {
  //             key: 'edit-a',
  //             disabled: false
  //           }
  //         ];
  //       });
  //     });
  //   //filterData.filters.splice(filterData.filters.indexOf({ field: "serviceTypology", value: this.tmpResourceTypology }), 1);
  // }

  // getAlertsFilters() {
  //   let filters =
  //     '&filter=' +
  //     'filter:eq("")' +
  //     (this.tmpResourceTypology
  //       ? '&filter=serviceTypology:eq("' +
  //         this.mapResourceTypology(this.tmpResourceTypology) +
  //         '")'
  //       : '') +
  //     '&sort=' +
  //     encodeURIComponent('[]') +
  //     '&limit=50&offset=0';

  //   this.alertsService
  //     .getAlerts(filters, this.alertsService.projectId)
  //     .subscribe((response) => {
  //       let filterValues = response.body.metadata.data;
  //       if (filterValues.length == 0) {
  //         this.showFilter = false;
  //       } else this.showFilter = true;

  //       this.filtersComponent.data.forEach((filter: any) => {
  //         let value = filterValues.find((x: any) => x.type === filter.key);

  //         if (value) {
  //           filter.filter_options.items.data = [];
  //           for (const filterValue of value.values) {
  //             const data = {
  //               key: filterValue,
  //               name: filter.crowdinBase
  //                 ? filterValue.replace(/ /g, '_').toUpperCase()
  //                 : filterValue,
  //               //nameTranslate: true,
  //               disabled: false
  //             };

  //             filter.filter_options.items.data.push(data);
  //           }
  //         }
  //       });
  //     });
  // }

  // handleResetFilter() {
  //   this.resetFilter = !this.resetFilter;
  //   this.filterData.search = '';
  //   this.handleFilterSelected([]);
  // }

  // handleChangeMultipleAction(event: any) {
  //   this.rowsMultipleActionSelected =
  //     this.configTemplateTable.multipleActions.find(
  //       (obj: any) => obj.key === event
  //     );
  //   switch (event) {
  //     case ActionsEnum.Xls:
  //       //this.downloadExcelMultipleActions = !this.downloadExcelMultipleActions;
  //       break;
  //     case ActionsEnum.Delete:
  //       this.selectedRowToDelete = this.rowsCheckboxSelected.selected;
  //       this.openDeleteModal();
  //       //this.openModalMultipleDelete();
  //       break;
  //     case 'edit-a':
  //       this.rowsCheckboxSelected.selected.forEach((item: any) =>
  //         this.activeDisableValue(
  //           item,
  //           item.state == 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
  //         )
  //       );
  //       //this.openModalMultipleDelete();
  //       break;
  //     // case 'edit-d':
  //     //   this.rowsCheckboxSelected.selected.forEach((item: any) =>
  //     //     this.activeDisableValue(item, 'INACTIVE')
  //     //   );
  //     //   //this.openModalMultipleDelete();
  //     //   break;
  //   }
  // }

  getAlertDetail(event?: any) {
    const id = event.row.id;
    this.alertsService.selectedAlert = event.row;

    this.router.navigate(['alert-details/alertId', id], {
      state: {
        rows: this.alertsService.selectedAlert,
        tmpResourceTypology: this.tmpResourceTypology
      },
      relativeTo: this.route
    });
  }

  openDeleteModal() {
    this.deleteConfirmModal.open();
  }

  deleteCreatedAlert() {
    let call: Observable<any>[] = [];
    this.selectedRowToDelete.forEach((item) => {
      call.push(
        this.alertsService.deleteCreatedAlert(
          item.id,
          this.alertsService.projectId
        )
      );
      //     .pipe(
      //       catchError((error) => {
      //         this.toastService.showToast(
      //           this.translocoService.translate(
      //             'OBSERVABILITY_FILE.ALERTS.DELETE_FAIL_MESSAGE',
      //             {alertName: item.alertName}
      //           ),
      //           ToastLevelEnum.Danger
      //         );
      //         return throwError(error);
      //       })
      //     )
      //     .subscribe(() => {
      //       this.getAlerts(
      //         {pageNumber: this.page.pageNumber, size: this.page.size},
      //         this.filterData
      //       );
      //     });

      //   this.toastService.showToast(
      //     this.translocoService.translate(
      //       'OBSERVABILITY_FILE.ALERTS.DELETE_MESSAGE',
      //       {alertName: item.alertName}
      //     ),
      //     ToastLevelEnum.Success
      //   );
    });
    forkJoin(call)
      .pipe(
        catchError((error) => {
          this.toastService.showToast(
            this.translocoService.translate(
              'OBSERVABILITY_FILE.ALERTS.DELETE_FAIL_MESSAGE',
              {alertName: error.request.name}
            ),
            ToastLevelEnum.Danger
          );
          return throwError(error);
        })
      )
      .subscribe((resp) => {
        this.tableAlertCreated.updateTable();
        // this.getAlerts(
        //   {pageNumber: this.page.pageNumber, size: this.page.size},
        //   this.filterData
        // );
        this.resetSelectedRowToDelete();
        let list = '';
        resp.forEach((elem) => (list += elem.request.name + ', '));
        list = list.substring(0, list.length - 2);
        this.toastService.showToast(
          this.translocoService.translate(
            call.length > 1
              ? 'OBSERVABILITY_FILE.ALERTS.DELETE_MULTIPLE_MESSAGE'
              : 'OBSERVABILITY_FILE.ALERTS.DELETE_MESSAGE',
            {alertName: list}
          ),
          ToastLevelEnum.Success
        );
      });
  }

  resetSelectedRowToDelete() {
    this.selectedRowToDelete = [];
    this.deleteConfirmModal.close();
  }

  handleActionMore({more, row}: any) {
    this.rowsActionSelected = {more, row};
    if (more.key === 'detail') {
      //    this.getAlertDetail();
    } else if ((more.key as string).startsWith('edit')) {
      this.activeDisableValue(row);
    } else if (more.key === 'delete') {
      this.selectedRowToDelete.push(row);
      this.openDeleteModal();
    }
  }

  activeDisableValue(row: any) {
    if (Array.isArray(row)) {
      let call: Observable<any>[] = [];
      row.forEach((item) => {
        item.request.state =
          item.request.state == 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
        call.push(
          this.alertsService.editAlerts(
            item.request,
            item.id,
            this.alertsService.projectId
          )
        );
      });
      forkJoin(call)
        .pipe(
          catchError((error) => {
            this.toastService.showToast(
              this.translocoService.translate(
                'OBSERVABILITY_FILE.ALERTS.DELETE_FAIL_MESSAGE',
                {alertName: error.request.name}
              ),
              ToastLevelEnum.Danger
            );
            return throwError(error);
          })
        )
        .subscribe((resp) => {
          this.tableAlertCreated.updateTable();
          // this.getAlerts(
          //   {pageNumber: this.page.pageNumber, size: this.page.size},
          //   this.filterData
          // );
          let list = '';
          resp.forEach(
            (elem, i) => (list += elem ? row[i].request.name + ', ' : '')
          );
          list = list.substring(0, list.length - 2);
          this.toastService.showToast(
            this.translocoService.translate(
              call.length > 1
                ? 'OBSERVABILITY_FILE.ALERTS.EDIT_MULTIPLE_MESSAGE'
                : 'OBSERVABILITY_FILE.ALERTS.DELETE_MESSAGE',
              {alertName: list}
            ),
            ToastLevelEnum.Success
          );
        });
    } else {
      row.request.state = row.request.state == 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
      this.alertsService
        .editAlerts(row.request, row.id, this.alertsService.projectId)
        .subscribe(() => {
          if (this.tableAlertCreated) {
            this.tableAlertCreated.updateTable();
          }
          // this.getAlerts(
          //   {pageNumber: this.page.pageNumber, size: this.page.size},
          //   this.filterData
          // );
          this.toastService.showToast(
            this.translocoService.translate(
              'OBSERVABILITY_FILE.ALERTS.EDIT_MESSAGE',
              {alertName: row.alertName}
            ),
            ToastLevelEnum.Success
          );
        });
    }
  }

  // handleSelected(obj: any) {
  //   this.rowsCheckboxSelected = obj;
  //   let inactive = obj.selected.some((item: any) => item.state == 'INACTIVE');
  //   let active = obj.selected.some((item: any) => item.state == 'ACTIVE');
  //   this.checkRowMultipleAction(obj);
  //   if (active && inactive) {
  //     let tmp = this.dataMultipleAction.find(
  //       (item: any) => item.key == 'edit-a'
  //     );
  //     if (tmp) tmp.disabled = true;
  //   } else {
  //     let tmp = this.dataMultipleAction.find(
  //       (item: any) => item.key == 'edit-a'
  //     );
  //     if (tmp) tmp.disabled = false;
  //   }
  //   this.dataMultipleAction.find((item: any) => item.key == 'delete').disabled =
  //     false;
  //   this.cd.detectChanges();
  // }

  // checkRowMultipleAction(obj: any) {
  //   const temp = JSON.parse(this.tempDataMultipleAction);
  //   this.dataMultipleAction = this.tableService.checkMultipleAction(
  //     obj,
  //     temp,
  //     this.readTransloco
  //   );
  // }

  // handlePage(obj: any) {
  //   this.getAlerts(
  //     {pageNumber: this.page.pageNumber, size: this.page.size},
  //     this.filterData
  //   );
  // }

  // handleSort(obj: any) {
  //   this.filterData.sorts = obj.sorts;
  //   this.page.pageNumber = 0;
  //   this.getAlerts(
  //     {pageNumber: this.page.pageNumber, size: this.page.size},
  //     this.filterData
  //   );
  // }

  // handlePageSize(obj: any) {
  //   this.page.pageNumber = 0;
  //   this.getAlerts(
  //     {pageNumber: this.page.pageNumber, size: this.page.size},
  //     this.filterData
  //   );
  // }

  // handleColumnAction(obj: any) {
  //   if (obj.column.key === 'alertName' && obj.row.optionalLink) {
  //     this.rowsActionSelected = {
  //       more: {
  //         endpoint: '{id}',
  //         key: 'detail',
  //         name: 'ALERTS.ALERT_LIST.TABLE.MANAGE'
  //       },
  //       row: obj.row
  //     };
  //     this.getAlertDetail();
  //   }
  // }

  // filterMultipleOptions(multipleActions: any) {
  //   return multipleActions?.filter((o: any) => o.key !== ActionsEnum.Xls);
  // }

  // handleDownloadExcel($event: any) {}

  // handleFilterSearch(obj: any) {
  //   this.filterData.search = obj;
  //   this.page.pageNumber = 0;
  //   this.selected = [];
  //   this.getAlerts(
  //     {pageNumber: this.page.pageNumber, size: this.page.size},
  //     this.filterData
  //   );
  // }

  // handleRefreshFilterSearch(obj: any) {
  //   this.filterData.search = obj;
  // }

  // handleFilterColumns(obj: any) {
  //   this.columns = obj.new.filter((item: any) => item.show.value);
  //   this.columnsTemp = obj.temp;
  // }

  // handleFilterSelected(filters: any) {
  //   this.filterData.filters = filters || [];
  //   this.page.pageNumber = 0;
  //   this.selected = [];
  //   this.getAlerts(
  //     {pageNumber: this.page.pageNumber, size: this.page.size},
  //     this.filterData
  //   );
  // }

  // handleSelectedAll() {
  //   this.rowsCheckboxSelected = {selected: this.rows}; ///this.rowsFormatted};
  //   this.selected = [...this.rows]; //Formatted];
  //   this.checkRowMultipleAction(this.rowsCheckboxSelected);
  //   let inactive = this.rowsCheckboxSelected.selected.some(
  //     (item: any) => item.state == 'INACTIVE'
  //   );
  //   let active = this.rowsCheckboxSelected.selected.some(
  //     (item: any) => item.state == 'ACTIVE'
  //   );
  //   if (active && inactive) {
  //     let tmp = this.dataMultipleAction.find(
  //       (item: any) => item.key == 'edit-a'
  //     );
  //     if (tmp) tmp.disabled = true;
  //   } else {
  //     let tmp = this.dataMultipleAction.find(
  //       (item: any) => item.key == 'edit-a'
  //     );
  //     if (tmp) tmp.disabled = false;
  //   }
  //   this.dataMultipleAction.find((item: any) => item.key == 'delete').disabled =
  //     false;
  //   this.cd.detectChanges();
  // }
}
