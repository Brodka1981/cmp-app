import {
  HttpContext,
  HttpContextToken,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import {Observable} from 'rxjs';
import {finalize} from 'rxjs/operators';
import {LoaderService} from '../../services/loader/loader.service';

const IS_LOADER_ENABLED = new HttpContextToken<boolean>(() => false);

export function loadingIt() {
  return new HttpContext().set(IS_LOADER_ENABLED, true);
}

export function loadingItValue() {
  return {key: IS_LOADER_ENABLED, value: true};
}

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  private loaderService = inject(LoaderService);

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    if (request.context.get(IS_LOADER_ENABLED)) {
      const spinnerSubscription = this.loaderService.spinner$.subscribe();
      return next
        .handle(request)
        .pipe(finalize(() => spinnerSubscription.unsubscribe()));
    } else {
      return next.handle(request);
    }
  }
}
