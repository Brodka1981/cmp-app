import {
  ApiKey,
  CreateApiKeyRequestbody,
  GetApiKeyListResponse
} from '@/apps/cmp-apikeys/src/app/views/create-apikey/create-apikey.component';
import {HttpResponse} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import * as moment from 'moment';
import {BehaviorSubject, map} from 'rxjs';
import {Observable} from 'rxjs/internal/Observable';
import {HttpBaseService} from 'shared-lib';
import {Urls} from '../urls';

@Injectable({
  providedIn: 'root'
})
export class ApikeysService {
  private http = inject(HttpBaseService);
  private translocoService = inject(TranslocoService);

  defaultSearch = 'name';
  opaData: any[] = [
    {
      key: 'delete',
      disabled: false
    },
    {
      key: 'disable',
      disabled: false
    },
    {
      key: 'enable',
      disabled: false
    },
    {
      key: 'create',
      disabled: false
    }
  ];
  apikeys: ApiKey[] = [];
  isFirstTimeInit = true;

  public statusDeploymentSubject!: BehaviorSubject<object>;
  get StatusDeploymentSubject() {
    return this.statusDeploymentSubject;
  }

  constructor() {
    this.isFirstTimeInit = true;
    this.statusDeploymentSubject = new BehaviorSubject({});
  }

  getDynamicFilter(
    endpoint: string,
    filtersString: any
  ): Observable<{body: ApiKey[]}> {
    return this.getApiKeyList().pipe(
      map((res: any) => {
        this.apikeys = this.translateStatusOfApiKeysArray(res.values);
        this.apikeys = this.addOpaRowActionsToData(this.apikeys);
        this.apikeys = this.applySort(filtersString, this.apikeys);
        this.initTags();
        const filterFormatted: FiltersType[] | [] =
          this.formatFilters(filtersString);
        const dataFiltered = this.filterDataTable(
          this.apikeys,
          filterFormatted
        );
        const {data, total} = this.applyPagination(dataFiltered, filtersString);
        const headers = new Map();
        headers.set('x-elements-deployment', total);
        return {headers, body: data};
      })
    );
  }

  applySort(queryString: string, array: any[]): ApiKey[] {
    if (!queryString) return array;
    const formattedFilters = JSON.parse(
      '{"' + queryString.replace(/&/g, '","').replace(/=/g, '":"') + '"}',
      function (key, value) {
        return key === '' ? value : decodeURIComponent(value);
      }
    );

    let sort = JSON.parse(formattedFilters.orders);
    sort = sort[0];
    if (!sort) {
      return array;
    }

    const property = sort.prop;
    const direction = sort.dir;
    array.sort((a: any, b: any): number => {
      const condition =
        direction === 'asc'
          ? a[property] > b[property]
          : a[property] < b[property];
      if (condition) {
        return 1;
      } else {
        return -1;
      }
    });
    return array;
  }

  resetBoolCheck() {
    this.isFirstTimeInit = true;
  }

  initTags() {
    if (this.isFirstTimeInit) {
      this.isFirstTimeInit = false;
      setTimeout(() => {
        /* wait for the rows to be initiated by table master then refresh
          the template with the tags got from rows */
        this.refreshTable();
      }, 100);
    }
  }

  refreshTable(id?: string) {
    this.statusDeploymentSubject.next({
      deploymentId: id || this.apikeys[0]?.id
    });
  }

  applyPagination(
    dataTable: any[],
    queryString: string
  ): {data: any[]; total: number} {
    const paginatorFilter: {page: number; limit: number} =
      this.formatPaginatorFilters(queryString);
    const page = paginatorFilter.page;
    const limit = paginatorFilter.limit;
    const total = dataTable.length;
    const result = dataTable.slice(page * limit, page * limit + limit);
    return {
      data: result,
      total
    };
  }

  formatPaginatorFilters(queryString: string): {page: number; limit: number} {
    if (!queryString) return {page: 0, limit: 8};
    const formattedFilters = JSON.parse(
      '{"' + queryString.replace(/&/g, '","').replace(/=/g, '":"') + '"}',
      function (key, value) {
        return key === '' ? value : decodeURIComponent(value);
      }
    );

    if (!formattedFilters.limit) {
      return {page: 0, limit: 8};
    }
    const limit = +formattedFilters.limit;
    const page = +formattedFilters.page || 0;
    return {page, limit};
  }

  formatFilters(filters: string): FiltersType[] | [] {
    if (!filters) return [];

    let arrayFilters = [];

    const formattedFilters = JSON.parse(
      '{"' + filters.replace(/&/g, '","').replace(/=/g, '":"') + '"}',
      function (key, value) {
        return key === '' ? value : decodeURIComponent(value);
      }
    );

    if (formattedFilters.search) {
      arrayFilters.push({
        Values: formattedFilters.search,
        Filter: this.defaultSearch,
        LikeOperation: true
      });
    }
    const result: FiltersType[] = JSON.parse(formattedFilters.filters);
    if (!result.length) return arrayFilters;
    if (!result[0].Values || !result[0].Filter) return arrayFilters;
    return [...arrayFilters, ...result];
  }

  filterDataTable(dataTable: any[], filters: FiltersType[] | []) {
    if (!filters) {
      return dataTable;
    }
    let filteredData = [...dataTable];
    filters.forEach((filterObj) => {
      const key = filterObj.Filter;
      const value = filterObj.Values;
      const likeOperation = filterObj.LikeOperation;
      filteredData = filteredData.filter((row: any) => {
        if (!row[key]) {
          return false;
        }

        if (this.isDate(row[key])) {
          const from = new Date(value.From);
          from.setHours(0, 0, 1);
          const to = new Date(value.To);
          to.setHours(24, 0, 0);
          const date = new Date(row[key]);
          if (!from || !to) {
            return false;
          }
          return (
            date.getTime() <= to.getTime() && date.getTime() >= from.getTime()
          );
        }

        if (this.isPrimitive(row[key])) {
          if (likeOperation) {
            return JSON.stringify(row[key])
              .toLocaleLowerCase()
              .includes(value.toLocaleLowerCase());
          } else {
            return row[key] === value;
          }
        }

        if (this.isArray(row[key])) {
          return row[key].includes(value);
        }

        if (this.isObject(row[key])) {
          return JSON.stringify(row[key]) === JSON.stringify(value);
        }

        return false;
      });
    });

    return filteredData;
  }

  isPrimitive(val: any) {
    if (val === null) {
      return true;
    }
    if (typeof val == 'object' || typeof val == 'function') {
      return false;
    } else {
      return true;
    }
  }

  isArray(val: any) {
    if (val === null) {
      return false;
    }
    return Array.isArray(val);
  }

  isObject(val: any) {
    if (val === null) {
      return false;
    }
    return typeof val === 'object';
  }

  isDate(val: any) {
    const formats = [moment.ISO_8601];
    const date = moment(val, formats, true);
    return date.isValid();
  }

  getDynamic(endpoint: string): Observable<HttpResponse<any>> {
    const url = `${Urls().APIKEYS_SERVICE.base}/${endpoint}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  downloadDynamicExcelDeployments() {}

  createApiKey(
    body: CreateApiKeyRequestbody,
    queryParams?: Record<string, string>
  ) {
    return this.http.post<ApiKey>(
      `${Urls().APIKEYS_SERVICE.base}`,
      body,
      queryParams
    );
  }

  createSecaApiKey(
    body: CreateApiKeyRequestbody,
    queryParams?: Record<string, string>
  ) {
    return this.http.post<ApiKey>(
      `${Urls().APIKEYS_SERVICE.seca}`,
      body,
      queryParams
    );
  }

  getApiKey(id: string) {
    return this.http.get<ApiKey>(`${Urls().APIKEYS_SERVICE.base}/${id}`);
  }

  getSecaApiKey() {
    return this.http.get<ApiKey>(`${Urls().APIKEYS_SERVICE.seca}`);
  }
  
  getApikeysDatasource(): Observable<{context: {enableSeca: boolean}}> {
    return this.http.get<{context: {enableSeca: boolean}}>(
      `${Urls().APIKEYS_SERVICE.dataSource}`
    );
  }

  getApiKeyList() {
    return this.http.get<GetApiKeyListResponse>(
      `${Urls().APIKEYS_SERVICE.base}`
    );
  }

  deleteApiKey(id: string) {
    return this.http.delete<ApiKey>(`${Urls().APIKEYS_SERVICE.base}/${id}`);
  }

  disableApiKey(id: string) {
    return this.http.delete<ApiKey>(
      `${Urls().APIKEYS_SERVICE.base}/${id}/enabled`
    );
  }

  enableApiKey(id: string) {
    return this.http.put<ApiKey>(
      `${Urls().APIKEYS_SERVICE.base}/${id}/enabled`
    );
  }

  translateStatusOfApiKeysArray(array: ApiKey[]): ApiKey[] {
    const language = this.translocoService.getActiveLang();
    const disableStatus = this.translocoService.translate(
      'APIKEYS_FILE.FILTER_TABLE.FILTER_STATUS_DISABLE',
      {},
      language
    );
    const enableStatus = this.translocoService.translate(
      'APIKEYS_FILE.FILTER_TABLE.FILTER_STATUS_ENABLE',
      {},
      language
    );
    const newArray = array.map((row) => {
      row.status =
        row.status?.toLocaleLowerCase() === 'enabled'
          ? enableStatus
          : disableStatus;
      return row;
    });
    return newArray;
  }

  getOpaData() {
    return this.opaData;
  }

  addOpaRowActionsToData(rows: any) {
    if (!rows) {
      return rows;
    }
    const language = this.translocoService.getActiveLang();
    const disableStatus = this.translocoService.translate(
      'APIKEYS_FILE.FILTER_TABLE.FILTER_STATUS_DISABLE',
      {},
      language
    );
    const enableStatus = this.translocoService.translate(
      'APIKEYS_FILE.FILTER_TABLE.FILTER_STATUS_ENABLE',
      {},
      language
    );
    const newRows = rows.map((row: any) => {
      const opaActions = [
        {
          key: 'delete',
          disabled: false
        },
        {
          key: 'disable',
          disabled: row.status === disableStatus
        },
        {
          key: 'enable',
          disabled: row.status === enableStatus
        }
      ];
      row.rowActions = [...opaActions];
      return row;
    });
    return newRows;
  }

  cloneObj(obj: any) {
    if (!obj) return obj;
    const clone = JSON.parse(JSON.stringify(obj));
    return clone;
  }
}

type FiltersType = {
  Values: any;
  Filter: string;
  LikeOperation: boolean;
};
