import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  OnInit,
  Output
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';

@Component({
  selector: 'aru-button-group-custom',
  templateUrl: './button-group.component.html',
  styleUrls: ['./button-group.component.scss'],
  imports: [TranslocoModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ButtonGroupComponent implements OnInit {
  @Output() handleButtonGroupClick = new EventEmitter();
  @Input() buttons: any;
  @Input() readTransloco: string = '';
  @Input() buttonSkin: string = 'secondary';
  @Input() buttonKind: string = 'outline';
  @Input() borderRadius: any = 'xs';
  @Input() buttonKind2: string = 'ghost';
  @Input() selectedButtonIndex: number | null = 0;

  constructor() {}

  ngOnInit(): void {}

  indexSelected(value: Object) {
    console.log('pressed', value);
    this.handleButtonGroupClick.emit(value);
  }

  buttonSelected(value: number) {
    this.selectedButtonIndex = value;
  }
}
