import {ChangeDetectorRef, Directive, ElementRef, Input} from '@angular/core';
import {ControlValueAccessor} from '@angular/forms';

@Directive({standalone: false})
export abstract class AruInputCommonDirective implements ControlValueAccessor {
  _value: any;
  private _disabled!: boolean;
  _el!: ElementRef;
  _cdr!: ChangeDetectorRef;

  @Input() readonly mapProperty: string | null = null;

  get value() {
    if (this.mapProperty && this._value[this.mapProperty])
      return this._value[this.mapProperty];
    return this._value;
  }

  get disabled() {
    return this._disabled;
  }

  set value(val) {
    if (val !== this._value) {
      this._value = val;
      this.onModelChange(this.value);
      this.onModelTouched();
    }
  }

  onModelChange = (value: any) => {};
  onModelTouched = () => {};

  registerOnChange(fn: any) {
    this.onModelChange = fn;
  }

  registerOnTouched(fn: any) {
    this.onModelTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this._disabled = isDisabled;
    this._el.nativeElement.__isDisabled = isDisabled;
    this._el.nativeElement.requestUpdate();
  }

  writeValue(value: any) {
    this._value = value;
    this._el.nativeElement.__inputValue = value;
    this._el.nativeElement.requestUpdate();
  }
}
