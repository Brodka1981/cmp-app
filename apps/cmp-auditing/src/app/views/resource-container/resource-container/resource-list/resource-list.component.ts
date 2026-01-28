import {
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
  inject
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {SelectionType} from '@swimlane/ngx-datatable';
import * as moment from 'moment';
import 'moment/locale/it';
import {tap} from 'rxjs';
import {
  ActionsEnum,
  FiltersOutputTable,
  FiltersTableComponent,
  PageModel,
  TableMasterComponent,
  TableService
} from 'shared-lib';
import {ExportService} from '../../../../core/services/export-service';
import {OperationService} from '../../../../core/services/operation-service/operation.service';
import {Operations, OperationsEnum} from '../enum/operationsTab.enum';
import {Event, FilterResponse, Filters, Response} from '../model/eventsType';
import {MfeData} from '../model/mfeDataType';
import {ConfigTemplateTable, MultipleAction} from '../model/tableType.model';
import {
  configTabs,
  configGeneralSystem,
  configGeneralUser,
  modalExcelColumnOptions,
  modalExcelOptions
} from './model/config-table.model';
import {
  Column,
  ColumnTemp,
  EmptyTemplate,
  Filter,
  MoreCTAsColumn
} from './model/tableType';

@Component({
  selector: 'aru-auditing-resource-list',
  templateUrl: './resource-list.component.html',
  styleUrls: ['./resource-list.component.scss'],
  imports: [TranslocoModule, TableMasterComponent]
})
export class ResourceListComponent implements OnInit, OnChanges {
  private operationService = inject(OperationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly tableService = inject(TableService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private translocoService = inject(TranslocoService);
  private cd = inject(ChangeDetectorRef);
  private exportService = inject(ExportService);

  @ViewChild('filters') filtersRef!: FiltersTableComponent;
  @Input() userOperations: Operations;
  @Input() data: MfeData = {dataSection: '', deploymentId: '', projectName: ''};

  page = new PageModel();
  pageLimitOptions = [
    {value: 8, name: 8},
    {value: 15, name: 15},
    {value: 25, name: 25},
    {value: 50, name: 50}
  ];
  sizeValueInit = 8;

  rows: any = [];
  rowsFormatted: any;
  columns: any = [];
  columnsTemp: any = [];
  SelectionType = SelectionType;
  resetFilter = false;
  selected: any[] = [];
  filtersComponent: any;
  filterData = {
    sorts: [],
    filters: [{}],
    search: '',
    externalPaging: false,
    externalSorting: false
  };
  excelDownloadOptions = modalExcelOptions;
  excelDownloadColumnsOptions = modalExcelColumnOptions;
  emptyTemplate: EmptyTemplate;

  rowsCheckboxSelected: any;
  dataMultipleAction: MultipleAction;
  tempDataMultipleAction: any;
  rowsActionSelected: any;
  rowsMultipleActionSelected: any;
  getEventsSubscribe: any;

  filtersUserData: any = [];
  filtersUserSelected: any = [];
  filtersUserColumns: any;
  filtersSystemData: any = [];
  filtersSystemSelected: any = [];
  filtersSystemColumns: any;

  readTransloco = 'AUDITING_FILE';

  configTemplateTable: ConfigTemplateTable;
  projectId: string = '';

  showFilter: boolean = true;
  deploymentId: string;
  dataSection: string;
  responseEvents: Response | null;

  inputFieldSearch: string = '';
  noDetailTypologyResource: string[] = [
    'ElasticIp',
    'Snapshot',
    'SSHKey',
    'APIKey'
  ];
  config: any = configTabs;
  tableData: any;

  readonly EMPTY_TEMPLATE = {
    icon: 'activity_log.svg',
    titles: [
      {
        label: 'AUDITING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_1',
        classCustom: 'fw-bold'
      },
      {
        label: 'AUDITING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_2',
        classCustom: ''
      }
    ],
    buttons: []
  };

  readonly DATA_MULTIPLE_ACTION = [
    {
      name: 'EXPORT_XLS',
      key: 'export',
      endpoint: 'export-projects-to-excel',
      disabled: false
    }
  ];

  ngOnInit() {
    this.tableData = {
      tableTemplateId: 'auditing-table-userOperations',
      verb: 'get',
      service: 'deployment',
      endpoint:
        '/web/templates/filters?id=auditing-table-userOperations&api-version=1.0'
    };
    this.showFilter = true;
    this.cd.detectChanges();
    this.dataSection = this.data.dataSection;
    this.deploymentId = this.data.deploymentId;

    this.projectId =
      (this.activatedRoute.snapshot.paramMap.get('id') as string) ?? '*';

    this.exportService
      .getActiveServices()
      .pipe(
        tap((resp: any) => {
          this.exportService.activeServices = resp.body;
        })
      )
      .subscribe();

    this.rowsCheckboxSelected = {};
  }

  ngOnChanges(change: SimpleChanges): void {
    if (!this.data.dataSection) {
      if (!change['userOperations'].isFirstChange()) {
        this.showFilter = true;
        this.tableData = {
          tableTemplateId:
            'auditing-table-' + change['userOperations'].currentValue
        };
        if (change['userOperations'].currentValue == OperationsEnum.User) {
          this.config = configGeneralUser;
        } else if (
          change['userOperations'].currentValue == OperationsEnum.System
        ) {
          this.config = configGeneralSystem;
        }
      }
    }
  }

  tableInit() {
    this.page = {...this.page, pageNumber: 0, size: 8};
    this.configTemplateTable = {
      columns: this.columns,
      columnsTemp: this.columnsTemp,
      multipleActions: this.dataMultipleAction
    };
    this.filterData = {
      sorts: [],
      filters: [],
      search: '',
      externalPaging: true,
      externalSorting: true
    };
  }

  filterTabChange() {
    if (this.userOperations == 'userOperations') {
      this.filterData.filters = structuredClone(this.filtersUserData);
      this.filterData.search = this.filtersUserData.search || '';
      this.filtersRef.filterInputSearch = this.filterData.search;
      this.filtersSystemSelected = this.filtersRef.filterSelected;
      this.filtersRef.filterSelected = this.filtersUserSelected;

      if (this.filtersUserColumns) {
        this.columns = this.filtersUserColumns.new;
        this.columnsTemp = this.filtersUserColumns.temp;
      }
    } else {
      this.filterData.filters = structuredClone(this.filtersSystemData);
      this.filterData.search = this.filtersSystemData.search || '';
      this.filtersRef.filterInputSearch = this.filterData.search;
      this.filtersUserSelected = this.filtersRef.filterSelected;
      this.filtersRef.filterSelected = this.filtersSystemSelected;

      if (this.filtersSystemColumns) {
        this.columns = this.filtersSystemColumns.new;
        this.columnsTemp = this.filtersSystemColumns.temp;
      } else {
        this.columns = this.columns;
        this.columnsTemp = this.columnsTemp;
      }
    }
  }

  //Custom column
  createCustomColumn(
    label: string,
    key: string,
    frozenLeft: boolean = false,
    frozenRight: boolean = false,
    type: string
  ): Column {
    return {
      label: label,
      flexGrow: 2,
      width: 250,
      frozenLeft: frozenLeft,
      frozenRight: frozenRight,
      key: key,
      sort: true,
      type: type,
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    };
  }

  createMoreCTAsColumn(more: {key: string; icon: string}[]): MoreCTAsColumn {
    return {
      flexGrow: 1,
      width: 100,
      frozenLeft: false,
      frozenRight: true,
      key: '',
      sort: false,
      type: 'moreCTAs',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: more
    };
  }

  //Custom columnsView
  createCustomColumnTemp(
    label: string,
    frozenLeft: boolean = false,
    key: string,
    showValue: boolean = true,
    showDisabled: boolean = false,
    type: string = 'default'
  ): ColumnTemp {
    return {
      label: label,
      flexGrow: 2,
      width: 250,
      frozenLeft: frozenLeft,
      frozenRight: false,
      key: key,
      sort: true,
      type: type,
      show: {
        value: showValue,
        disabled: showDisabled
      },
      tags: [],
      more: []
    };
  }

  //Custom filter
  createCustomFilter(
    key: string,
    name: string,
    path: string,
    type: string,
    filter_type: string,
    placeholder: string,
    minDate: string = '',
    singleDatePicker: boolean = false,
    state: string = '',
    nameTranslate: boolean = true
  ): Filter {
    return {
      key: key,
      name: name,
      path: path,
      type: type,
      nameTranslate: nameTranslate,
      filter_type: filter_type,
      filter_options: {
        items: {
          endpoint: '',
          data: []
        },
        minDate: minDate,
        searchable: false,
        clearable: false,
        multiple: false,
        placeholder: placeholder,
        singleDatePicker: singleDatePicker,
        state: state
      },
      readFE: true
    };
  }

  setDate() {
    if (this.filtersComponent?.data && this.filtersComponent?.data.length > 0) {
      const timestampFilter = this.filtersComponent?.data.find(
        (item: {key: string}) => item.key === '@timestamp'
      );
      if (timestampFilter) {
        const currentDate = moment();
        const minDate = currentDate
          .subtract(24, 'months')
          .startOf('day')
          .format('DD/MM/YYYY');
        timestampFilter.filter_options.minDate = minDate;
      } else {
        console.error("404 key === 'timestamp'");
      }
    } else {
      console.error('this.filtersComponent.data undefined || []');
    }
  }

  getSortField(prop: string): string {
    switch (prop) {
      case 'linkedResource':
        return 'properties.cloud.impactedResources';
      case 'level':
        return 'severityLevel';
      case '@timestamp':
        return '@timestamp';
      case 'serviceName':
        return 'properties.cloud.resourceName';
      default:
        return prop + '';
    }
  }

  searchOperationMap(operationValue: string) {
    let tmpSearchRes: string[] = [];
    if (
      this.translocoService
        .translate('AUDITING_FILE.AUDITING.CHARGE.LIST_TABLE.VALUES.CREATION')
        .toUpperCase()
        .includes(operationValue.toUpperCase())
    )
      tmpSearchRes.push('Creation');
    if (
      this.translocoService
        .translate('AUDITING_FILE.AUDITING.CHARGE.LIST_TABLE.VALUES.DELETION')
        .toUpperCase()
        .includes(operationValue.toUpperCase())
    )
      tmpSearchRes.push('Deletion');
    if (
      this.translocoService
        .translate(
          'AUDITING_FILE.AUDITING.CHARGE.LIST_TABLE.VALUES.IMPERSONATION'
        )
        .toUpperCase()
        .includes(operationValue.toUpperCase())
    )
      tmpSearchRes.push('Impersonation');
    if (
      this.translocoService
        .translate('AUDITING_FILE.AUDITING.CHARGE.LIST_TABLE.VALUES.UPDATE')
        .toUpperCase()
        .includes(operationValue.toUpperCase())
    )
      tmpSearchRes.push('Update');
    if (
      this.translocoService
        .translate('AUDITING_FILE.AUDITING.CHARGE.LIST_TABLE.VALUES.SETTING')
        .toUpperCase()
        .includes(operationValue.toUpperCase())
    )
      tmpSearchRes.push('Setting');
    if (
      this.translocoService
        .translate('AUDITING_FILE.AUDITING.CHARGE.LIST_TABLE.VALUES.ACCESS')
        .toUpperCase()
        .includes(operationValue.toUpperCase())
    )
      tmpSearchRes.push('Access');
    if (
      this.translocoService
        .translate('AUDITING_FILE.AUDITING.CHARGE.LIST_TABLE.VALUES.USER')
        .toUpperCase()
        .includes(operationValue.toUpperCase())
    )
      tmpSearchRes.push('User');
    if (
      this.translocoService
        .translate('AUDITING_FILE.AUDITING.CHARGE.LIST_TABLE.VALUES.ARUBAADMIN')
        .toUpperCase()
        .includes(operationValue.toUpperCase())
    )
      tmpSearchRes.push('ArubaAdmin');
    if (tmpSearchRes.length == 0) {
      tmpSearchRes.push(operationValue);
    }
    return tmpSearchRes.toString();
  }

  getEvents(pageInfo: any, filterData: any) {
    this.page.pageNumber = pageInfo.pageNumber;
    this.page.size = pageInfo.size;
    this.rowsCheckboxSelected = {};
    this.selected = [];
    filterData.sorts = filterData.sorts[0]?.prop
      ? [
          {
            field: this.getSortField(filterData.sorts[0]?.prop),
            dir: filterData.sorts[0]?.dir
          }
        ]
      : [];
    if (this.userOperations == 'userOperations') {
      let userFilter = filterData.filters.find(
        (item: any) => item.Filter == 'event.type'
      );
      if (userFilter) {
        userFilter.Values = 'User';
      } else {
        filterData.filters.push({Filter: 'event.type', Values: 'User'});
      }
    } else {
      let adminFilter = filterData.filters.find(
        (item: any) => item.Filter == 'event.type'
      );
      if (adminFilter) {
        adminFilter.Values = 'ArubaAdmin';
      } else {
        filterData.filters.push({Filter: 'event.type', Values: 'ArubaAdmin'});
      }
    }
    let tmpDate = filterData.filters?.find(
      (item: FiltersOutputTable) => item.Filter == '@timestamp'
    );
    if (tmpDate) {
      filterData.startDate = tmpDate.Values['From'];
      filterData.endDate = tmpDate.Values['To'];
      //this.startDate = tmpDate.Values['From']
      if (filterData.startDate) {
        let index = filterData.filters.indexOf(tmpDate);
        if (index >= 0) {
          filterData.filters?.splice(index, 1);
        }
      }
    }

    let filters = this.operationService.setQueryFilters(
      this.page.pageNumber * this.page.size,
      this.page.size,
      filterData
    );

    if (filterData.search) {
      let value = this.searchOperationMap(filterData.search);
      filters = filters.replace(
        'filters=%5B',
        'filters=%5B%7B%22Filter%22%3A%22' +
          this.inputFieldSearch +
          '%22%2C%22Values%22%3A%22' +
          value +
          '%22%7D%2C'
      );
    }

    filters = filters.replaceAll('Filter', 'field');
    filters = filters.replaceAll('Values', 'value');
    //filters = filters.slice(0, filters.indexOf("&search="));

    this.getEventsSubscribe && this.getEventsSubscribe.unsubscribe();
    this.getEventsSubscribe = this.operationService
      .getOperations(filters)
      .subscribe((operations) => {
        this.responseEvents = operations.body
          ? structuredClone(operations?.body)
          : null;
        let resp: any = operations.body;
        resp = {...operations};
        resp.body = resp.body.values ? [...resp.body.values] : [];
        resp.body.map((item: any) => {
          item.id = item['@timestamp'];
        });
        let eventTypeIndex = filterData.filters.indexOf(
          filterData.filters.find((item: any) => item.Filter == 'event.type')
        );
        if (eventTypeIndex >= 0) {
          filterData.filters?.splice(eventTypeIndex, 1);
        }
        /*         if ((!resp.body || resp.body.length == 0) && this.filterData.filters.length == 0 && !this.startDate && !this.filterData.search) {
          this.showFilter = false
        } else {
          this.showFilter = true
        } */
        if (filterData.startDate) {
          filterData.filters.push({
            Filter: '@timestamp',
            Values: {From: filterData.startDate, To: filterData.endDate}
          });
          filterData.startDate = '';
          filterData.endDate = '';
          //this.startDate = ';'
        }

        const {rows, rowsFormatted, totalElements} =
          this.tableService.setTableRows(resp, 'x-elements-auditing');
        rows.forEach(
          (item: Event) =>
            (item['@timestamp'] = moment(item['@timestamp']).format(
              'DD/MM/YYYY, HH:mm:ss'
            ))
        );
        this.rows = rows;
        this.rowsFormatted = rowsFormatted;
        this.page.totalElements = totalElements;

        this.rows.forEach((x: any) => {
          if (!x.operation) {
            x.operation = {
              value: ' '
            };
          } else if (x.operation && !x.operation.value) {
            x.operation = {
              value: ' '
            };
          }
          x.optionalLink = this.checkOptionalLink(
            x.properties?.cloud?.resourceTypology,
            x.properties?.cloud?.resourceId
          );
          x.serviceName = x.properties?.cloud?.resourceName;
          x.username = x.identity?.caller?.subject.toUpperCase();
          x.level =
            x.severityLevel === 'Error'
              ? {text: x.severityLevel, skin: 'danger'}
              : {text: x.severityLevel, skin: 'info'};
          x.optionsType = {state: x.level};

          if (
            x.properties?.cloud?.impactedResources &&
            x.properties?.cloud?.impactedResources !== ''
          ) {
            let selectedResourceValues = [];

            let tmp = Array.isArray(x.properties?.cloud?.impactedResources)
              ? x.properties?.cloud?.impactedResources[0]
              : x.properties?.cloud?.impactedResources;
            for (let resourceKey in tmp) {
              if (!resourceKey.endsWith('Id') && tmp[resourceKey]) {
                selectedResourceValues.push(tmp[resourceKey]);
              }
            }
            x.linkedResource = selectedResourceValues.join(', ');
          } else {
            x.linkedResource = '';
          }
          return x;
        });
        this.cd.detectChanges();
        //this.noCrowdinBase();
      });
  }

  checkOptionalLink(typologyRes: string, resourceId: string) {
    return (
      !this.noDetailTypologyResource.includes(typologyRes) &&
      resourceId &&
      this.exportService.activeServices.find(
        (item) => item.id == (resourceId || '')
      )
    );
  }

  /**
   * getChargesFilterValues
   * Get filters values from server and map into filtersComponent
   */
  getChargesFilterValues() {
    this.operationService
      .getEventsFilter(this.userOperations)
      .subscribe((filterValues: Filters) => {
        if (
          filterValues &&
          filterValues.some((item) => item.values.length > 0)
        ) {
          this.showFilter = true;
        } else {
          this.showFilter = false;
        }
        this.filtersComponent.data.forEach((filter: Filter) => {
          let value = filterValues.find(
            (x: FilterResponse) => x.type === filter.key
          );

          if (value) {
            filter.filter_options.items.data = [];
            for (const filterValue of value.values) {
              const data = {
                key: filterValue,
                //name: filter.crowdinBase ? filterValue.toUpperCase() : filterValue,
                name: filterValue,
                //nameTranslate: true,
                disabled: false
              };

              filter.filter_options.items.data.push(data);
            }
          }
        });
        this.getEvents({pageNumber: 0, size: 8}, this.filterData);
      });
  }

  getEventsMfe(pageInfo: any, filterData: any) {
    this.page.pageNumber = pageInfo.pageNumber;
    this.page.size = pageInfo.size;
    this.rowsCheckboxSelected = {};
    this.selected = [];
    //filterData.filters.forEach((element: any) => { element.field = element.Filter; element.value = element.Values; delete element['Filter']; delete element['Values'] });
    filterData.sorts = filterData.sorts[0]?.prop
      ? [
          {
            field: this.getSortField(filterData.sorts[0]?.prop),
            dir: filterData.sorts[0]?.dir
          }
        ]
      : [];
    if (this.dataSection == 'projects') {
      filterData.filters.push({
        field: 'properties.cloud.resourceId',
        value: this.projectId
      });
    } else if (this.dataSection == 'blockStorage') {
      filterData.filters;
    } else {
      filterData.filters.push({
        field: 'properties.cloud.resourceId',
        value: this.deploymentId
      });
    }
    filterData.filters.push({field: 'typology', value: this.dataSection});
    let tmpDate = filterData.filters?.find(
      (item: FiltersOutputTable) => item.Filter == '@timestamp'
    );
    if (tmpDate) {
      filterData.startDate = tmpDate.Values['From'];
      filterData.endDate = tmpDate.Values['To'];
      //this.startDate = tmpDate.Values['From']
      if (filterData.startDate) {
        let index = filterData.filters.indexOf(tmpDate);
        if (index >= 0) {
          filterData.filters?.splice(index, 1);
        }
      }
    }

    filterData.filters.forEach((item: any) => {
      (item.Filter = item.field), (item.Values = item.value);
    });

    let filters = this.operationService.setQueryFilters(
      this.page.pageNumber * this.page.size,
      this.page.size,
      filterData
    );

    if (filterData.search) {
      let value = this.searchOperationMap(filterData.search);
      filters = filters.replace(
        'filters=%5B%7B%22',
        'filters=%5B%7B%22Filter%22%3A%22' +
          this.inputFieldSearch +
          '%22%2C%22Values%22%3A%22' +
          value +
          '%22%7D%2C%7B%22'
      );
    }

    filters = filters.replaceAll('Filter', 'field');
    filters = filters.replaceAll('Values', 'value');
    //    filters = filters.slice(0, filters.indexOf("&search="));

    this.getEventsSubscribe && this.getEventsSubscribe.unsubscribe();
    this.getEventsSubscribe = this.operationService
      .getLogs(filters)
      .subscribe((logs: any) => {
        if (filterData.startDate) {
          filterData.filters.push({
            Filter: '@timestamp',
            Values: {From: filterData.startDate, To: filterData.endDate}
          });
          filterData.startDate = '';
          filterData.endDate = '';
        }
        this.responseEvents = logs.body ? structuredClone(logs?.body) : null;
        let resp: any = logs.body;
        resp = {...logs};
        resp.body = [...resp.body.values];
        resp.body.map((item: any) => {
          item.id = item['@timestamp'];
        });
        const {rows, rowsFormatted, totalElements} =
          this.tableService.setTableRows(resp, 'x-elements-auditing');

        rows.forEach((row: any) => {
          if (row['@timestamp']) {
            row['@timestamp'] = moment(row['@timestamp']).format(
              'DD/MM/YYYY, HH:mm:ss'
            );
          }
        });

        this.rows = rows;
        this.rowsFormatted = rowsFormatted;
        this.page.totalElements = totalElements;

        this.rows.map((x: any) => {
          if (!x.operation) {
            x.operation = {
              value: ' '
            };
          } else if (x.operation && !x.operation.value) {
            x.operation = {
              value: ' '
            };
          }
          x.optionalLink = this.checkOptionalLink(
            x.properties?.cloud?.resourceTypology,
            x.properties?.cloud?.resourceId
          );
          x.serviceName = x.properties?.cloud?.resourceName;
          x.username = x.identity?.caller?.subject.toUpperCase();
          x.level =
            x.severityLevel === 'Error'
              ? {text: x.severityLevel, skin: 'danger'}
              : {text: x.severityLevel, skin: 'info'};

          if (
            x.properties?.cloud?.impactedResources &&
            x.properties?.cloud?.impactedResources !== ''
          ) {
            let selectedResourceValues = [];

            let tmp = Array.isArray(x.properties?.cloud?.impactedResources)
              ? x.properties?.cloud?.impactedResources[0]
              : x.properties?.cloud?.impactedResources;
            for (let resourceKey in tmp) {
              if (!resourceKey.endsWith('Id') && tmp[resourceKey]) {
                selectedResourceValues.push(tmp[resourceKey]);
              }
            }
            x.linkedResource = selectedResourceValues.join(', ');
          } else {
            x.linkedResource = '';
          }

          return x;
        });
        //this.noCrowdinBase();
      });

    filterData.filters.splice(
      filterData.filters.indexOf({
        field: 'resourceId',
        value: this.deploymentId
      }),
      1
    );
    filterData.filters.splice(
      filterData.filters.indexOf({field: 'typology', value: this.dataSection}),
      1
    );
  }

  /**
   * getChargesFilterValues
   * Get filters values from server and map into filtersComponent
   */
  getChargesFilterValuesMfe() {
    let resourceId: string = '';
    if (this.dataSection == 'projects') {
      resourceId = this.projectId;
    } else {
      resourceId = this.deploymentId;
    }
    let call =
      this.dataSection === 'blockStorage'
        ? this.operationService.getLogsFilter(this.dataSection)
        : this.operationService.getLogsFilter(this.dataSection, resourceId);
    call.subscribe((filterValues: any[]) => {
      this.filtersComponent.data.forEach((filter: any) => {
        if (
          filterValues &&
          filterValues.some((item) => item.values.length > 0)
        ) {
          this.showFilter = true;
        } else {
          this.showFilter = false;
        }
        let value = filterValues.find((x: any) => x.type === filter.key);
        if (value) {
          filter.filter_options.items.data = [];
          for (const filterValue of value.values) {
            const data:
              | {
                  key: string;
                  name: string;
                  nameTranslate: boolean;
                  disabled: boolean;
                }
              | any = {
              key: filterValue,
              //name: filter.crowdinBase ? filterValue.toUpperCase() : filterValue,
              name: filterValue,
              //nameTranslate: true,
              disabled: false
            };

            for (const key in data) {
              if (
                data.hasOwnProperty(key) &&
                (data[key] === null || data[key] === '')
              ) {
                data[key] = '';
              }
            }

            filter.filter_options.items.data.push(data);
          }
        }
      });
      this.getEventsMfe({pageNumber: 0, size: 8}, this.filterData);
    });
  }

  /**
   * TODO - Create navigation service
   */
  getOperationsDetail() {
    let tmp = {
      original: this.responseEvents?.values.find(
        (item) => item.event.id == this.rowsActionSelected.row.event.id
      ),
      modified: this.rowsActionSelected.row
    };
    localStorage.setItem('resource', JSON.stringify(tmp));
    if (this.data.dataSection) {
      this.operationService.data = this.data;
    }

    let tmpQueryParam;
    this.route.queryParams.subscribe((param) => {
      tmpQueryParam = param;
    });
    this.router.navigate(['resource/' + this.rowsActionSelected.row.event.id], {
      queryParams: tmpQueryParam,
      state: {charge: tmp},
      relativeTo: this.activatedRoute
    });
  }

  /**
   * handleColumnAction
   * Handle click on columns action
   * @param obj
   */
  handleColumnAction(obj: any) {
    if (obj.column.key === 'serviceName' && obj.row.optionalLink) {
      let u = this.exportService.getResourcePath(
        obj.row.properties.cloud.resourceId,
        obj.row.location
      );
      const optionalLink = u;
      localStorage.setItem('optionalLink', optionalLink);
      this.router.navigate([optionalLink]);
    }
  }

  /**
   * handlePage
   * On page change make a request to get the new data
   * @param obj
   */
  handlePage(obj: any) {
    if (!this.dataSection) {
      this.getEvents(
        {pageNumber: this.page.pageNumber, size: this.page.size},
        this.filterData
      );
    } else {
      this.getEventsMfe(
        {pageNumber: obj.pageNumber, size: obj.size},
        this.filterData
      );
    }
  }

  /**
   * handlePageSize
   * On page size change make a request to get the new data
   * @param obj
   */
  handlePageSize(obj: any) {
    this.page.pageNumber = 0;
    if (!this.dataSection) {
      this.getEvents(
        {pageNumber: this.page.pageNumber, size: this.page.size},
        this.filterData
      );
    } else {
      this.getEventsMfe(
        {pageNumber: this.page.pageNumber, size: this.page.size},
        this.filterData
      );
    }
  }

  /**
   * handleSort
   * On columns sort make a request
   * @param obj
   */
  handleSort(obj: any) {
    this.filterData.sorts = obj.sorts;
    this.page.pageNumber = 0;
    if (!this.dataSection) {
      this.getEvents(
        {pageNumber: this.page.pageNumber, size: this.page.size},
        this.filterData
      );
    } else {
      this.getEventsMfe(
        {pageNumber: this.page.pageNumber, size: this.page.size},
        this.filterData
      );
    }
  }

  /**
   * handleSelected
   * Handle row selection
   * @param obj
   */
  handleSelected(obj: any) {
    this.rowsCheckboxSelected = obj;
    this.checkRowMultipleAction(obj);
  }

  /**
   * handleSelectedAll
   * TODO - Sembra non venga mai invocato
   * @param obj
   */
  handleSelectedAll() {
    this.rowsCheckboxSelected = {selected: this.rowsFormatted};
    this.selected = [...this.rowsFormatted];
    this.checkRowMultipleAction(this.rowsCheckboxSelected);
  }

  /**
   * handleActionMore
   * @param param
   */
  handleActionMore({more, row}: any) {
    this.rowsActionSelected = {more, row};
    if (more.key === ActionsEnum.Detail) {
      this.getOperationsDetail();
    } else if (more.key === ActionsEnum.Delete) {
      //this.openModalDelete();
    }
  }

  /**
   * handleChangeMultipleAction
   * Handle select of a multiple action
   * @param event
   */
  handleChangeMultipleAction(event: any) {
    this.rowsMultipleActionSelected =
      this.configTemplateTable.multipleActions.find(
        (obj: any) => obj.key === event
      );
    switch (event) {
      case ActionsEnum.Xls:
        //this.downloadExcelMultipleActions = !this.downloadExcelMultipleActions;
        break;
      case ActionsEnum.Delete:
        //this.openModalMultipleDelete();
        break;
    }
  }

  /**
   * checkRowMultipleAction
   * Check if all the selected row have multiple action
   * @param obj
   */
  checkRowMultipleAction(obj: any) {
    const temp = JSON.parse(this.tempDataMultipleAction);
    this.dataMultipleAction = this.tableService.checkMultipleAction(
      obj,
      temp,
      this.readTransloco
    );
  }

  /**
   * filterMultipleOptions
   * Filter of multiple options, it removes xls download
   * @param multipleActions
   */
  filterMultipleOptions(multipleActions: any) {
    return multipleActions?.filter((o: any) => o.key !== ActionsEnum.Xls);
  }

  handleResetFilter() {
    this.resetFilter = !this.resetFilter;
    this.filterData.search = '';
    this.handleFilterSelected([]);
  }

  handleFilterSelected(filters: any) {
    let tmp = filters.find((item: any) => item.Filter == '@timestamp');
    if (tmp) {
      tmp.Values['To'] = tmp.Values['To'].replace(
        'T00:00:00.000',
        'T23:59:59.000'
      );
    }
    if (!this.dataSection) {
      if (this.userOperations == 'userOperations') {
        this.filtersUserData = structuredClone(filters) || [];
        this.filtersUserData.search = this.filterData.search || '';
      } else {
        this.filtersSystemData = structuredClone(filters) || [];
        this.filtersSystemData.search = this.filterData.search || '';
      }
      this.filterData.filters = filters || [];
      this.page.pageNumber = 0;
      this.selected = [];
      this.getEvents(
        {pageNumber: this.page.pageNumber, size: this.page.size},
        this.filterData
      );
    } else {
      this.filterData.filters = filters || [];
      this.page.pageNumber = 0;
      this.selected = [];
      this.getEventsMfe(
        {pageNumber: this.page.pageNumber, size: this.page.size},
        this.filterData
      );
    }
  }

  handleFilterColumns(obj: any) {
    if (!this.dataSection) {
      if (this.userOperations == 'userOperations') {
        this.filtersUserColumns = obj;
      } else {
        this.filtersSystemColumns = obj;
      }
    }
    this.columns = obj.new.filter((item: any) => item.show.value);
    this.columnsTemp = obj.temp;
  }

  handleFilterSearch(obj: any) {
    if (!this.dataSection) {
      if (this.userOperations == 'userOperations') {
        this.filtersUserData.search = obj;
      } else {
        this.filtersSystemData.search = obj;
      }

      this.filterData.search = obj;
      this.page.pageNumber = 0;
      this.selected = [];

      this.getEvents(
        {pageNumber: this.page.pageNumber, size: this.page.size},
        this.filterData
      );
    } else {
      this.filterData.search = obj;
      this.page.pageNumber = 0;
      this.selected = [];

      this.getEventsMfe(
        {pageNumber: this.page.pageNumber, size: this.page.size},
        this.filterData
      );
    }
  }

  handleRefreshFilterSearch(obj: any) {
    this.filterData.search = obj;
  }

  handleDownloadExcel({payload, timeZone}: any) {
    // RIMOSSO PER BUG

    /* payload.filter = this.filterData.filters;
    payload.search = this.filterData.search;

    if (this.filterData.filters.length && !this.selected.length) {
      payload.rowsId = [];
    } */

    payload.filter = [];

    if (payload.rowsId.length) {
      payload.rowsId = this.selected.map((x) => {
        return {name: x.name, category: x.category, timestamp: x.timestamp};
      });
    }

    this.operationService.downloadDynamicExcelOperations(
      JSON.stringify(payload),
      timeZone,
      this.userOperations == 'userOperations' ? 'U' : 'O'
    );
  }
}
