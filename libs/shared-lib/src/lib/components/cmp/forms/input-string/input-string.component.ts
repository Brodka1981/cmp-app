import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  forwardRef,
  Host,
  Input,
  Optional,
  SkipSelf
} from '@angular/core';
import {ControlContainer, NG_VALUE_ACCESSOR} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {LanguagesService} from 'libs/shared-lib/src/lib/services/languages/languages.service';
import {TranslocoErrorPipe} from '../../../../core/pipe/transloco-error.pipe';
import {BaseInputComponent} from '../base-input-components';
import {CmpInputWrapComponent} from '../input-wrap/input-wrap.component';

@Component({
  selector: 'cmp-input-string',
  templateUrl: './input-string.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpInputStringComponent),
      multi: true
    }
  ],
  imports: [CmpInputWrapComponent, TranslocoModule, TranslocoErrorPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpInputStringComponent extends BaseInputComponent<
  string | null,
  string | null
> {
  @Input() multiline: boolean = false;
  @Input() minLength: number = 0;
  @Input() maxLength: number = 50;
  @Input() footer: string = '';
  @Input() type: string = 'text';
  @Input() isDisabled: boolean = false;
  @Input() beValidating: boolean = false;
  @Input() passwordType: boolean = false;
  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
  }

  protected override toInternalFormat(value: string | null): string | null {
    if (!value) {
      value = '';
    }
    return value;
  }

  protected override toExternalFormat(value: string | null): string | null {
    if (value === '') {
      return null;
    }
    return value;
  }

  setValue(event: any): void {
    this.value = event.detail.inputValue;
    this.onChange(this.value);
  }
}
