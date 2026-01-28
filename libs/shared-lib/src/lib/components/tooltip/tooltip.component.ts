import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';

@Component({
  selector: 'aru-tooltip-custom',
  templateUrl: './tooltip.component.html',
  styleUrls: ['./tooltip.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TooltipComponent {
  @Input() forId: string = '';
  @Input() trigger = 'mouseenter';
  @Input() placement = 'auto';
}
