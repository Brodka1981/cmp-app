import {inject, Injectable} from '@angular/core';

import {TranslocoService} from '@ngneat/transloco';
import * as moment from 'moment';
import {BehaviorSubject} from 'rxjs';
import {
  FilterDataTable,
  FilterFunction,
  FiltersOutputTable,
  FilterTemplate
} from '../../../core/models/filtersTable.model';
import {KnowledgeBaseService} from '../../../services/knowledge-base/knowledge-base.service';
import {TableDynamicService} from './table-dynamic.service';

@Injectable({
  providedIn: 'root'
})
export class TableService {
  tableDynamicService = inject(TableDynamicService);
  translocoService = inject(TranslocoService);
  private kbService = inject(KnowledgeBaseService);

  dataReceivedSbj: BehaviorSubject<any> = new BehaviorSubject(null);
  private templateTable!: BehaviorSubject<any>;
  private templateTableObj!: BehaviorSubject<any>;
  get TemplateTableSubject() {
    return this.templateTable;
  }
  get TemplateTableObjSubject() {
    return this.templateTableObj;
  }

  columns: any[] = [];
  columnsTemp: any[] = [];
  configTemplateTable: any;
  filterData: any;
  filtersComponent: any;

  rowSelectedStorage = <any>{};

  setTemplateTableSubject(data: any) {
    this.templateTable.next(false);
    this.templateTableObj.next({});
  }

  getConfigTemplate(
    idTemplate: string,
    tableConfigurationService: any,
    serviceController: any, //DA ELIMINARE DOPO PULIZIA
    params: any,
    mock?: any
  ) {
    this.templateTable = new BehaviorSubject(false);
    this.templateTableObj = new BehaviorSubject({});
    if (mock) {
      setTimeout(() => {
        this.setTemplate(idTemplate, serviceController, params, null, mock);
      }, 100);
    } else {
      const microService =
        tableConfigurationService || this.getTemplate(idTemplate);
      return microService.subscribe(
        async (res: any) => {
          this.setTemplate(idTemplate, serviceController, params, res, mock);
        },
        (err: any) => {
          console.log('Error: ', err);
          return;
        }
      );
    }
  }

  getTemplate(
    templateId: string,
    verb: string = FilterTemplate.verb,
    service: string = FilterTemplate.service,
    endpoint: string = FilterTemplate.endpoint
  ) {
    endpoint = this.getDynamicUrl(endpoint, {
      templateId
    });
    return this.tableDynamicService.dynamicAction(
      service,
      verb,
      endpoint,
      true,
      {},
      {},
      {
        observe: 'response'
      }
    );
  }

  async setTemplate(
    idTemplate: string,
    serviceController: any,
    params: any,
    res: any,
    mock?: any
  ) {
    this.configTemplateTable = mock ? mock : res.body;

    this.initColumns();
    let pageNumber = 0;
    let size = 8;
    let sorts = [];
    let filters = [];
    let search = '';
    this.filtersComponent = [];
    if (
      this.configTemplateTable &&
      this.configTemplateTable.api &&
      this.configTemplateTable.api.parameters
    ) {
      this.filterData = new FilterDataTable();
      pageNumber = this.configTemplateTable.api.parameters.page;
      size = this.configTemplateTable.api.parameters.limit;
      this.filterData.pageLimitOptions =
        this.configTemplateTable.api.parameters.dataLimits;
      this.filterData.sorts =
        this.configTemplateTable.api.parameters.orders || [];
      this.filterData.defaultSort = this.filterData.sorts;
      this.filterData.filters = this.getParametersFilters(
        this.configTemplateTable.api.parameters.filters
      );
      if (params?.hasOwnProperty('headerHeight')) {
        this.filterData.headerHeight = params.headerHeight;
      }
      this.filterData.search =
        this.configTemplateTable.api.parameters.search || '';
      this.filterData.externalPaging =
        this.configTemplateTable.api.parameters.externalPaging;
      this.filterData.externalSorting =
        typeof this.configTemplateTable.api.parameters.externalSorting ===
        'boolean'
          ? this.configTemplateTable.api.parameters.externalSorting
          : this.filterData.externalSorting;
      this.filterData.scrollbarV =
        this.configTemplateTable.api.parameters.scrollbarV || false;
    }
    this.filterData.selectionType = this.configTemplateTable.filters
      .selectionType
      ? this.configTemplateTable.filters.selectionType
      : this.filterData.selectionType;
    if (
      this.configTemplateTable.filters.data &&
      this.configTemplateTable.filters.data.length > 0
    )
      await this.getDataFilterOptions(
        serviceController,
        params,
        false,
        this.configTemplateTable
      );
    else this.filtersComponent = this.configTemplateTable.filters;

    const data = {
      configTemplateTable: this.configTemplateTable,
      columnsTemp: this.columnsTemp,
      columns: this.columns,
      pageNumber,
      size,
      filterData: this.filterData,
      filtersComponent: this.filtersComponent,
      update: false,
      excel: {
        rows: this.configTemplateTable?.excelOptions?.rows,
        columns: this.configTemplateTable?.excelOptions?.columns
      }
    };
    this.templateTable.next(data);
    let a: any = {};
    a[idTemplate] = data;
    this.templateTableObj.next(a);
  }

  initColumns() {
    this.configTemplateTable.columns.forEach((obj: any) => {
      if (
        obj.type === 'more' ||
        obj.type === 'moreCTAs' ||
        obj.type === 'moreButton'
      ) {
        obj.more = this.configTemplateTable.actions;
      }
    });
    const col = JSON.stringify(this.configTemplateTable.columns);
    this.columnsTemp = JSON.parse(col);
    this.columns = JSON.parse(col).filter((item: any) => {
      if (item.show.persistence === undefined)
        item.show.persistence = item.show.value;
      else item.show.value = item.show.persistence;
      return item.show.value;
    });
  }

  getParametersFilters(filters: any) {
    if (filters)
      filters = filters.map((obj: any) => {
        if (obj?.FilterInitType === 'initDateBetween') {
          obj = {
            Filter: obj.Filter,
            Function: 'between',
            Values: {
              From: moment()
                .subtract(obj.daysBackwards || 1, 'day')
                .startOf('day')
                .format('YYYY-MM-DDTHH:mm:ssZ'),
              To: moment().endOf('day').format('YYYY-MM-DDTHH:mm:ssZ')
            }
          };
          // Se serve inserire il minDate e maxDate nel corrispettivo filtro (all'interno del filter_options)
        }
        return obj;
      });
    return filters;
  }

  async getDataFilterOptions(
    serviceController: any,
    params: any,
    reload?: boolean,
    configTemplateTable?: any
  ) {
    this.configTemplateTable.filters.data =
      this.configTemplateTable.filters.data.filter((d: any) => d.readFE);

    const oneShot = this.configTemplateTable.filters?.api;
    if (oneShot) {
      if (!configTemplateTable) configTemplateTable = this.configTemplateTable;
      let {verb, service, endpoint} = oneShot;
      if (verb && service && endpoint) {
        endpoint = this.getDynamicUrl(endpoint, params);
        this.tableDynamicService
          .dynamicAction(
            service,
            verb,
            endpoint,
            !configTemplateTable.filters?.loadContext,
            {},
            {},
            {
              observe: 'response'
            }
          )
          .subscribe(
            (res: any) => {
              for (const obj of configTemplateTable.filters.data) {
                if (obj?.oneShot) {
                  obj.filter_options.items.data = res.body[obj.key] || [];
                }
              }
            },
            (err: Error) => {
              console.log('Error: ', err);
            }
          );
      }
    } else {
      for (const obj of this.configTemplateTable.filters.data) {
        const items = obj.filter_options && obj.filter_options.items;
        let endpoint = items?.endpoint;
        if (items && items.verb && endpoint) {
          endpoint = this.getDynamicUrl(endpoint, params);
          this.tableDynamicService
            .dynamicAction(
              items.service,
              items.verb,
              endpoint,
              !this.configTemplateTable.filters?.loadContext,
              {},
              {},
              {
                observe: 'response'
              }
            )
            .subscribe(
              async (res: any) => {
                obj.filter_options.items.data = res.body;
              },
              (err: Error) => {
                console.log('Error: ', err);
              }
            );
        }
      }
    }

    this.filtersComponent = configTemplateTable
      ? configTemplateTable.filters
      : this.configTemplateTable.filters;
    if (reload) {
      const data = {
        reload: {
          filtersComponent: this.filtersComponent,
          configTemplateTable: this.configTemplateTable
        }
      };
      this.templateTable.next(data);
      return;
    }
  }

  setTableRows(data: any, total: string) {
    const rows = data.body;

    const rowsFormatted = [...data.body];
    let totalElements = data.headers.get(total)
      ? data.headers.get(total)
      : data.body.length;
    totalElements = Number(totalElements);
    return {rows, rowsFormatted, totalElements};
  }

  setQueryFilters(page: number, limit: number, filterData: any, old?: boolean) {
    //DA ELIMINARE
    /*const filters = encodeURIComponent(JSON.stringify(filterData.filters));
    const orders = encodeURIComponent(JSON.stringify(filterData.sorts));
    const search = encodeURIComponent(filterData.search);
    return `page=${page}&limit=${limit}&orders=${orders}&filters=${filters}&search=${search}`;*/

    let filtersOutput = this.getFiltersOutput(filterData.filters);
    const ordersOutput = this.getOrdersOutput(filterData);
    if (filterData.search)
      filtersOutput.push(this.getSearchOutput(filterData.search));

    //Da eliminare dopo collegamento api ProjectBff / NotificationBff
    if (old) {
      return {
        page,
        limit,
        orders: JSON.stringify(filterData.sorts),
        search: filterData.search,
        filters: JSON.stringify(filterData.filters)
      };
    }

    return {
      limit,
      filter: filtersOutput,
      sort: ordersOutput,
      offset: page * limit
    };
  }

  getFiltersOutput(filters: any) {
    let filtersOutput: any[] = [];
    filters.forEach((obj: FiltersOutputTable) => {
      let value = obj.Values;
      switch (obj.Function) {
        case FilterFunction.Equal:
          filtersOutput.push(this.getStringFilterFunction(obj));
          break;
        case FilterFunction.Between:
          if ((value.From || value.From === 0) && (value.To || value.To === 0))
            obj.Values = [value.From, value.To];
          filtersOutput.push(this.getStringFilterFunction(obj));
          break;
        case FilterFunction.Included:
          let filterValues = !Array.isArray(value) ? [value] : value;
          filterValues.forEach((v) => {
            obj.Values = [v];
            filtersOutput.push(this.getStringFilterFunction(obj));
          });
          break;
        case FilterFunction.GreaterEqual:
          //WIP
          break;
        case FilterFunction.LessEqual:
          //WIP
          break;
        case FilterFunction.Default:
          break;
      }
    });
    return filtersOutput;
  }

  getStringFilterFunction(obj: FiltersOutputTable) {
    // ES: &filters=key:function(value)
    return `${obj.Filter}:${obj.Function}(${JSON.stringify(obj.Values)})`;
  }

  getOrdersOutput(filterData: any) {
    let ordersOutput: any[] = [];
    const {sorts, defaultSorts} = filterData;
    const data = sorts && sorts.length > 0 ? sorts : defaultSorts;
    if (data)
      data.forEach((obj: any) => {
        ordersOutput.push(JSON.stringify(`${obj.prop}:${obj.dir}`));
      });
    return ordersOutput;
  }

  getSearchOutput(value: string) {
    return `fulltextsearch:${FilterFunction.Equal}(${JSON.stringify(value)})`;
  }

  checkAction(more: any, row: any) {
    if (!row.actions) return false;
    const check = row.actions.find((obj: any) =>
      [more?.alias, more.key]?.includes(obj.key)
    );
    return check ? check.disabled : true;
  }

  checkMultipleAction(
    obj: any,
    dataMultipleAction: any,
    readTransloco: string
  ) {
    dataMultipleAction.forEach((item: any) => {
      item.disabled = false;
      item.name = this.translocoService.translate(
        `${readTransloco}.${item.name}`,
        {length: obj.selected.length}
      );
      obj.selected.forEach((s: any) => {
        if (s && s.actions) {
          const actionTarget = s.actions.find(
            (action: any) => action.key === item.key
          );
          if (
            actionTarget &&
            actionTarget.key === item.key &&
            (actionTarget.disabled || !actionTarget?.executable)
          ) {
            item.disabled = true;
          } else if (!actionTarget) {
            item.disabled = true;
          }
        } else {
          item.disabled = true;
        }
      });
    });
    return dataMultipleAction;
  }

  getDynamicUrl(url: string, parameters: any) {
    const tempUrl = url.split('?');
    const queryString = tempUrl[1] && tempUrl[1].split('&');
    let newQueryString: any[] = [];
    const data = tempUrl[0].split('/');
    let newData: any[] = [];
    data.forEach((obj: string) => {
      if (obj.search('{') === -1) {
        newData.push(obj);
      } else {
        const par = obj.replace('{', '').replace('}', '');
        const parSplit = par.split('.');
        let p = '';
        if (parSplit.length > 1) {
          p = parSplit.reduce((r: any, val: any) => {
            return r ? r[val] : undefined;
          }, parameters);
        } else p = parameters[par];
        newData.push(p);
      }
    });
    if (queryString) {
      queryString.forEach((obj: string) => {
        if (obj.search('{') === -1) {
          newQueryString.push(obj);
        } else {
          const queryStringSplit = obj.split('=');
          let par = queryStringSplit[1].replace('{', '').replace('}', '');
          let parSplit = par.split('.');

          if (par.search(':eq') !== -1) {
            par = par.replace('(', '').replace(')', '');
            const s = par.split(':eq');
            newQueryString.push(
              `${queryStringSplit[0]}=${s[0]}:eq("${parameters[s[1]]}")`
            );
          } else {
            let p = '';
            if (parSplit.length > 1) {
              p = parSplit.reduce((r: any, val: any) => {
                return r ? r[val] : undefined;
              }, parameters);
            } else p = parameters[par];
            newQueryString.push(`${queryStringSplit[0]}=${p}`);
          }
        }
      });
      return `${newData.join('/')}?${newQueryString.join('&')}`;
    }
    return newData.join('/');
  }

  resetScrollHeader(id: string) {
    const table = document.getElementById(id);
    if (table) {
      const elements = table.getElementsByClassName('datatable-row-center');
      Object.keys(elements).forEach((key: any) => {
        if (key === '0') {
          // @ts-ignore
          elements[key].style.transform = 'translate3d(0px, 0px, 0px)';
        }
      });
    }
  }

  updateTable(idTemplate: string) {
    const data: any = {};
    data.update = true;
    this.templateTable.next(data);
    let a: any = {};
    a[idTemplate] = data;
    this.templateTableObj.next(a);
  }

  interpoleKbLinks(template: any) {
    let templateStringed = JSON.stringify(template);
    const kbPlaceholders = templateStringed?.match(/\{{KB_(.*?)\}}/g) as any;
    kbPlaceholders?.forEach((kbp: string) => {
      const kbId = kbp.substring(2, kbp.length - 2).trim();
      const linkValue = this.kbService.getKBLinkByID(kbId);
      templateStringed = templateStringed.replaceAll(kbp, linkValue);
    });
    return JSON.parse(templateStringed);
  }

  setRowSelectedStorage(data: any, key: string) {
    if (this.rowSelectedStorage[key]) {
      this.rowSelectedStorage[key] = this.rowSelectedStorage[key].concat(
        data.filter(
          (a: any) =>
            !this.rowSelectedStorage[key].find((b: any) => b.id == a.id)
        )
      );
    } else this.rowSelectedStorage[key] = data;
  }

  getRowSelectedStorage(key: string) {
    return this.rowSelectedStorage[key];
  }

  getObjKey(row: any, obj: any, keyTarget?: any) {
    const nested = (keyTarget || obj.key).split('.');
    if (nested.length > 1) {
      return nested.reduce((r: any, val: any) => {
        return r ? r[val] : undefined;
      }, row);
    }
    return row[obj.key];
  }
}
