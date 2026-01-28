import {Injectable, inject} from '@angular/core';
import {HttpBaseService} from 'shared-lib';
import {Observable, filter} from 'rxjs';
import {HttpResponse} from '@angular/common/http';
import {Urls} from '../urls';
import {
  Filters,
  Response
} from '../../../views/resource-container/resource-container/model/eventsType';
import {MfeData} from '../../../views/resource-container/resource-container/model/mfeDataType';
import {Filter} from '../../../views/resource-container/resource-container/resource-list/model/tableType';

@Injectable({
  providedIn: 'root'
})
export class OperationService {
  private http = inject(HttpBaseService);

  data: MfeData;

  getOperations(filters: any): Observable<HttpResponse<Response>> {
    let url = '';
    url = `${Urls().AUDITING_SERVICE.getEvents}?${filters}&api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getEventsFilter(oerationsType: string): Observable<Filters> {
    const url = `${
      Urls().AUDITING_SERVICE.getEventsFilter
    }?operationsType=${oerationsType}&api-version=1.0`;
    return this.http.get(url);
  }

  getEventById(id: string): Observable<any> {
    const url = `${Urls().AUDITING_SERVICE.getEvent}${id}?api-version=1.0`;
    return this.http.get(url);
  }

  downloadDynamicExcelOperations(
    data: any,
    timeZone: any,
    operationType: string
  ) {
    const u = `${
      Urls().AUDITING_SERVICE.exportToExcel
    }?exportRequest=${data}&timeZone=${timeZone}&operationType=${operationType}&api-version=1.0`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  getLogs(filters: any): Observable<HttpResponse<Response>> {
    let url = '';
    url = `${Urls().AUDITING_SERVICE.getEventsMfe}?${filters}&api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getLogsFilter(dataSection: string, resourceId?: string): Observable<Filters> {
    let url = `${
      Urls().AUDITING_SERVICE.getEventsFilterMfe
    }?resource=${dataSection}`;
    if (resourceId) {
      url += `&resourceId=${resourceId}`;
    }
    url += `&api-version=1.0`;
    return this.http.get(url);
  }

  downloadDynamicExcelLogs(
    deploymentId: any,
    data: any,
    timeZone: any,
    dataSection: string
  ) {
    const u = `${
      Urls().AUDITING_SERVICE.exportToExcel
    }${deploymentId}?exportRequest=${data}&timeZone=${timeZone}&source=${dataSection}&api-version=1.0`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  setQueryFilters(page: number, limit: number, filterData: any, old?: boolean) {
    //DA ELIMINARE
    let filters = '';
    if (filterData.startDate) {
      filters +=
        '&filter=timestamp:between(' +
        encodeURIComponent('["' + filterData.startDate) +
        '","' +
        encodeURIComponent(filterData.endDate + '"]') +
        ')';
    }
    filterData.filters.forEach((element: any) => {
      filters += '&filter=' + element.Filter + ':eq("' + element.Values + '")';
    });
    if (filterData.sorts.length) {
      filters +=
        '&sort="' +
        filterData.sorts[0].field +
        ':' +
        filterData.sorts[0].dir +
        '"';
    }
    if (filterData.search) {
      filters += '&fulltextsearch:eq("' + filterData.search + '")';
    }
    return `offset=${page}&limit=${limit}${filters}`;
  }
}
