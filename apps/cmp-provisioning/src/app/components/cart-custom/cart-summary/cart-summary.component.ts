import {NgClass} from '@angular/common';
import {Component, Input} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';
import {PricingEnum} from '../enum/cart.enum';

@Component({
  selector: 'aru-cart-summary',
  templateUrl: './cart-summary.component.html',
  styleUrls: ['./cart-summary.component.scss'],
  imports: [TranslocoModule, NgClass, SharedLibModule]
})
export class CartSummaryComponent {
  @Input() show: boolean = false;
  @Input() data: any;
  @Input() unpay: boolean = false;
  @Input() onEdit: boolean = false;

  readonly pricingOrder = PricingEnum;
}
