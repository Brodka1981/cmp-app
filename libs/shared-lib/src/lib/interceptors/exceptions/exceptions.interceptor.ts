import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import {Router} from '@angular/router';
import {EMPTY, Observable, throwError} from 'rxjs';
import {catchError} from 'rxjs/operators';
import {ToastLevelEnum} from '../../core/enums/toast.enum';
import {ToastService} from '../../services/toast/toast.service';

/* Inserire nel customErrorEnum tutte le eccezioni per la quale non si vuole il toastMessage
   e per la quale si vuole gestire l'errore sotto il catch della singola chiamata */
export enum CustomErrorEnum {
  consumptions = 'consumptions-error'
}

const USER_NOT_FOUND = 'User.Profile.NotFound';

@Injectable({
  providedIn: 'root'
})
export class ExceptionsInterceptor implements HttpInterceptor {
  private toastService = inject(ToastService);
  private router = inject(Router);

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((err: HttpErrorResponse) => {
        if (Object.values(CustomErrorEnum).includes(err?.error?.type)) {
          return throwError(() => err);
        }
        //Table
        if (request?.params.get('limit') && request?.params.get('offset')) {
          if (err.status === 400)
            this.toastService.showToast(
              'SHELL_FILE.FILTER_TABLE.INVALID_FILTER_INPUT',
              ToastLevelEnum.Danger
            );
          else
            this.toastService.showToast(
              err.error.detail ?? err.error?.title,
              ToastLevelEnum.Danger
            );
          return throwError(() => err);
        }
        if (err.status === 404) {
          if (
            request.url.includes('i18n') ||
            request.url.includes('translateservice') ||
            (request.url.includes('seca/apikey') && request.method === 'GET')
          ) {
            return throwError(() => err);
          }
          if (err.error?.title !== USER_NOT_FOUND) {
            this.toastService.showToast(
              err.error.detail ?? err.error?.title,
              ToastLevelEnum.Danger
            );
            return EMPTY;
          }
          return throwError(() => err);
        } else if (request.url.includes('dashboardservice')) {
          return throwError(() => err);
        } else if (
          request.url.includes('dbaas/projects') &&
          request.url.includes('databases') &&
          err.status === 400
        ) {
          let error =
            (err?.error?.errors &&
              err?.error?.errors[0] &&
              (err?.error?.errors[0]?.errorLabel ||
                err?.error?.errors[0]?.errorMessage)) ||
            '';
          this.toastService.showToast(error, ToastLevelEnum.Danger);
          return throwError(() => err);
        } else if (
          err.status !== 400 &&
          err.status !== 401 &&
          err.status !== 403
        ) {
          this.toastService.showToast(
            err.error?.detail ?? err.error?.title,
            ToastLevelEnum.Danger
          );
          return EMPTY;
        } else {
          return throwError(() => err);
        }
      })
    );
  }
}
