import {Injectable, inject} from '@angular/core';
import {Observable} from 'rxjs/internal/Observable';
import {HttpBaseService} from '../../../services/http-base.service';
import {Configuration} from '../../../models/configuration.models';

@Injectable({
  providedIn: 'root'
})
export class TableDynamicService {
  private _http = inject(HttpBaseService);

  getServiceConfiguration(microService: string) {
    let service;
    Object.entries(Configuration).find(([key, value]) => {
      if (key.toLowerCase().startsWith(microService)) {
        service = value;
        return true;
      }
      return false;
    });
    return service;
  }

  dynamicAction(
    microService: string,
    httpMethod: string,
    url: string,
    loader = true,
    data = {},
    params: any = {},
    header = {}
  ): Observable<any> {
    const service = this.getServiceConfiguration(microService);
    return this._http.request(
      httpMethod,
      `${service}${url}`,
      loader,
      false,
      data,
      params,
      header
    );
  }

  downloadFile(microService: string, url: string, params?: any) {
    const service = this.getServiceConfiguration(microService);
    try {
      let file = `${service}${url}`;
      if (params) {
        file += '?';
        Object.keys(params).forEach((key: any) => {
          file += `${key}=${params[key]}&`;
        });
      }
      window.open(file);
    } catch (e) {
      console.log('Error Download File:', e);
    }
  }
}
