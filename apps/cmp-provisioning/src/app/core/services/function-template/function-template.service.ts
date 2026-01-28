import {Injectable, inject} from '@angular/core';
import {HttpBaseService} from 'shared-lib';
import {Urls} from '../urls';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FunctionTemplateService {
  private http = inject(HttpBaseService);

  getFunctionTemplate(id: string): Observable<any> {
    const url = `${Urls().FUNCTION_TEMPLATE__SERVICE.getFunctionTemplate(id)}`;
    return this.http.get(url);
  }
}
