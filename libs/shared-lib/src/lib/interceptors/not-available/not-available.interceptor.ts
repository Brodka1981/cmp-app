import {
  HttpContextToken,
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import {EMPTY, Observable} from 'rxjs';
import {catchError} from 'rxjs/operators';
import {Router} from '@angular/router';

const IS_NOT_AVAILABLE = new HttpContextToken<boolean>(() => false);

export function loadingNotAvailableValue() {
  return {key: IS_NOT_AVAILABLE, value: true};
}

@Injectable()
export class NotAvailableInterceptor implements HttpInterceptor {
  private router = inject(Router);

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    if (request.context.get(IS_NOT_AVAILABLE)) {
      return next.handle(request).pipe(
        catchError((err: HttpErrorResponse) => {
          console.log(
            'REDIRECT IS_NOT_AVAILABLE',
            request.url,
            request.context.get(IS_NOT_AVAILABLE)
          );
          this.router.navigate(['/not-available']);
          return EMPTY;
        })
      );
    } else {
      return next.handle(request);
    }
  }
}
