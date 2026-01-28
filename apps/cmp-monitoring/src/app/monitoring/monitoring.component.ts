import {Component} from '@angular/core';
import {MfeData} from '../core/monitoringType';

@Component({
  selector: 'aru-cmp-monitoring',
  template: '<aru-cmp-monitoring-main [data]="data"></aru-cmp-monitoring-main>',
  standalone: false
})
export class MonitoringComponent {
  data: MfeData;
}
