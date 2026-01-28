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
import {size} from '@morningstar/morningstar/elements';
import {TranslocoModule} from '@ngneat/transloco';
import {ListItem} from 'libs/shared-lib/src/lib/models/components.models';
import {LanguagesService} from 'libs/shared-lib/src/lib/services/languages/languages.service';
import {TranslocoErrorPipe} from '../../../../core/pipe/transloco-error.pipe';
import {BaseInputComponent} from '../base-input-components';

@Component({
  selector: 'cmp-input-buttons',
  templateUrl: './input-buttons.component.html',
  styleUrls: ['./input-buttons.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpInputButtonsComponent),
      multi: true
    }
  ],
  imports: [TranslocoModule, TranslocoErrorPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpInputButtonsComponent extends BaseInputComponent<any, any> {
  private _items: ListItem[] = [];
  @Input() inputChoiceSpace: size | 'none' = 'none';

  @Input()
  get items() {
    return this._items;
  }

  set items(value: ListItem[]) {
    this._items = value || [];
    this.setState(this.value);
  }

  @Input() localizeItems: boolean = true;
  @Input() buttonColor: string = 'hybrid';
  @Input() buttonKind: string = 'outline';
  @Input() borderRadius: any = 'xs';
  @Input() alwaysSelected: boolean = true;
  itemsSelected: boolean[] = [];

  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
  }

  private setState(value: any) {
    const itemsSelected: boolean[] = [];
    for (let i = 0; i < this._items.length; i++) {
      const itemSelected = Array.isArray(value)
        ? value.indexOf(this._items[i].value) >= 0
        : value === this._items[i].value;
      itemsSelected.push(itemSelected);
    }
    this.itemsSelected = [...itemsSelected];
    this.onValueChanged.emit(value);
  }

  get isArray() {
    return Array.isArray(this.value);
  }

  get selectedIndex() {
    if (Array.isArray(this.value)) {
      return null;
    }
    const index = this.items.findIndex((f) => f.value == this.value);
    return index;
  }

  isSelected(value: any): boolean {
    const ret = Array.isArray(this.value)
      ? this.value.indexOf(value) >= 0
      : this.value === value;
    return ret;
  }

  protected override toInternalFormat(value: any) {
    this.setState(value);
    return value;
  }

  selectItem(index: number): void {
    const id = this.items[index].value;
    if (Array.isArray(this.value)) {
      if (this.value.indexOf(id) >= 0) {
        this.value = [...this.value.filter((f) => f != id)];
      } else {
        this.value = [...this.value, id];
      }
    } else {
      if (this.alwaysSelected || this.value === id) {
        this.value = id;
      } else {
        this.value = null;
      }
    }
    this.setState(this.value);
  }
}
