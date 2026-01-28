import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';

@Component({
  selector: 'aru-input-wrap-custom',
  templateUrl: './input-wrap.component.html',
  styleUrls: ['./input-wrap.component.scss'],
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class InputWrapComponent {
  @Input() header: any;
}
