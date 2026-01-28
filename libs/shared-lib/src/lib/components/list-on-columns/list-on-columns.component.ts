import {NgClass} from '@angular/common';
import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {CurrencyFormatPipe} from '../../core/pipe/currencyFormat.pipe';

@Component({
  selector: 'list-on-columns',
  templateUrl: './list-on-columns.component.html',
  styleUrls: ['./list-on-columns.component.scss'],
  imports: [TranslocoModule, NgClass, CurrencyFormatPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ListOnColumnsComponent {
  @Input() leftTextPrefix: any = null;
  @Input() leftText: any = null;
  @Input() leftTextSuffix: any = null;

  @Input() rightTextPrefix: any = null;
  @Input() rightText: any = null;
  @Input() rightTextSuffix: any = null;

  @Input() minDigitsPriceLeftPrefix: number | undefined;
  @Input() minDigitsPriceLeft: number | undefined;
  @Input() minDigitsPriceLeftSuffix: number | undefined;

  @Input() maxDigitsPriceLeftPrefix: number | undefined;
  @Input() maxDigitsPriceLeft: number | undefined;
  @Input() maxDigitsPriceLeftSuffix: number | undefined;

  @Input() minDigitsPriceRightPrefix: number | undefined;
  @Input() minDigitsPriceRight: number | undefined;
  @Input() minDigitsPriceRightSuffix: number | undefined;

  @Input() maxDigitsPriceRightPrefix: number | undefined;
  @Input() maxDigitsPriceRight: number | undefined;
  @Input() maxDigitsPriceRightSuffix: number | undefined;

  @Input() leftCurrency: string | undefined;
  @Input() rightCurrency: string | undefined;

  @Input() colorLeft: any = null;
  @Input() colorRight: any = null;

  @Input() leftTextWeigh: any = null;
  @Input() rightTextWeigh: any = null;

  @Input() leftPrefixSeparator: any = null;
  @Input() leftSuffixSeparator: any = null;
  @Input() rightPrefixSeparator: any = null;
  @Input() rightSuffixSeparator: any = null;

  @Input() title = '';
  @Input() text = '';
  @Input() labelTag = null;
  @Input() separatorButtons = null;
  @Input() tagSkin = null;
  @Input() disabledCheckbox = null;
  @Input() indeterminateCheckbox = null;
  @Input() hasCheckbox = false;
  @Input() buttons = [];
  @Input() hasButtons = false;
  @Input() cost = null;
  @Input() hasTag = false;

  constructor() {}
}
