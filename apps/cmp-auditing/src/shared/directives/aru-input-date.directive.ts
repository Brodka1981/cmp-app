import {
  ChangeDetectorRef,
  Directive,
  ElementRef,
  forwardRef,
  HostListener,
  inject
} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {AruInputCommonDirective} from './aru-input-common.directive';

@Directive({
    selector: 'aru-input-date',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => AruInputDateDirective),
            multi: true
        }
    ]
})
export class AruInputDateDirective extends AruInputCommonDirective {
  constructor() {
    const _el = inject(ElementRef);
    const _cdr = inject(ChangeDetectorRef);

    super();
    this._el = _el;
    this._cdr = _cdr;
  }

  override async writeValue(value: any) {
    this._value = value;
    this.setDate(value);
    this._el.nativeElement.requestUpdate();
  }

  setDate(value: any) {
    let {singleDatePicker} = this._el.nativeElement;
    if (singleDatePicker) this._el.nativeElement.startDate = value;
    else this.setRangeDate(value);
  }

  setRangeDate(value: string) {
    let rangeDateArray: string[] = value.split('-');
    this._el.nativeElement.startDate = rangeDateArray[0];
    this._el.nativeElement.endDate = rangeDateArray[1];
  }

  @HostListener('inputValueChange', ['$event.detail'])
  @HostListener('clickDate', ['$event.detail'])
  listenForValueChange(value: any) {
    this.value = value.inputValue;
  }
}
