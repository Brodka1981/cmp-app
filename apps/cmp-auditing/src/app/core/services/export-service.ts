import { HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpBaseService } from 'shared-lib';
import { ActiveServices } from '../model/common.modesl';
import { Urls } from './urls';

@Injectable({
  providedIn: 'root'
})


export class ExportService {
  private http = inject(HttpBaseService);

  activeServices: ActiveServices[] = [];
  vpcList: string[];
  logDetail: any;

  // getLegacyServices(filters: any): Observable<any> {
  //   const url = `${Urls().MONITORING_SERVICE.getAlerts(
  //     '*'
  //   )}?${filters}&api-version=1.0`;
  //   return this.http.getObserve(url, {observe: 'response'});
  // }

  // getNewCMPActiveServices(): Observable<any> {
  //   const url = `${
  //     Urls().BILLING_SERVICE.getBilling
  //   }/services?active=true&api-version=1.0`;
  //   return this.http.getObserve(url, {observe: 'response'});
  // }

  // getTypologyOptions(): Observable<HttpResponse<any>> {
  //   let url = `${Urls().CATALOGUE_SERVICE.getTypology}`;
  //   return this.http.getObserve(url, {observe: 'response'});
  // }

  getActiveServices(): Observable<any> {
    let url = `${Urls().AUDITING_SERVICE.getServices}?api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getStorages(): Observable<HttpResponse<any>> {
    let url = `${Urls().AUDITING_SERVICE.getStorage}?api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getConfiguration(): Observable<HttpResponse<any>> {
    let url = `${
      Urls().AUDITING_SERVICE.configuration
    }?credential=true&api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  editConfiguration(obj: any, id: string) {
    const url = `${
      Urls().AUDITING_SERVICE.configuration
    }/${id}?credential=true&api-version=1.0`;
    return this.http.put(url, obj);
  }

  deleteConfiguration(id: string) {
    return this.http.delete(
      `${Urls().AUDITING_SERVICE.configuration}/${id}?api-version=1.0`
    );
  }

  setConfiguration(obj: any) {
    const url = `${
      Urls().AUDITING_SERVICE.configuration
    }?credential=true&api-version=1.0`;
    return this.http.post(url, obj);
  }

  getResourcePath(resourceId: any, location?: string) {
    let url = '';
    let resource = this.activeServices.find((item: ActiveServices) =>
      item.services.find((el) => el.id == resourceId)
    );

    if (resource) {
      if (resource.typologyCMPId == 'volume') {
        let typology = 'blockStorage';
        url = `/provisioning/deployments/category/${resource.categoryId}/typology/${typology}/deployment/${location}/typology-child/${resource.typologyCMPId}/deployment-child/${resource.id}`;
      } else if (resource.parentId) {
        url = `/provisioning/deployments/category/${resource.categoryId}/typology/${resource.typologyParentId}/deployment/${resource.parentId}/typology-child/${resource.typologyCMPId}/deployment-child/${resourceId}`;
      } else {
        url = `/provisioning/deployments/category/${resource.categoryId}/typology/${resource.typologyCMPId}/deployment/${resourceId}`;
      }
    }
    return url;
  }
}
