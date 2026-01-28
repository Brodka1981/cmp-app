import {ErrorHandler, Injectable, Injector, inject} from '@angular/core';
import {ToastService} from '../services/toast/toast.service';
import {ToastLevelEnum} from './enums/toast.enum';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly injector = inject<Injector>(Injector);

  private get toastService() {
    return this.injector.get(ToastService);
  }

  handleError(error: any) {
    this.toastService.showToast(error.message, ToastLevelEnum.Danger);
  }
}
