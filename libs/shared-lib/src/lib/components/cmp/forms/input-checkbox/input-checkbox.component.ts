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
import {TranslocoErrorPipe} from '../../../../core/pipe/transloco-error.pipe';
import {BaseInputComponent} from '../base-input-components';
import {CmpInputWrapComponent} from '../input-wrap/input-wrap.component';

@Component({
  selector: 'cmp-input-checkbox',
  templateUrl: './input-checkbox.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpInputCheckboxComponent),
      multi: true
    }
  ],
  imports: [CmpInputWrapComponent, TranslocoModule, TranslocoErrorPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpInputCheckboxComponent extends BaseInputComponent<
  boolean,
  boolean
> {
  @Input() text?: string;
  @Input() textPlacement: 'left' | 'right' = 'right';
  @Input() checked = false;
  @Input() type = 'checkbox';
  @Input() isDisabled = false;
  @Input() slotName?: string;
  @Input() marginBottom?: number = 0;
  @Output() onCheckChange: EventEmitter<any> = new EventEmitter<any>();

  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
  }

  updateChecked(e: Event) {
    this.onCheckChange.emit(e);
    this.value = (e as CustomEvent).detail.checked;
  }
}
