import {Injectable, inject} from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import {Observable} from 'rxjs';
import {CookieCustomService} from '../../services/cookie-custom/cookie-custom.service';
import {LanguagesService} from "../../services/languages/languages.service";

const XSRF_TOKEN = 'XSRF-TOKEN';

@Injectable()
export class HttpRequestInterceptor implements HttpInterceptor {
  private cookieCustomService = inject(CookieCustomService);
  private languagesService = inject(LanguagesService);

  xsrf_token = '';
  language = '';
  constructor() {
    this.xsrf_token = this.cookieCustomService.getCookie(XSRF_TOKEN);
  }

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    this.language = this.languagesService.currentLangCode;
    request = request.clone({
      headers: request.headers
        .set('X-XSRF-TOKEN', `${this.xsrf_token}`)
        .set('LANGUAGE', `${this.language}`),
    });
    return next.handle(request);
  }
}
