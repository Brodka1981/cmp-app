import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import {Observable, catchError, throwError} from 'rxjs';
import {AuthenticationService} from '../../services/authentication/authentication.service';

@Injectable()
export class AuthenticatorInterceptor implements HttpInterceptor {
  private authenticationService = inject(AuthenticationService);

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((err) => {
        if (err.status === 401) {
          this.authenticationService.startLogin();
        }
        return throwError(() => err);
      })
    );
  }
}
