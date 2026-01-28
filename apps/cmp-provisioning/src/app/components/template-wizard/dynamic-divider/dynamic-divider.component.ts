import {Component, Input} from '@angular/core';

@Component({
  selector: 'aru-dynamic-divider',
  standalone: false,
  templateUrl: './dynamic-divider.component.html',
  styleUrls: ['./dynamic-divider.component.scss']
})
export class DynamicDividerComponent {
  @Input() index?: number;
  @Input() fieldset: any;
}
