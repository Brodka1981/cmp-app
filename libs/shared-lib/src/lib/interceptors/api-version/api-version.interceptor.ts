import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';

@Injectable()
export class ApiVersionInterceptor implements HttpInterceptor {
  constructor() {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    let url = request.url;
    const searchParams = new URLSearchParams(url);
    const apiVersion = searchParams.get('api-version');
    const newReq = request.clone({
      params:
        apiVersion || url.includes('api-version')
          ? request.params
          : url.indexOf('/web/') != -1 || url.indexOf('/providers/') != -1
          ? request.params.append('api-version', '1.0')
          : request.params
    });

    return next.handle(newReq);
  }
}
