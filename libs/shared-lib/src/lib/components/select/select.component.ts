import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  Output
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {NgOptionComponent, NgSelectComponent} from '@ng-select/ng-select';
import {TranslocoModule} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';

@Component({
  selector: 'aru-select-custom',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  imports: [
    TranslocoModule,
    NgSelectComponent,
    FormsModule,
    RxReactiveFormsModule,
    NgOptionComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SelectComponent {
  @Input() options: any;
  @Input() valueSelected: any;
  @Input() clearable: any;
  @Input() searchable: any;
  @Input() placeholder: any;
  @Input() id: any;
  @Input() multiple = false;
  @Input() appendTo: any;
  @Input() readTransloco: any;
  @Input() crowdinBase: any;
  @Input() notFoundText = 'FILTER_TABLE.NO_ITEMS_FOUND';
  @Output() handleChange = new EventEmitter();

  change(event: any) {
    this.handleChange.emit(event);
  }

  getValueCrowdin(item: any) {
    return `${this.crowdinBase}.${item.name.toString().toUpperCase()}`;
  }
}
