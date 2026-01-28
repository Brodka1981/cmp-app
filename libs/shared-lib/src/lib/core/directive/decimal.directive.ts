import {getLocaleNumberSymbol, NumberSymbol} from '@angular/common';
import {Directive, inject} from '@angular/core';
import {LanguagesService} from '../../services/languages/languages.service';
import {NumberDirective} from './number.directive';

@Directive({ selector: '[decimal]' })
export class DecimalDirective extends NumberDirective {
  private _languageService = inject(LanguagesService);

  protected additionalCheck(event: KeyboardEvent): boolean {
    const regex = /[.,]/g;
    //check if a , or . is already in the input
    if ((event.target as any).__inputValue.match(regex) !== null) {
      return false;
    }
    return event.keyCode === this.getDecimalSeparatorCode();
  }

  private getDecimalSeparatorCode = (): number => {
    let separator = getLocaleNumberSymbol(
      this._languageService.currentLangCode,
      NumberSymbol.Decimal
    );
    if (separator === '.') {
      return 190;
    }
    return 188;
  };
}
