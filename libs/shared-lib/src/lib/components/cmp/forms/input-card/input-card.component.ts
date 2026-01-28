import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  forwardRef,
  Host,
  Input,
  Optional,
  Output,
  SkipSelf,
  ViewEncapsulation
} from '@angular/core';
import {ControlContainer, NG_VALUE_ACCESSOR} from '@angular/forms';
import {LanguagesService} from 'libs/shared-lib/src/lib/services/languages/languages.service';
import {BaseInputComponent} from '../base-input-components';

@Component({
  selector: 'cmp-input-card',
  templateUrl: './input-card.component.html',
  styleUrls: ['./input-card.component.scss'],
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpInputCardComponent),
      multi: true
    }
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

// More info:
// https://storybook.devops.aruba.it/?path=/docs/elements-inputs-input-card--api
export class CmpInputCardComponent extends BaseInputComponent<
  boolean,
  boolean | string | null
> {
  @Input() direction: 'vertical' | 'horizontal' = 'horizontal';
  @Input() choicePlacement = 'right';
  @Input() spacing: 'sm';
  @Input() checked = false;
  @Input() type = 'checkbox';
  @Input() cardInputValue?: string;
  @Input() isDisabled = false;

  @Input() iconTooltipText?: string;
  @Input() symbol?: string;
  @Input() notUncheckable?: boolean;
  @Input() tagText?: string;
  @Input() title?: string;
  @Input() description?: string;
  @Input() symbolSize?: string;
  @Input() tagSkin?: string;
  @Input() showButtonInfo?: boolean;

  @Output() onCardSelected: EventEmitter<any> = new EventEmitter();

  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
  }

  protected override toInternalFormat(value: boolean | null): boolean | null {
    if (!value) {
      value = null;
    }
    return value;
  }

  protected override toExternalFormat(value: boolean | string | null): any {
    if (!value) {
      return null;
    }
    return this.cardInputValue || value;
  }

  updateChecked(e: Event) {
    this.onCardSelected.emit(e);
    this.value = (e as CustomEvent).detail.checked;
  }
}
