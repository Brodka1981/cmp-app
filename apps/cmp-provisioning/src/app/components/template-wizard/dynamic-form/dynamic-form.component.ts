import {BooleanValidators} from '@/libs/shared-lib/src';
import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewEncapsulation
} from '@angular/core';
import {
  AbstractControl,
  AbstractControlOptions,
  ControlContainer,
  FormArray,
  FormControl,
  FormGroup,
  FormGroupDirective,
  UntypedFormArray,
  UntypedFormControl,
  UntypedFormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import {RxwebValidators} from '@rxweb/reactive-form-validators';
import * as _ from 'lodash';
import {distinctUntilChanged, Subscription, throttleTime} from 'rxjs';
import {DynamicInputTypeEnum} from '../../../core/enums/dynamic-input-type.enum';
import {InputAttributes} from '../../../core/models/InputAttributes.model';
import {widgetValidationBeRequest} from '../../../core/models/widgets.model';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';
import {WidgetController} from './../../../controllers/widget-controller/widget.controller';

@Component({
  selector: 'aru-dynamic-form',
  templateUrl: './dynamic-form.component.html',
  styleUrls: ['./dynamic-form.component.scss'],
  encapsulation: ViewEncapsulation.None,
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  standalone: false
})
export class DynamicFormComponent implements OnInit, OnDestroy {
  private parentForm = inject(FormGroupDirective);
  private widgetController = inject(WidgetController);
  private dynamicService = inject(DynamicService);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() formArray: UntypedFormArray | null = null;
  @Input() nestedForm?: UntypedFormGroup;
  @Input() context: string;
  @Output() outputEvent = new EventEmitter();
  currentForm!: UntypedFormGroup;
  errors: any | undefined = null;
  visibleFieldset: any[] = [];

  valueChangeSubscriptions: Subscription[] = [];

  readonly CONFIRM_PASSWORD = 'confirmPassword';
  readonly PASSWORD = 'password';
  beValidationPending = false;
  valueToValidate: string | null = null;
  isValid: boolean | null = null;
  selectedValue = [];

  ngOnInit(): void {
    this.checkHiddenFields();
    this.addFormControls();
  }

  ngOnDestroy(): void {
    this.valueChangeSubscriptions.forEach((s) => s.unsubscribe());
  }
  private checkHiddenFields() {
    this.fieldset.elements.forEach((field: any) => {
      if (!field.inputGroup) {
        if (!this.widgetController.notInitialize(field))
          this.visibleFieldset = [...this.visibleFieldset, field];
      } else {
        let fieldOnGroup: any[] = [];
        if (field.inputGroup?.elements) {
          field.inputGroup?.elements.forEach((field: any) => {
            if (!this.widgetController.notInitialize(field))
              fieldOnGroup = [...fieldOnGroup, field];
          });

          if (fieldOnGroup.length === field.inputGroup?.elements.length) {
            this.visibleFieldset = [...this.visibleFieldset, field];
          } else {
            field.inputGroup.elements = fieldOnGroup;
            this.visibleFieldset = [...this.visibleFieldset, field];
          }
        }
      }
    });

    this.visibleFieldset.forEach((field: any) => {
      if (field.inputGroup) {
        field.inputGroup.elements.forEach((element: any) => {
          this.updateVisibleProperty(element);
        });
      } else {
        this.updateVisibleProperty(field);
      }
    });
  }

  private updateVisibleProperty(field: any) {
    if (typeof field.visible === 'undefined') {
      field['visible'] = true;
    }
  }

  private addFormControls() {
    if (this.formArray != null) {
      this.addFormControlsOnFormArray(this.formArray);
    } else if (this.nestedForm) {
      this.addFormControlsToNestedForm(this.nestedForm);
    } else {
      const formGroup = new UntypedFormGroup({});
      this.visibleFieldset.forEach((field: any) => {
        if (field.inputGroup) {
          if (field.inputGroup.inputGroupKey) {
            const formGroupInit = new UntypedFormGroup({});
            field.inputGroup.elements?.forEach((field: InputAttributes) => {
              this.registerValidators(field, formGroupInit, true);
            });

            if (field.inputGroup.validationFE) {
              this.setInputGroupFEValidator(field.inputGroup, formGroupInit);
            }

            if (!this.currentForm) {
              this.parentForm.form.addControl(`${this.index}`, formGroupInit);
              this.currentForm = this.parentForm.form.get(
                `${this.index}`
              ) as UntypedFormGroup;
            }

            this.currentForm.addControl(
              field.inputGroup.inputGroupKey,
              formGroupInit
            );
          }
        } else {
          this.registerValidators(field, formGroup);
          this.parentForm.form.addControl(`${this.index}`, formGroup);
          this.currentForm = this.parentForm.form.get(
            `${this.index}`
          ) as UntypedFormGroup;
        }
      });
    }
  }

  private addFormControlsOnFormArray(formArray: UntypedFormArray): void {
    this.currentForm = formArray.get(`${this.index}`) as UntypedFormGroup;
    if (this.currentForm == null) {
      this.currentForm = new UntypedFormGroup({});
      this.setFormKeyOrValidators();

      this.addFieldsetToForm(this.currentForm);

      formArray.push(this.currentForm);
      this.currentForm = formArray.get(`${this.index}`) as UntypedFormGroup;
    } else {
      this.setFormKeyOrValidators();
      this.addFieldsetToForm(this.currentForm);
    }
  }

  private setFormKeyOrValidators() {
    if (this.fieldset.formKey) {
      this.setSpecificFormKey();

      if (this.fieldset.validatorFe) {
        if (this.fieldset.validatorFe.unique) {
          if (this.formArray != undefined && this.formArray?.length > 0) {
            this.currentForm.setValidators(
              this.uniqueFormValidator(
                this.formArray,
                this.fieldset.formKey,
                this.index
              )
            );
          }
        }
      }

      if (this.fieldset.validatorBe) {
        if (this.formArray != undefined && this.formArray?.length > 0) {
          this.valueChangeSubscriptions.push(
            this.currentForm.valueChanges
              .pipe(distinctUntilChanged(), throttleTime(500))
              .subscribe((value) => {
                if (
                  !this.currentForm.errors &&
                  this.verifyFormFullFilledAndErrors(this.currentForm) &&
                  this.currentForm.touched &&
                  this.currentForm.valid
                ) {
                  this.setBEValidator(
                    this.formArray as FormArray,
                    this.fieldset.formKey,
                    this.index,
                    value
                  );
                }
              })
          );
        }
      }
    }
  }

  private async setBEValidator(
    formArray: FormArray,
    formKey: string,
    currentIndex: number = 0,
    value: any
  ) {
    if (formArray) {
      let currentForm = (formArray.controls[currentIndex] as FormGroup)?.get(
        formKey
      );

      let currentFormValues: any;
      if (currentForm) currentFormValues = currentForm.getRawValue();
    }

    const {
      verb,
      service,
      url,
      body,
      onEdit,
      filterErrorByKey
    }: widgetValidationBeRequest = this.fieldset.validatorBe;

    this.beValidationPending = true;
    const {newUrl, newBody} =
      await this.widgetController.setValidationRequestParams(
        url,
        body,
        onEdit,
        {
          [formKey]: value
        }
      );
    this.dynamicService
      .dynamicAction(service, verb, newUrl, false, newBody)
      .subscribe({
        next: () => {
          // TODO: ****
        }
      });
  }

  private verifyFormFullFilledAndErrors(
    currentForm: AbstractControl<any, any> | null
  ) {
    let values: any[] = [];
    let errors: any[] = [];

    Object.keys((currentForm as FormGroup)?.controls).forEach((key) => {
      const checkResult = this.checkEmptyValuesOrErrors(
        (currentForm as FormGroup).controls[key]
      );
      values = [...values, checkResult.values];
      errors = [...errors, checkResult.errors];
    });

    return (
      values.flat().every((v) => v === true) &&
      errors.flat().every((v) => v === null)
    );
  }

  private checkEmptyValuesOrErrors(formItem: AbstractControl | undefined): any {
    if (formItem instanceof FormGroup) {
      const values: boolean[] = [];
      const errors: any[] = [];
      Object.keys(formItem.controls).forEach((key) => {
        const findResult = this.checkEmptyValuesOrErrors(
          formItem.controls[key]
        );
        values.push(findResult.notEmpty);
        errors.push(
          findResult.errors && Array.isArray(findResult.errors)
            ? findResult.errors.flat()
            : findResult.errors
        );
      });
      return {values, errors};
    }

    if (formItem instanceof FormControl) {
      const value = formItem.getRawValue();
      const errors = formItem.errors;
      if (
        value !== null &&
        typeof value !== 'undefined' &&
        `${value}`.length > 0
      ) {
        return {errors: errors, notEmpty: true};
      }
      return {errors: errors, notEmpty: false};
    }
  }

  private setNestedErrors(
    currentForm: AbstractControl,
    error: any,
    currentValidation?: string
  ) {
    Object.keys((currentForm as FormGroup)?.controls).forEach((key) => {
      this.setErrors(
        (currentForm as FormGroup).controls[key],
        error,
        currentValidation
      );
    });
  }

  private setErrors(
    formItem: AbstractControl | undefined,
    error: any,
    currentValidation?: string
  ): any {
    if (formItem instanceof FormGroup) {
      Object.keys(formItem.controls).forEach((key) => {
        this.setErrors(formItem.controls[key], error, currentValidation);
      });
    }

    if (formItem instanceof FormControl) {
      if (!error) {
        if (currentValidation && formItem.hasError(currentValidation)) {
          const {[currentValidation]: removedKey, ...newErrors} =
            formItem.errors || {};
          if (formItem.errors && Object.keys(formItem.errors).length) {
            formItem.setErrors(newErrors);
            formItem.markAsDirty();
          }
        }
      }
      formItem.setErrors(
        error ||
          (formItem.errors && Object.keys(formItem.errors).length
            ? formItem.errors
            : null) ||
          null
      );
    }
  }

  private setSpecificFormKey() {
    const formGroupInit = new UntypedFormGroup({});
    this.currentForm.addControl(this.fieldset.formKey, formGroupInit);
    this.currentForm = this.currentForm.get(
      this.fieldset.formKey
    ) as UntypedFormGroup;
  }

  private addFieldsetToForm(form: UntypedFormGroup) {
    this.visibleFieldset.forEach((field: any) => {
      if (field.inputGroup) {
        if (field.inputGroup.inputGroupKey) {
          const formGroupInit = new UntypedFormGroup({});
          field.inputGroup.elements?.forEach((field: InputAttributes) => {
            this.registerValidators(field, formGroupInit, true);
          });

          if (field.inputGroup.validationFE) {
            this.setInputGroupFEValidator(field.inputGroup, formGroupInit);
          }

          form.addControl(field.inputGroup.inputGroupKey, formGroupInit);
        }
      } else {
        this.registerValidators(field, form);
      }
    });
  }

  private setInputGroupFEValidator(
    inputGroup: any,
    formGroupInit: UntypedFormGroup
  ) {
    inputGroup.validationFE.forEach((validator: any) => {
      switch (validator.type) {
        case 'range':
          formGroupInit.setValidators(
            this.inputGroupRangeValidator(inputGroup, validator)
          );
          break;
        case 'unique':
          if (this.formArray != undefined) {
            formGroupInit.setValidators(
              this.uniqueFormValidator(
                this.formArray,
                inputGroup.inputGroupKey,
                this.index,
                validator
              )
            );
          }
          break;
      }
    });
  }

  private addFormControlsToNestedForm(nestedForm: UntypedFormGroup) {
    this.addFieldsetToForm(nestedForm);
    this.currentForm = nestedForm;
  }

  private registerValidators(
    field: InputAttributes,
    formGroup: UntypedFormGroup,
    inputGroup = false
  ) {
    if (field.input.key != null) {
      this.setControlsAndValidatorByFieldType(field, formGroup, inputGroup);
    }
  }

  private setControlsAndValidatorByFieldType(
    field: InputAttributes,
    formGroup: UntypedFormGroup,
    inputGroup = false
  ) {
    let formGroupRefIndex;
    if (this.formArray || this.nestedForm || inputGroup) {
      formGroupRefIndex = formGroup;
    } else {
      formGroupRefIndex =
        (this.parentForm.form.controls[this.index] as UntypedFormGroup) ??
        formGroup;
    }

    const controlOptions: AbstractControlOptions = {};
    controlOptions.validators = [];
    let control: UntypedFormControl;

    switch (field.input.type) {
      case DynamicInputTypeEnum.Text:
      case DynamicInputTypeEnum.Password:
      case DynamicInputTypeEnum.Radio:
      case DynamicInputTypeEnum.TextArea:
      case DynamicInputTypeEnum.Number:
        if (field.input.type === DynamicInputTypeEnum.Number) {
          const value =
            field.input.value ??
            (field.input?.minValueAsDefault === false ? null : field.input.min);
          field.input.value =
            value || value === 0 ? parseInt(`${value}`) : undefined;
        }
        control = this.setValidatorForInput(field);
        break;
      case DynamicInputTypeEnum.Select:
      case DynamicInputTypeEnum.LookUp:
        control = this.setValidatorForSelect(field);
        break;
      case DynamicInputTypeEnum.PasswordLabel:
        control = this.setValidatorForPasswordLabel(field);
        break;
      default:
        control = new UntypedFormControl(field.input.value, controlOptions);
        break;
    }

    if (field?.input?.disabled) control.disable();

    formGroupRefIndex.registerControl(field.input.key, control);

    this.addCheckOnPasswordFields(formGroupRefIndex, field.input.key);
  }

  private setValidatorForSelect(field: InputAttributes) {
    const controlOptions: AbstractControlOptions = {};
    controlOptions.validators = [];
    if (field.input.required) {
      controlOptions.validators.push(Validators.required);
    }
    return new UntypedFormControl(this.setSelectValue(field), controlOptions);
  }

  private setValidatorForPasswordLabel(field: InputAttributes) {
    const controlOptions: AbstractControlOptions = {};
    controlOptions.validators = [];
    controlOptions.validators.push(BooleanValidators.mustBeTrue);
    return new UntypedFormControl(false, controlOptions);
  }

  private setValidatorForInput(field: InputAttributes) {
    const controlOptions: AbstractControlOptions = {};
    controlOptions.validators = [];
    controlOptions.updateOn = 'blur';

    if (this.formArray && field.input?.unique)
      controlOptions.validators.push(RxwebValidators.unique());

    if (field.input.minLength) {
      controlOptions.validators.push(
        Validators.minLength(field.input.minLength)
      );
    }

    if (field.input.required)
      controlOptions.validators.push(Validators.required);

    const validatorPattern = field.input.pattern;
    if (validatorPattern) {
      if (Array.isArray(validatorPattern)) {
        validatorPattern.forEach((pattern) => {
          Object.entries(pattern).forEach(([key, value]) => {
            if (Array.isArray(controlOptions.validators)) {
              controlOptions.validators.push(
                this.regexValidator(value as string, key)
              );
            }
          });
        });
      } else {
        controlOptions.validators.push(
          this.regexValidator(validatorPattern, 'pattern')
        );
      }
    }

    return new UntypedFormControl(field.input.value, controlOptions);
  }

  private setSelectValue(field: InputAttributes) {
    return field.input.api || field.input.datasource || field.input.placeholder
      ? null
      : field.input.selected
        ? field.input.selected
        : !field.input.options[0].value
          ? field.input.options[0]
          : field.input.options[0].value;
  }

  private addCheckOnPasswordFields(
    formGroup: UntypedFormGroup,
    inputName: string
  ) {
    if (inputName === this.CONFIRM_PASSWORD) {
      formGroup.addValidators(
        this.verifyPasswordMatch(this.PASSWORD, this.CONFIRM_PASSWORD)
      );
      formGroup.updateValueAndValidity();
    }
  }

  private verifyPasswordMatch(
    password: string,
    confirmPassword: string
  ): ValidatorFn {
    return (formGroup: AbstractControl): {[key: string]: any} | null => {
      const passwordControl = formGroup.get(password);
      const confirmPasswordControl = formGroup.get(confirmPassword);

      if (!passwordControl || !confirmPasswordControl) {
        return null;
      }

      if (passwordControl.pristine || confirmPasswordControl.pristine) {
        return null;
      }

      if (passwordControl.value !== confirmPasswordControl.value) {
        confirmPasswordControl.setErrors({passwordMismatch: true});
        return {passwordMismatch: true};
      } else {
        confirmPasswordControl.setErrors(null);
        return null;
      }
    };
  }

  handleFieldOutput(data: any): void {
    this.outputEvent.emit(data);
  }

  /****  START - REGEX CUSTOM VALIDATOR ****/

  private inputGroupRangeValidator(
    inputGroupConfig: any,
    validation?: {message: string}
  ): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const {min, max} = control?.getRawValue();
      if (
        (typeof min === 'number' && typeof min === 'number' && max < min) ||
        max === 0
      ) {
        let errors: any = {};
        errors['range'] = {
          fieldName: inputGroupConfig.inputGroupKey,
          max: inputGroupConfig.elements.find((e: any) => e.input.key === 'max')
            ?.input.max,
          min: inputGroupConfig.elements.find((e: any) => e.input.key === 'min')
            ?.input.min,
          message: validation?.message || 'range value error'
        };
        return errors;
      } else {
        return null;
      }
    };
  }

  private uniqueFormValidator(
    formArray: FormArray,
    formKey: string,
    currentIndex: number = 0,
    validation?: {message: string}
  ): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const uniqueError = {
        unique: true,
        fieldName: formKey,
        message: validation?.message || 'Unique value error'
      };

      if (formArray) {
        for (let i = formArray.length - 1; i >= 0; i--) {
          let currentForm = (formArray.controls[i] as FormGroup).get(formKey);

          if (!currentForm) continue;

          let remainingFormsValues: any[] = [];
          let remainingForms = formArray.controls
            .filter((_, index) => index != i)
            .map((ctrl) => ctrl as FormGroup);

          remainingForms.forEach((key: AbstractControl) => {
            const formgroup = (key as FormGroup).get(formKey);
            if (formgroup) {
              if (!verifyFormFullFilledAndChildErrors(formgroup).emptyValues) {
                remainingFormsValues.push(
                  (formgroup as FormGroup).getRawValue()
                );
              }
            }
          });

          let currentFormValues: any;
          if (currentForm) currentFormValues = currentForm.getRawValue();

          let notUnique = _.some(remainingFormsValues, (ctrl) =>
            _.isEqual(ctrl, currentFormValues)
          );

          if (notUnique && currentForm) {
            currentForm?.setErrors(uniqueError);
            setNestedErrors(currentForm as FormGroup, {unique: true});
          } else {
            currentForm?.setErrors(null);
            setNestedErrors(currentForm as FormGroup, null, 'unique');
          }
        }
      }

      return control.errors;
    };

    function verifyFormFullFilledAndChildErrors(
      currentForm: AbstractControl<any, any> | null
    ) {
      let valued: any[] = [];
      let errors: any[] = [];

      Object.keys((currentForm as FormGroup)?.controls).forEach((key) => {
        const checkResult = checkEmptyValuesOrErrors(
          (currentForm as FormGroup).controls[key]
        );
        valued = [...valued, checkResult.notEmpty];
        errors = [...errors, checkResult.errors];
      });

      return {
        emptyValues: valued.flat().some((v) => v === false),
        isValid:
          valued.flat().every((v) => v === true) &&
          errors.flat().every((v) => v === null),
        hasChildErrors: errors.flat().some((v) => v !== null)
      };
    }

    function checkEmptyValuesOrErrors(
      formItem: AbstractControl | undefined
    ): any {
      if (formItem instanceof FormGroup) {
        const notEmpty: boolean[] = [];
        const errors: any[] = [];
        Object.keys(formItem.controls).forEach((key) => {
          const findResult = checkEmptyValuesOrErrors(formItem.controls[key]);
          notEmpty.push(findResult.notEmpty);
          errors.push(
            findResult.errors && Array.isArray(findResult.errors)
              ? findResult.errors.flat()
              : findResult.errors
          );
        });
        return {notEmpty, errors};
      }

      if (formItem instanceof FormControl) {
        const value = formItem.getRawValue();
        const errors = formItem.errors;
        if (
          value !== null &&
          typeof value !== 'undefined' &&
          `${value}`.length > 0
        ) {
          return {errors: errors, notEmpty: true};
        }
        return {errors: errors, notEmpty: false};
      }
    }

    function setNestedErrors(
      currentForm: AbstractControl,
      error: any,
      currentValidation?: string
    ) {
      Object.keys((currentForm as FormGroup)?.controls).forEach((key) => {
        setErrors(
          (currentForm as FormGroup).controls[key],
          error,
          currentValidation
        );
      });
    }

    function setErrors(
      formItem: AbstractControl | undefined,
      error: any,
      currentValidation?: string
    ): any {
      if (formItem instanceof FormGroup) {
        Object.keys(formItem.controls).forEach((key) => {
          setErrors(formItem.controls[key], error, currentValidation);
        });
      }

      if (formItem instanceof FormControl) {
        if (!error) {
          if (currentValidation && formItem.hasError(currentValidation)) {
            const {[currentValidation]: removedKey, ...remainingErrors} =
              formItem.errors || {};
            if (remainingErrors && Object.keys(remainingErrors).length) {
              formItem.setErrors(remainingErrors);
              formItem.markAsDirty();
            } else {
              formItem.setErrors(null);
            }
          }
        } else {
          formItem.setErrors(error);
          formItem.markAsDirty();
        }
      }
    }
  }

  private regexValidator(regex: string, errorKey: string): ValidatorFn {
    return (control: AbstractControl): {[key: string]: any} | null => {
      if (!control.value) {
        return null;
      }
      const valid = new RegExp(regex, '').test(control.value);
      if (valid) {
        return null;
      } else {
        const characterError = this.getMismatchedCharacterOnPattern(
          regex,
          control.value
        );
        const error = {
          [errorKey]: {error: true, character: characterError}
        };
        return error;
      }
    };
  }

  private getMismatchedCharacterOnPattern(regex: string, actualValue: string) {
    const pattern = regex.replace('^', '').replace('$', '');
    const characterError = [
      ...actualValue.replace(new RegExp(pattern, 'g'), '')
    ];

    return [...new Set(characterError)];
  }

  /****  END - REGEX CUSTOM VALIDATOR ****/
}
