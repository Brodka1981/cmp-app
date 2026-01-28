import {NgClass} from '@angular/common';
import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {CurrencyFormatPipe} from '../../../../core/pipe/currencyFormat.pipe';
import {PricingEnum} from '../enum/cart.enum';

@Component({
  selector: 'cmp-cart-summary',
  templateUrl: './cart-summary.component.html',
  styleUrls: ['./cart-summary.component.scss'],
  imports: [TranslocoModule, NgClass, CurrencyFormatPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpCartSummaryComponent {
  // --SET DEFAULT PROVISIONING--
  @Input() defaultSummaryProvisioning: boolean = false;
  @Input() show: boolean = false;
  @Input() unpay: boolean = false;
  @Input() onEdit: boolean = false;
  //-----------------------------

  @Input() data: any;

  readonly pricingOrder = PricingEnum;
}
