import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {AlertComponent} from 'shared-lib';
import {Data} from '../../../mfeData';
import {ChargeChartContainerComponent} from './charge-chart-container/charge-chart-container.component';
import {ChargeListComponent} from './charge-list/charge-list.component';

@Component({
  selector: 'aru-billing-charge-container',
  templateUrl: './charge-container.component.html',
  styleUrls: ['./charge-container.component.scss'],
  imports: [
    TranslocoModule,
    AlertComponent,
    ChargeChartContainerComponent,
    ChargeListComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ChargeContainerComponent {
  @Input() data: Data;
}
