import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  Output
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';

@Component({
  selector: 'aru-radio-button-custom',
  templateUrl: './radio-button.component.html',
  styleUrls: ['./radio-button.component.scss'],
  imports: [TranslocoModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class RadioButtonComponent {
  @Input() id: any;
  @Input() data: any;
  @Input() readTransloco: any;
  @Output() handleRadioSelected = new EventEmitter();

  selectItems(item: any) {
    item.checked = true;
    this.handleRadioSelected.emit(item);
  }
}
