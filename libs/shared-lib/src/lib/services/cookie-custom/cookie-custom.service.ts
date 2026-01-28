import {Injectable, inject} from '@angular/core';
import {CookieService} from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class CookieCustomService {
  private cookieService = inject(CookieService);

  getCookie(key: string) {
    return this.cookieService.get(key);
  }
}
