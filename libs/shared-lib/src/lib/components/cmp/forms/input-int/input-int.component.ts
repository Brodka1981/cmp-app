import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  forwardRef,
  Host,
  Input,
  Optional,
  Output,
  SkipSelf
} from '@angular/core';
import {ControlContainer, NG_VALUE_ACCESSOR} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {LanguagesService} from 'libs/shared-lib/src/lib/services/languages/languages.service';
import {Subscription} from 'rxjs';
import {TranslocoErrorPipe} from '../../../../core/pipe/transloco-error.pipe';
import {BaseInputComponent} from '../base-input-components';
import {CmpInputWrapComponent} from '../input-wrap/input-wrap.component';

@Component({
  selector: 'cmp-input-int',
  templateUrl: './input-int.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpInputIntComponent),
      multi: true
    }
  ],
  imports: [CmpInputWrapComponent, TranslocoModule, TranslocoErrorPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpInputIntComponent extends BaseInputComponent<number | null> {
  @Input() min: number;
  @Input() max: number;
  @Input() type: 'decimal' | 'int' = 'int';
  @Input() autocomplete: 'on' | 'off' = 'off';
  @Input() step = 0;
  @Input() isDisabled = false;
  @Input() footer: string = '';

  @Output() onChangeValue: EventEmitter<any> = new EventEmitter<any>();

  private _decimalSeparator: string = '.';
  private _thousandSeparator: string = ',';
  private _subscription: Subscription;

  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
  }

  protected override toInternalFormat(value: number | null): string | null {
    return value === 0 ? '0' : (value || '').toString();
  }

  protected override toExternalFormat(value: string | null): number | null {
    return value ? parseInt(value.trim()) : null;
  }

  public setValue(event: any): void {
    this.value = event.detail.inputValue;
  }
}
