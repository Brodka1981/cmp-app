import {Pipe, PipeTransform, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {LanguagesService} from '../../services/languages/languages.service';
import {Utils} from '../../utils';

@Pipe({
    name: 'currencyFormat',
    pure: false
})
export class CurrencyFormatPipe implements PipeTransform {
  private _languagesService = inject(LanguagesService);
  private _translocoService = inject(TranslocoService);

  transform(
    value: number,
    currency = 'EUR',
    minFractionDigitsValue = 5,
    maxFractionDigitsValue = 5
  ): string {
    if (value !== 0 && !Number(value)) return '';
    if (this._languagesService.currentLang)
      return Utils.CurrencyFormatUtils.format(
        value,
        this._languagesService.currentLang,
        this._translocoService,
        currency,
        minFractionDigitsValue,
        maxFractionDigitsValue
      );

    return value.toString();
  }
}
