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
import {
  AruInputChoiceInterface,
  radius,
  size
} from '@morningstar/morningstar/elements';
import {TranslocoModule} from '@ngneat/transloco';
import {LanguagesService} from 'libs/shared-lib/src/lib/services/languages/languages.service';
import {TranslocoErrorPipe} from '../../../../core/pipe/transloco-error.pipe';
import {AruInputLookup, ListItem} from '../../../../models/components.models';
import {BaseInputComponent} from '../base-input-components';
import {CmpInputWrapComponent} from '../input-wrap/input-wrap.component';

@Component({
  selector: 'cmp-input-lookup',
  templateUrl: './input-lookup.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpInputLookupComponent),
      multi: true
    }
  ],
  imports: [CmpInputWrapComponent, TranslocoModule, TranslocoErrorPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpInputLookupComponent extends BaseInputComponent<
  unknown | unknown[],
  unknown | unknown[]
> {
  innerItems: AruInputChoiceInterface[] = [];
  @Input() footer: string = '';

  @Input()
  public set items(value: ListItem[]) {
    this.innerItems = value.map(
      (m, i) =>
        <AruInputChoiceInterface>{
          type: this.inputGroupType,
          text: m.label,
          checked: true,
          disabled: m.disabled,
          indeterminate: false,
          value: m.value,
          buttonKind: 'select',
          buttonSize: this.buttonSize,
          buttonBorderRadius: this.buttonBorderRadius,
          buttonBorderSize: this.buttonBorderSize,
          id: i
        }
    );
    /*this.value is referred to BaseInputComponent value and can be setted via ngModel
     * ie cmp-input-lookup [ngModel] ="listItems"
     */
    this.setItemsState(this.value);
  }

  @Input() localizeItems: boolean = false;
  @Input() selectAll: boolean = true;
  @Input() public set noResultText(value: string) {
    if (value) this._noResultLabel = value;
  }
  _noResultLabel = 'SHELL_FILE.SHARED.NO_RESULTS';

  @Input() public set selectAllText(value: string) {
    if (value) this._selectAllLabel = value;
  }
  _selectAllLabel = 'SHELL_FILE.SHARED.ALL';

  @Input() inputSearchPlaceholder? = '';
  @Input() inputSearchClearInput? = false;
  @Input() inputSearchIsDisabled = false;

  @Input() buttonSize: size = 'md';
  @Input() buttonSelectedKind: string = '';
  @Input() buttonBorderRadius: radius = 'none';
  @Input() buttonBorderSize: number = 2;
  @Input() inputGroupBehaviour: string = 'checkbox';
  @Input() inputGroupType: string = 'checkbox';
  @Input() inputSearchShowSearchButton: boolean = true;

  @Input() valueSelected?: string;

  @Input() multiple?: boolean = false;
  @Input() beValidating: boolean = false;
  @Input() isOpen?: boolean = false;
  @Input() isSearchable?: boolean = true;
  @Input() positionPanel: string = 'absolute';

  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
  }

  protected override toInternalFormat(value: any[]) {
    this.setItemsState(value);
    return value;
  }

  selectItems(event: any) {
    if (event.type === 'aru-change' && this.multiple !== false) {
      this.value = (event.detail as AruInputLookup).inputGroupInputs
        .filter((input) => input.checked)
        .map((input) => input.value);

      this.setItemsState(this.value);
    } else {
      if (this.multiple === false) {
        let selectedInputs = (event.detail as AruInputLookup)
          .selectedInputs as any;
        if (selectedInputs && selectedInputs.length > 0) {
          this.value = selectedInputs[0].value;
          this.setItemsState(this.value);
        }
      } else {
        this.value = (event.detail as AruInputLookup).inputGroupInputs
          .filter((input) => input.checked)
          .map((input) => input.value);

        this.setItemsState(this.value);
      }
    }
  }

  private setItemsState(value: any | any[]) {
    const newItems: AruInputChoiceInterface[] = [];
    for (let i = 0; i < this.innerItems.length; i++) {
      const item = this.innerItems[i];
      item.checked = Array.isArray(value)
        ? value.includes(item.value)
        : value === item.value;
      newItems.push(item);
    }
    this.innerItems = [...newItems];

    if (this.innerItems.length > 0) {
      this.valueSelected =
        this.innerItems.every((i) => i.checked === true) && this.multiple
          ? this._selectAllLabel
          : this.innerItems
              .filter((input) => input.checked)
              .map((input) => input.text)
              .toString();
    } else {
      this.valueSelected = undefined;
    }
  }
}
