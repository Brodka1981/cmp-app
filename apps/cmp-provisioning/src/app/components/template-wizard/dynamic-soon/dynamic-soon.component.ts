import {Component, Input} from '@angular/core';

@Component({
  selector: 'aru-dynamic-soon',
  templateUrl: './dynamic-soon.component.html',
  styleUrls: ['./dynamic-soon.component.scss'],
  standalone: false
})
export class DynamicSoonComponent {
  @Input() fieldset: any;
}
