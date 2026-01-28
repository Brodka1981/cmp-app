import {
  MODAL_DATA,
  ModalButtonInterface,
  ModalRef,
  ModalService
} from 'shared-lib';
import {Component, inject} from '@angular/core';

@Component({
  selector: 'cmp-modal-test',
  templateUrl: './modal-test.component.html',
  providers: [],
  standalone: false
})
export class ModalTestComponent {
  private _modalRef = inject(ModalRef);
  data = inject(MODAL_DATA);

  private click = (): void => {
    console.log('click');
    this._modalRef.close('valore di ritorno dalla modale');
  };

  public buttons: ModalButtonInterface[] = [
    {
      id: '1',
      callback: this.click,
      text: 'MONITORING_FILE.MONITORING.TITLE'
    }
  ];
  public close = (): void => {
    this._modalRef.close();
  };
}
