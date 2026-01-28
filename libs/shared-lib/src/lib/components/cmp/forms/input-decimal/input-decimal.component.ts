import {getLocaleNumberSymbol, NumberSymbol} from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  forwardRef,
  Host,
  OnDestroy,
  Optional,
  SkipSelf
} from '@angular/core';
import {ControlContainer, NG_VALUE_ACCESSOR} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {LanguagesService} from 'libs/shared-lib/src/lib/services/languages/languages.service';
import {Subscription} from 'rxjs';
import {DecimalDirective} from '../../../../core/directive/decimal.directive';
import {TranslocoErrorPipe} from '../../../../core/pipe/transloco-error.pipe';
import {BaseInputComponent} from '../base-input-components';

@Component({
  selector: 'cmp-input-decimal',
  templateUrl: './input-decimal.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpInputDecimalComponent),
      multi: true
    }
  ],
  imports: [DecimalDirective, TranslocoModule, TranslocoErrorPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpInputDecimalComponent
  extends BaseInputComponent<number | null>
  implements OnDestroy
{
  private _decimalSeparator: string = '.';
  private _thousandSeparator: string = ',';
  private _subscription: Subscription;

  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
    this._subscription = this.languagesService.currentLangSubject$.subscribe(
      (result) => {
        let newValue = this.value;
        if (newValue) {
          newValue = newValue.replaceAll(this._thousandSeparator, 'a');
          newValue = newValue.replaceAll(this._decimalSeparator, 'b');
          this.setSeparators(result);
          newValue = newValue.replaceAll('a', this._thousandSeparator);
          newValue = newValue.replaceAll('b', this._decimalSeparator);
        } else {
          this.setSeparators(result);
        }
        if (this.value !== newValue) {
          this.value = newValue;
        }
      }
    );
  }

  private setSeparators = (culture: string): void => {
    this._decimalSeparator = getLocaleNumberSymbol(
      culture,
      NumberSymbol.Decimal
    );
    this._thousandSeparator = getLocaleNumberSymbol(
      culture,
      NumberSymbol.Group
    );
  };

  protected override toInternalFormat(value: number | null): string | null {
    if (value != null) {
      if (value != 0) {
        let newValue = value.toString();
        return newValue.replaceAll('.', this._decimalSeparator);
      }
      return value.toString();
    }
    return null;
  }

  protected override toExternalFormat(value: string | null): number | null {
    let cleanValue = value !== null && value !== '' ? value.trim() : null;
    if (cleanValue !== null) {
      cleanValue = cleanValue.replaceAll(this._thousandSeparator, '');
      cleanValue = cleanValue.replaceAll(this._decimalSeparator, '.');
    }
    return cleanValue != null ? parseFloat(cleanValue) : null;
  }

  public setValue(event: any): void {
    this.value = event.detail.inputValue;
  }

  override ngOnDestroy(): void {
    super.ngOnDestroy();
    this._subscription.unsubscribe();
  }
}
