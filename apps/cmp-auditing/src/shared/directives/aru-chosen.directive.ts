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
    selector: 'aru-chosen, aru-input-choice-group',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => AruChosenDirective),
            multi: true
        }
    ]
})
export class AruChosenDirective extends AruInputCommonDirective {
  constructor() {
    const _el = inject(ElementRef);
    const _cdr = inject(ChangeDetectorRef);

    super();
    this._el = _el;
    this._cdr = _cdr;
  }

  override onModelChange = (value: any) => {};

  override async writeValue(arrayValues: any[]) {
    arrayValues.forEach((value) => {
      value.checked = true;
    });
  }

  @HostListener('aru-selected', ['$event.detail'])
  listenForValueChange(value: any) {
    this.value = value.selectedInputs;
  }
}
