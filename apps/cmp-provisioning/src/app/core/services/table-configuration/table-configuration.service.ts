import {Injectable, inject} from '@angular/core';
import {HttpResponse} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Urls} from '../urls';
import {HttpBaseService} from 'shared-lib';

@Injectable({
  providedIn: 'root'
})
export class TableConfigurationService {
  private http = inject(HttpBaseService);

  getTableConfigurationById(id: string): Observable<HttpResponse<any>> {
    const url = `${Urls().TABLE_CONFIGURATION_SERVICE.getTableConfigurationById(
      id
    )}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  // getTableConfigurationProjectById(id: string): Observable<HttpResponse<any>> {
  //   const url = `${Urls().PROJECT_SERVICE.getTableConfigurationProjectById(
  //     id
  //   )}`;
  //   return this.http.getObserve(url, {observe: 'response'});
  // }
}
