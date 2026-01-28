import {Injectable, inject} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpBaseService, WebPageInfo} from 'shared-lib';
import {Menu} from '../../models/menu.model';
import {Urls} from '../urls';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private http = inject(HttpBaseService);

  subMenu: Menu[] = [];

  getTemplatesList(): Observable<Menu[]> {
    return this.http.get<Menu[]>(Urls().CATALOGUE_SERVICE.menu, {}, false);
  }

  getApiWhitelist(): Observable<Menu[]> {
    return this.http.get<Menu[]>(Urls().PROFILE_SERVICE.apiWhiteList);
  }

  getWebPageInfo(): Observable<WebPageInfo> {
    return this.http.get<WebPageInfo>(
      Urls().DASHBOARD_SERVICE.webpageInfo,
      {},
      false
    );
  }
}
