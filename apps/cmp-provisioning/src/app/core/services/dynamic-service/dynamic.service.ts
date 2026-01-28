import {Injectable, inject} from '@angular/core';
import {Observable} from 'rxjs/internal/Observable';
import {Configuration, HttpBaseService} from 'shared-lib';
@Injectable({
  providedIn: 'root'
})
export class DynamicService {
  private http = inject(HttpBaseService);

  dynamicAction(
    microService: string,
    httpMethod: string,
    url: string,
    loader = true,
    data = {},
    params?: {}
  ): Observable<any> {
    let service;
    Object.entries(Configuration).find(([key, value]) => {
      if (key.toLowerCase().startsWith(microService)) {
        service = value;
        return true;
      }
      return false;
    });
    return this.http.request(
      httpMethod,
      `${service}${url}`,
      loader,
      false,
      data,
      params
    );
  }
}
