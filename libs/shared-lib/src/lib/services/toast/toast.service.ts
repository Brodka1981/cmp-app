import {Injectable, inject} from '@angular/core';
import {NavigationStart, Router} from '@angular/router';
import {TranslocoService} from '@ngneat/transloco';
import {ToastLevelEnum} from '../../core/enums/toast.enum';
import {AruToast} from '@morningstar/morningstar/elements';
import {GoogleTagManagerService} from '../google-tag-manager/google-tag-manager.service';
import {GtmEvent, GtmType} from '../../core/enums/google-tag-manager.enum';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private router = inject(Router);
  private translocoService = inject(TranslocoService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  private toastList: any[] = [];

  constructor() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.closeAll();
      }
    });
  }

  showToast(
    message: string,
    type: ToastLevelEnum,
    ghostButtonText = '',
    ghostButtonHref = ''
  ) {
    const toast = Object.assign(document.createElement('aru-toast'), {
      skin: type,
      symbol: type,
      message: this.translocoService.translate(message),
      ghostButtonText: ghostButtonText,
      ghostButtonHref: ghostButtonHref,
      isVertical: false,
      isClosable: true,
      alignX: 'start',
      alignY: 'end',
      countdown: 10000
    });
    (toast as AruToast).toast();
    this.toastList.push(toast);
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.SiteMessage,
      type: GtmType[type],
      description: message
    });
  }

  closeAll() {
    if (this.toastList.length > 0) {
      this.toastList.forEach((value) => value.close());
    }
    this.toastList = [];
  }
}
