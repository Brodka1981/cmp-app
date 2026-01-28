import {Injectable, inject} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {ModalButtonGenerator} from '../../models/modal.models';
import {HttpBaseService} from '../http-base.service';
import {ModalService} from '../modal/modal.service';

@Injectable({
  providedIn: 'root'
})
export class OpaPolicyService {
  private _http = inject(HttpBaseService);
  private _modalService = inject(ModalService);

  private opaPolicySubject!: BehaviorSubject<any[]>;
  get $policy() {
    return this.opaPolicySubject;
  }
  constructor() {
    this.opaPolicySubject = new BehaviorSubject<any[]>([]);
  }

  setPolicy(policy: any[]) {
    this.opaPolicySubject.next(policy);
  }

  getPolicy(url: string): Observable<any> {
    return this._http.get(url, {}, true, true);
  }

  resetPolicy() {
    this.opaPolicySubject.next([]);
  }

  public showNotExecutableReason(opaFind: any) {
    if (opaFind.reasons && opaFind.reasons.length) {
      this._modalService.openInfo({
        header: 'SHELL_FILE.SHARED.LIMIT.CREATE.MODAL.TITLE',
        text:
          opaFind.reasons[0].label ??
          'SHELL_FILE.SHARED.LIMIT.CREATE.MODAL.DESCRIPTION',
        size: 'md',
        buttons: new ModalButtonGenerator().createPrimaryButton(
          'SHELL_FILE.SHARED.LIMIT.CREATE.MODAL.BUTTON',
          'cancel',
          () => {}
        )
      });
    } else {
      console.warn(
        'Action not executable - Missing reasons from back-end',
        opaFind
      );
    }
  }
}
