import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';
import {ContentPrice} from '../../models/price.model';

@Component({
  selector: 'aru-price-custom',
  templateUrl: './price.component.html',
  styleUrls: ['./price.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PriceComponent {
  @Input() contentStart?: ContentPrice;
  @Input() contentCenter?: ContentPrice;
  @Input() contentEnd?: ContentPrice;
  @Input() align: 'start' | 'center' | 'end' = 'start';
}
