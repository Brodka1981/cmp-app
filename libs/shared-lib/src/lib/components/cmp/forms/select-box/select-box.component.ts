import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  Host,
  Input,
  Optional,
  SkipSelf,
  ViewChild,
  forwardRef,
  inject
} from '@angular/core';
import {
  AbstractControl,
  ControlContainer,
  NG_VALUE_ACCESSOR
} from '@angular/forms';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {ListItem} from 'libs/shared-lib/src/lib/models/components.models';
import {LanguagesService} from 'libs/shared-lib/src/lib/services/languages/languages.service';
import * as _ from 'lodash';
import {combineLatest} from 'rxjs';
import {TranslocoErrorPipe} from '../../../../core/pipe/transloco-error.pipe';
import {TranslocoObjectPipe} from '../../../../core/pipe/transloco-object.pipe';
import {BaseInputComponent} from '../base-input-components';
import {CmpInputWrapComponent} from '../input-wrap/input-wrap.component';
@Component({
  selector: 'cmp-select-box',
  templateUrl: './select-box.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpSelectBoxComponent),
      multi: true
    }
  ],
  imports: [
    CmpInputWrapComponent,
    TranslocoModule,
    TranslocoErrorPipe,
    TranslocoObjectPipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpSelectBoxComponent extends BaseInputComponent<
  unknown | unknown
> {
  selectedItem: Item | undefined;
  public innerItems: Item[] = [];
  @Input()
  public set items(value: ListItem[]) {
    if (value.length === 0) {
      this.innerItems = [new Item(null, this._emptyLabel, false, true, true)];
    } else {
      this.innerItems = _.cloneDeep(
        value.map(
          (m) =>
            new Item(
              m.value as string,
              m.label.toString(),
              false,
              m.disabled ?? false
            )
        )
      );
    }

    this.setItemsState(this.value);
  }
  @Input() localizeItems: boolean = true;
  @Input() hasStateSymbol: boolean = true;
  @Input() isDisabled: boolean = false;
  @Input() footer: string = '';

  @Input()
  public set emptyLabel(value: string) {
    this._emptyLabel = value ?? this._emptyLabel;
    let emptyOpt = this.innerItems.find((i) => i.isEmptyPlaceholder);
    if (emptyOpt)
      emptyOpt.text = this.translateService.translate(this._emptyLabel);
  }

  private _emptyLabel = 'SHELL_FILE.COMPONENTS.NO_ITEM_FOUND';

  @ViewChild('aruSelect') aruSelectComponent!: any; /* AruInputSelect; */
  private translateService = inject(TranslocoService);
  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
  }

  override ngOnInit() {
    if (this._controlContainer && this.formControlName) {
      this.control = (<AbstractControl>this._controlContainer.control).get(
        this.formControlName
      );
      if (this.control !== null) {
        this._statusSubscription = combineLatest([
          this.control.valueChanges,
          this.control.statusChanges
        ]).subscribe((res) => {
          this.checkErrors(res['status' as any]);
        });
      }
    }
  }

  protected override toInternalFormat(value: any) {
    this.setItemsState(value);
    return value;
  }

  selectItem(event: any) {
    this.value = event.detail.selected?.value;
    //this.onValueChanged.emit(this.value)
  }

  private setItemsState(value: any) {
    let selectedItem: Item | undefined = undefined;
    for (let i = 0; i < this.innerItems.length; i++) {
      const item = this.innerItems[i];
      if (item.value == value && !item.disabled) {
        item.isActive = true;
        selectedItem = item;
      }
    }
    this.selectedItem = selectedItem;

    if (this.aruSelectComponent)
      this.aruSelectComponent.nativeElement.selected = selectedItem;
  }
}

class Item {
  constructor(
    public value: string | null | number,
    public text: string,
    public isActive: boolean = false,
    public disabled: boolean = false,
    public isEmptyPlaceholder: boolean = false
  ) {}
}
