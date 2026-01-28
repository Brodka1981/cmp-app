import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {TranslocoTrimUppercasePipe} from '../../core/pipe/transloco-trimuppercase.pipe';

@Component({
  selector: 'aru-state',
  templateUrl: './state.component.html',
  styleUrls: ['./state.component.scss'],
  imports: [TranslocoModule, TranslocoTrimUppercasePipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class StateComponent {
  @Input() translate = true;
  @Input() crowdinBase: string;
  @Input() skin = 'default';
  @Input() text = '';
}
