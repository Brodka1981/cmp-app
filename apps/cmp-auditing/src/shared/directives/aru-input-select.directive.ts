import {
  ChangeDetectorRef,
  Directive,
  ElementRef,
  forwardRef,
  HostListener,
  inject
} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {AruInputSelectInterface} from '@morningstar/morningstar/elements';
import {AruInputCommonDirective} from './aru-input-common.directive';

type AllowType = number | string | null;

@Directive({
    selector: 'aru-input-select',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => AruInputSelectDirective),
            multi: true
        }
    ]
})
export class AruInputSelectDirective extends AruInputCommonDirective {
  constructor() {
    const _el = inject(ElementRef);
    const _cdr = inject(ChangeDetectorRef);

    super();
    this._el = _el;
    this._cdr = _cdr;
  }

  @HostListener('change', ['$event.detail'])
  listenForValueChange(value: AruInputSelectInterface) {
    this.value = value.selected;
  }

  override writeValue(value: any) {
    this._value = {...value};
    this._el.nativeElement.__inputValue = value;
    this._el.nativeElement.selected = value;
    this._el.nativeElement.requestUpdate();
  }

  override onModelChange = (value: any) => {
    this._el.nativeElement.selected = value;
  };
}
