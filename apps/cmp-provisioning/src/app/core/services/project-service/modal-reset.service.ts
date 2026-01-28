import {Injectable, Injector, inject} from '@angular/core';
import {Observable, Subject} from 'rxjs';

@Injectable()
export class ModalResetService {
  private injector = inject(Injector);

  private onClose!: Subject<boolean>;

  setCurrentMessageNotification() {
    this.onClose.next(true);
  }

  getCurrentNotificationMessageSubject(): Observable<any> {
    return this.onClose.asObservable();
  }
}
