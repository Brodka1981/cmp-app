import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

@Component({
  selector: 'input-chosen',
  templateUrl: './input-chosen.component.html',
  styleUrls: ['./input-chosen.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class InputChosenComponent {
  @Input() options: any;
  @Input() choise: any = 'button';
  @Input() placeholder: any = '';
  @Input() isDisabled: boolean = false;
  @Input() multiple: boolean = true;
  @Input() selectAll: any = false;
  @Input() selectAllLabel: any = false;
  @Input() state: any = 'default';
  @Input() chosenFieldType: any;
  @Input() clearInput: boolean = true;
  @Input() selected: any;
  @Input() id: any;
  @Output() aruchange = new EventEmitter();

  emitchange(event: any) {
    this.aruchange.emit(event);
    console.log('[aruchange]', event);
  }
}
