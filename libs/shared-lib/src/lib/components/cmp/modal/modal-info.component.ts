import {Component, CUSTOM_ELEMENTS_SCHEMA, inject} from '@angular/core';
import {size} from '@morningstar/morningstar/elements';
import {TranslocoModule} from '@ngneat/transloco';
import {TranslocoObjectPipe} from '../../../core/pipe/transloco-object.pipe';
import {
  MODAL_DATA,
  ModalInfoData,
  ModalRef
} from '../../../models/modal.models';

@Component({
  selector: 'cmp-modal-info',
  templateUrl: './modal-info.component.html',
  styleUrls: ['./modal-info.component.scss'],
  imports: [TranslocoModule, TranslocoObjectPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpModalInfoComponent {
  private _modalRef = inject(ModalRef);
  data = inject<ModalInfoData>(MODAL_DATA);

  size: size;

  constructor() {
    this.size = this.data.size || 'lg';
  }

  public get hasHeader(): boolean {
    return (this.data.header || '') !== '';
  }

  click = (event: any): void => {
    if (event.detail.id === 'cancel' || event.detail.id === 'confirm') {
      this._modalRef.close();
    }
  };

  public close = (): void => {
    this._modalRef.close();
  };
}
