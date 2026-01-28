import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  Output
} from '@angular/core';
import {size} from '@morningstar/morningstar/elements';
import {TranslocoModule} from '@ngneat/transloco';
import {ModalButtonInterface} from '../../../models/modal.models';

@Component({
  selector: 'cmp-modal',
  templateUrl: './modal.component.html',
  imports: [TranslocoModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpModalComponent {
  @Input() size: size = 'lg';
  @Input() header: string = '';
  @Input() buttons: ModalButtonInterface[] = [];
  @Output() onClose: EventEmitter<any> = new EventEmitter();
  public get hasFooter(): boolean {
    return this.buttons.length > 0;
  }

  public get hasHeader(): boolean {
    return (this.header || '') !== '';
  }

  public click = (event: any): void => {
    const button = this.buttons.find((f) => f.id == event.detail.id);
    if (button && button.callback) {
      button.callback();
    }
  };

  public close = (): void => {
    this.onClose.emit();
  };
}
