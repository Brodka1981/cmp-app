import {NgClass} from '@angular/common';
import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';

@Component({
  selector: 'aru-badge-custom',
  templateUrl: './badge-custom.component.html',
  styleUrls: ['./badge-custom.component.scss'],
  imports: [NgClass],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class BadgeCustomComponent {
  // bgColortype:
  // bg-primary
  // bg-success
  // bg-danger
  // bg-warning
  // bg-info
  // bg-light
  // bg-dark

  //customColor:
  // bg-green-gradient

  @Input() bgColor: string;
  @Input() text: string;

  constructor() {
    this.bgColor = '';
    this.text = '';
  }
}
