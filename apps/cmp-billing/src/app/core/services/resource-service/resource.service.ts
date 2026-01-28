import {Injectable, inject} from '@angular/core';
import {HttpBaseService} from 'shared-lib';
import {Observable} from 'rxjs';
import {HttpResponse} from '@angular/common/http';
import {Urls} from '../urls';

@Injectable({
  providedIn: 'root'
})
export class ResourceService {
  private http = inject(HttpBaseService);

  // getServices(filters: any): Observable<HttpResponse<any>> {
  //   const url = `${
  //     Urls().BILLING_SERVICE.getServices
  //   }?${filters}&api-version=1.0`;
  //   return this.http.getObserve(url, {observe: 'response'});
  // }

  getServicesFilterValues(): Observable<any> {
    let tmp = [
      {field: 'projectionType', value: 'table'},
      {field: 'projectionFilter', value: 'main'}
    ];
    let filters = 'filters=' + encodeURIComponent(JSON.stringify(tmp));
    filters += '&orders=%5B%5D&limit=50&offset=0';
    const url = `${
      Urls().BILLING_SERVICE.getServices
    }?${filters}&api-version=1.0`;
    return this.http.get(url);
  }

  downloadDynamicExcelServices(data: any, timeZone: any, active: any) {
    const u = `${
      Urls().BILLING_SERVICE.exportToExcel
    }?exportRequest=${data}&timeZone=${timeZone}&attivo=${active}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  setQueryFilters(page: number, limit: number, filterData: any, old?: boolean) {
    const filters = encodeURIComponent(JSON.stringify(filterData.filters));
    const orders = encodeURIComponent(JSON.stringify(filterData.sorts));
    return `offset=${page}&limit=${limit}&orders=${orders}&filters=${filters}`;
  }
}
