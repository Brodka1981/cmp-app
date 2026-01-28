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
  selector: 'cmp-input-quantifier',
  templateUrl: './input-quantifier.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpInputQuantifierComponent),
      multi: true
    }
  ],
  imports: [CmpInputWrapComponent, TranslocoModule, TranslocoErrorPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpInputQuantifierComponent extends BaseInputComponent<
  number | string | null
> {
  @Input() min: number;
  @Input() max: number;
  @Input() step = 0;
  @Input() isDisabled = false;
  @Input() footer: string = '';

  @Output() onChangeValue: EventEmitter<any> = new EventEmitter<any>();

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

  protected override toExternalFormat(value: number | null): number | null {
    return value || value === 0 ? value : null;
  }

  // Intercetta la pressione del tasto '0' quando l'input è vuoto e imposta manualmente il valore a null.
  // Risolve il bug del web component aru-input-quantifier che blocca l'input dello zero come primo carattere.
  public onKeydown(event: KeyboardEvent) {
    if (event.keyCode === 8) {
      if ((event.target as any).inputValue.toString().length === 1) {
        (event.target as any).inputValue = null;
        this.setValue(event);
        return;
      }
    } else if (event.keyCode === 46) {
      event.preventDefault();
      this.setValue(event);
      return;
    }
    // if (event.keyCode === 8 && !(event.target as any).value) {
    //   (event.target as any).inputValue = '0';
    //   this.onChange(0);
    // }
  }
  public setValue(event: any): void {
    this.value = event.detail.inputValue;
    this.onChange(this.value);
  }
}
