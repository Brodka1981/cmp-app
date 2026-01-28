import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output
} from '@angular/core';

import {
  AbstractControl,
  ControlContainer,
  ControlValueAccessor
} from '@angular/forms';
import {size} from '@morningstar/morningstar/elements';
import {Subscription} from 'rxjs';
import {
  AruInputState,
  AruInputStateEnum,
  FormError,
  FormErrorBe
} from '../../../models/components.models';
import {LanguagesService} from '../../../services/languages/languages.service';

@Component({
  template: ''
})
export class BaseInputComponent<T = any, C = any>
  implements ControlValueAccessor, OnInit, OnDestroy
{
  private _value?: C;
  protected onChange = (_: any) => {};
  protected onTouch = () => {};
  touched = false;
  id?: string;
  disabled: boolean = false;
  protected control: AbstractControl | null = null;
  @Input() helpText?: string;
  @Input() helpTextLocalize: boolean = true;
  @Input() customErrorsLabel?: Record<string, string>;
  @Input() errorLabel?: string;
  @Input() errorLabelLocalize: boolean = true;
  @Input() formControlName?: string;
  @Input() label?: string;
  @Input() showLabel: boolean = true;
  @Input() localizeLabel: boolean = true;
  @Input() placeHolder?: string;
  @Input() localizePlaceHolder? = true;
  @Input() icon?: string;
  @Input() readonly: boolean = false;
  @Input() showMultipleErrors: boolean = false;
  @Input() size: size = 'md';
  @Input() state: AruInputState = 'default';
  @Input() onInputGroup = false;
  @Input()
  get inputGroupStatus(): AruInputState {
    return this._inputGroupStatus;
  }

  set inputGroupStatus(value: AruInputState) {
    this._inputGroupStatus = value || 'default';
    this.state = this.errors ? this.state : this._inputGroupStatus;
  }
  private _inputGroupStatus: AruInputState = 'default';

  @Output() blur: EventEmitter<C> = new EventEmitter<C>();
  @Output() onValueChanged: EventEmitter<T> = new EventEmitter<T>();

  protected _statusSubscription?: Subscription;

  errors: FormError[] | null = null;

  get correctPlaceHolder() {
    return this.placeHolder || this.label;
  }

  @Input()
  get value(): C {
    return <C>this._value;
  }

  set value(value: C) {
    this._value = value;
    let valueToEmit = this.toExternalFormat(value);
    this.onChange(valueToEmit);
  }

  constructor(
    protected _controlContainer: ControlContainer,
    protected languagesService: LanguagesService
  ) {
    this.id = Date.now().toString() + Math.floor(Math.random() * 99).toString();
  }

  writeValue(value: T): void {
    this._value = this.toInternalFormat(value);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onblur(event?: any) {
    this.onTouch();
    this.blur.emit(event);
  }

  markAsTouched() {
    if (!this.touched) {
      this.onTouch();
      this.touched = true;
    }
  }

  get valid(): boolean {
    return !this.control || this.control.untouched || !this.control.invalid;
  }

  protected toInternalFormat(value: T): C {
    return <C>(<unknown>value);
  }

  protected toExternalFormat(value: C): T {
    if (value === '') {
      return <T>null;
    }
    return <T>(<unknown>value);
  }

  ngOnInit(): void {
    if (this._controlContainer && this.formControlName) {
      this.control = (<AbstractControl>this._controlContainer.control).get(
        this.formControlName
      );
      if (this._controlContainer && this.formControlName) {
        this._statusSubscription = this.control?.statusChanges.subscribe(
          (status) => {
            this.checkErrors(status);
          }
        );
      }
    }
  }

  ngOnDestroy(): void {
    if (this._statusSubscription) {
      this._statusSubscription.unsubscribe();
    }
  }

  protected change(data: any) {}

  protected checkErrors(status: string) {
    if (this.onInputGroup && status !== 'INVALID') {
      this.state = this.inputGroupStatus || 'default';
      this.errors = null;
    } else if (status === 'INVALID' && !this.control?.pristine) {
      const errors = (<AbstractControl>this.control).errors;
      let formErrors: FormError[] = [];
      for (let error in errors) {
        const formError = new FormError();
        if (error === 'errorBe') {
          formErrors = this.mappingBackEndErrors(
            errors['errorBe'],
            formError,
            formErrors
          );
        } else {
          if (this.customErrorsLabel && this.customErrorsLabel[error]) {
            formError.error = this.customErrorsLabel[error];
          } else if (!this.customErrorsLabel) {
            formError.error = `SHELL_FILE.COMPONENTS.VALIDATIONS.${error.toUpperCase()}`;
          }
          if (formError.error) {
            formError.params =
              typeof errors[error] != 'object'
                ? errors
                : this.checkToOverrideMinLengthError(error, errors[error]);
            formError.fieldName =
              this.errorLabel || this.label || this.formControlName || '';
            formError.translateField = this.errorLabel
              ? this.errorLabelLocalize
              : this.localizeLabel;
            if (!this.showMultipleErrors) {
              formErrors = [formError]; // show only the last error
            } else {
              formErrors.push(formError);
            }
          }
        }
      }
      this.errors = formErrors.length > 0 ? formErrors : null;
      this.state = AruInputStateEnum.Danger;
    } else if (status === 'PENDING') {
      //if pending nothing has to be checked or changed
    } else if (
      !this.control?.value ||
      this.control?.value?.length === 0 ||
      this.control.pristine
    ) {
      this.state = AruInputStateEnum.Default;
      this.errors = null;
    } else {
      this.errors = null;
      this.state = AruInputStateEnum.Success;
    }
  }

  private mappingBackEndErrors(
    errors: FormErrorBe[],
    formError: FormError,
    formErrors: FormError[]
  ) {
    for (var errorBe of errors as FormErrorBe[]) {
      formError.error = errorBe.errorLabel || errorBe.errorMessage;
      formError.fieldName = errorBe.fieldName;
      formError.params = errorBe.params;
      if (!this.showMultipleErrors) {
        formErrors = [formError]; // show only the last error
      } else {
        formErrors.push(formError);
      }
    }
    return formErrors;
  }

  /* necessary in order to not modify all the crowdin labels  */
  private checkToOverrideMinLengthError(error: string, errorParams: any) {
    if (error === 'minlength')
      errorParams.minLength = errorParams.requiredLength;
    return errorParams;
  }

  public markAsPendingOnDigit() {
    this.state = 'default';
    this.errors = null;
    this.control?.markAsPending();
  }
}
