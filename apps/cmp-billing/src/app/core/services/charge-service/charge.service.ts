import {HttpResponse} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {Filter, HttpBaseService} from 'shared-lib';
import {Charge} from '../../../views/consumption/charge-container/model/charge.model';
import {ActiveServices} from '../../model/common.model';
import {Urls} from '../urls';

@Injectable({
  providedIn: 'root'
})
export class ChargeService {
  private http = inject(HttpBaseService);

  countBillSubj: BehaviorSubject<any>;
  selectedCharge: Charge;
  dataSection: string;
  activeServices: ActiveServices[];

  constructor() {
    this.countBillSubj = new BehaviorSubject('');
  }

  getCharges(filters: any): Observable<HttpResponse<any>> {
    const url = `${
      Urls().BILLING_SERVICE.getCharges
    }?${filters}&api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getSingleCharges(
    id: string,
    chargeData: string,
    category: string
  ): Observable<HttpResponse<any>> {
    const url = `${
      Urls().BILLING_SERVICE.getCharges
    }?projection=table&api-version=1.0&limit=8&filter=chargeData:between(%5B%22${chargeData.replace(
      '+',
      '%2B'
    )}%22,%22${chargeData.replace(
      '+',
      '%2B'
    )}%22%5D)&filter=category:eq(%22${category}%22)&offset=0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getChargesFilterValues(): Observable<any> {
    let tmp = [
      {field: 'projectionType', value: 'table'},
      {field: 'projectionFilter', value: 'main'}
    ];
    let filters = 'filters=' + encodeURIComponent(JSON.stringify(tmp));
    filters += '&orders=%5B%5D&limit=50&offset=0';
    const url = `${
      Urls().BILLING_SERVICE.getCharges
    }?${filters}&api-version=1.0`;
    return this.http.get(url);
  }

  getChargesGraphValues(filters: any): Observable<any> {
    let endDateParam = filters.find((item: Filter) => item.field == 'endDate');
    if (endDateParam) filters.splice(filters.indexOf(endDateParam), 1);
    let startDateParam = filters.find(
      (item: Filter) => item.field == 'startDate'
    );
    if (startDateParam) filters.splice(filters.indexOf(startDateParam), 1);
    filters = 'filters=' + encodeURIComponent(JSON.stringify(filters));
    filters += '&orders=%5B%5D&limit=50&offset=0';
    let url = '';
    if (startDateParam) {
      url = `${
        Urls().BILLING_SERVICE.getChargesGraph
      }?startDate=${encodeURIComponent(
        startDateParam.value as string
      )}&endDate=${encodeURIComponent(
        endDateParam.value as string
      )}&${filters}&api-version=1.0`;
    } else {
      url = `${
        Urls().BILLING_SERVICE.getChargesGraph
      }?${filters}&api-version=1.0`;
    }
    return this.http.get(url, {}, false);
  }

  getChargesGraphFilterValues(timeZone: any): Observable<any> {
    let tmp = [
      {field: 'projectionType', value: 'graph'},
      {field: 'projectionFilter', value: 'main'}
    ];
    let filters = 'filters=' + encodeURIComponent(JSON.stringify(tmp));
    filters += '&orders=%5B%5D&limit=50&offset=0';
    const url = `${
      Urls().BILLING_SERVICE.getChargesGraph
    }?${filters}&api-version=1.0`;
    return this.http.get(url, {}, false);
  }

  getNewCMPActiveServices(): Observable<any> {
    const url = `${
      Urls().BILLING_SERVICE.getBilling
    }/services?active=true&api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getUserChargesDetail(
    filters: any,
    timezone: any
  ): Observable<HttpResponse<any>> {
    const url = `${
      Urls().BILLING_SERVICE.getCharges
    }?${filters}&api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getChargesDetailFilterValues(filters: any): Observable<any> {
    const url = `${
      Urls().BILLING_SERVICE.getCharges
    }?${filters}&api-version=1.0`;
    return this.http.get(url);
  }

  downloadDynamicExcelServices(data: any, timeZone: any) {
    const u = `${
      Urls().BILLING_SERVICE.exportToExcel
    }?exportRequest=${data}&timeZone=${timeZone}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  downloadDynamicExcelChargeDetail(
    data: any,
    timeZone: any,
    name: any,
    category: any,
    chargeDate: any
  ) {
    const u = `${
      Urls().BILLING_SERVICE.exportToExcel
    }?exportRequest=${data}&timeZone=${timeZone}&name=${name}&category=${category}&dateCharge=${chargeDate}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  downloadChart(filters: any) {
    let tmp = 'api-version=1.0';
    filters.forEach((item: Filter) => {
      if (item.field == 'startDate' || item.field == 'endDate') {
        tmp +=
          '&' + item.field + '=' + encodeURIComponent(item.value as string);
      } else if (item.field == 'Products') {
        tmp +=
          '&' +
          item.field +
          '=' +
          encodeURIComponent('[') +
          (item.value as string).substring(
            1,
            (item.value as string).length - 1
          ) +
          encodeURIComponent(']');
      } else if (
        item.field != 'projectionType' &&
        item.field != 'projectionFilter'
      ) {
        tmp += '&' + item.field + '=' + item.value;
      }
    });
    const u = `${Urls().BILLING_SERVICE.exportChart}?${tmp}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  getProjectCharges(
    projectId: string,
    filters: any
  ): Observable<HttpResponse<any>> {
    const url = `${
      Urls().BILLING_SERVICE.getCharges
    }?${filters}&api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getProjectChargesGraphValues(
    projectId: string,
    filters: any
  ): Observable<any> {
    let endDateParam = filters.find((item: Filter) => item.field == 'endDate');
    if (endDateParam) filters.splice(filters.indexOf(endDateParam), 1);
    let startDateParam = filters.find(
      (item: Filter) => item.field == 'startDate'
    );
    if (startDateParam) filters.splice(filters.indexOf(startDateParam), 1);
    filters.push({field: 'project', value: projectId});
    filters = 'filters=' + encodeURIComponent(JSON.stringify(filters));
    filters += '&orders=%5B%5D&limit=50&offset=0';
    let url = '';
    if (startDateParam) {
      url = `${
        Urls().BILLING_SERVICE.getChargesGraph
      }?startDate=${encodeURIComponent(
        startDateParam.value as string
      )}&endDate=${encodeURIComponent(
        endDateParam.value as string
      )}&${filters}&api-version=1.0`;
    } else {
      url = `${
        Urls().BILLING_SERVICE.getChargesGraph
      }?${filters}&api-version=1.0`;
    }
    return this.http.get(url, {}, false);
  }

  getProjectChargesGraphFilterValues(
    projectId: string,
    timeZone: any
  ): Observable<any> {
    let tmp = [
      {field: 'projectionType', value: 'graph'},
      {field: 'projectionFilter', value: 'main'},
      {field: 'project', value: projectId}
    ];
    let filters = 'filters=' + encodeURIComponent(JSON.stringify(tmp));
    filters += '&orders=%5B%5D&limit=50&offset=0';
    const url = `${
      Urls().BILLING_SERVICE.getChargesGraph
    }?${filters}&api-version=1.0`;

    return this.http.get(url, {}, false);
  }

  getProjectChargesFilterValues(projectId: string): Observable<any> {
    let tmp = [
      {field: 'projectionType', value: 'table'},
      {field: 'projectionFilter', value: 'main'},
      {field: 'project', value: projectId}
    ];
    let filters = 'filters=' + encodeURIComponent(JSON.stringify(tmp));
    filters += '&orders=%5B%5D&limit=50&offset=0';
    const url = `${
      Urls().BILLING_SERVICE.getCharges
    }?${filters}&api-version=1.0`;
    return this.http.get(url);
  }

  getProjectChargesDetail(
    projectId: string,
    filters: any,
    timezone: any
  ): Observable<HttpResponse<any>> {
    const url = `${
      Urls().BILLING_SERVICE.getCharges
    }?${filters}&api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getProjectChargesDetailFilterValues(
    projectId: string,
    filters: any
  ): Observable<any> {
    const url = `${
      Urls().BILLING_SERVICE.getCharges
    }?${filters}&api-version=1.0`;
    return this.http.get(url);
  }

  downloadDynamicExcelProjectServices(
    data: any,
    timeZone: any,
    projectId: string
  ) {
    const u = `${Urls().BILLING_SERVICE.exportProjectToExcel(
      projectId
    )}?exportRequest=${data}&timeZone=${timeZone}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  downloadDynamicExcelProjectChargeDetail(
    data: any,
    timeZone: any,
    name: any,
    category: any,
    chargeDate: any,
    projectId: string
  ) {
    const u = `${Urls().BILLING_SERVICE.exportProjectToExcel(
      projectId
    )}?exportRequest=${data}&timeZone=${timeZone}&name=${name}&category=${category}&dateCharge=${chargeDate}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  downloadProjectChart(projectId: string, filters: any) {
    const u = `${Urls().BILLING_SERVICE.exportProjectChart(
      projectId
    )}?${filters}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  getResourcePath(resourceId: any, location?: string) {
    let url = '';
    let resource = this.activeServices.find(
      (item: ActiveServices) => item.id == resourceId
    );

    if (resource) {
      if(resource.parentId){
        if (resource.typologyId == 'volume')
          url = `/provisioning/deployments/category/${resource.category.id}/typology/blockStorage/deployment/${location}/typology-child/${resource.typology}/deployment-child/${resource.id}`
        else
          url = `/provisioning/deployments/category/${resource.category.id}/typology/${resource.parentTypology}/deployment/${resource.parentId}/typology-child/${resource.typology}/deployment-child/${resource.id}`
      }else if(resource.typologyId == 'volume')
        url = `/provisioning/deployments/category/${resource.category.id}/typology/blockStorage/deployment/${location}/typology-child/${resource.typology}/deployment-child/${resource.id}`
      else
        url = `/provisioning/deployments/category/${resource.category.id}/typology/${resource.typology}/deployment/${resource.id}`;
    }
    return url;
  }
}
