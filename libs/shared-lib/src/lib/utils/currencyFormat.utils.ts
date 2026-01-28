import {TranslocoService} from '@ngneat/transloco';
import {Lang} from '../core/models/lang.model';

export class CurrencyFormatUtils {
  static format(
    value: number,
    currentLang: Lang,
    translateService: TranslocoService,
    currency = 'EUR',
    minFractionDigitsValue = 5,
    maxFractionDigitsValue = 5
  ): string {
    if (isNaN(value)) {
      return 'N/A';
    }
    if (currentLang && translateService) {
      const formattedValue = new Intl.NumberFormat(currentLang.cultureCode, {
        style: 'decimal',
        minimumFractionDigits: minFractionDigitsValue,
        maximumFractionDigits: maxFractionDigitsValue
      }).format(value);
      return (
        `${formattedValue} ` +
        translateService.translate(`SHELL_FILE.SHARED.CURRENCY.${currency}`)
      );
    }

    return value.toString();
  }
}
