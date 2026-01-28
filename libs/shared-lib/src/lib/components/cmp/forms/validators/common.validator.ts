import {AbstractControl, ValidatorFn} from '@angular/forms';
import {ValidatorMessagesUtils, ValidatorFunctions} from './validator-utils';
import {
  CustomValidationErrorFunc,
  CustomValidationErrors
} from 'libs/shared-lib/src/lib/models/components.models';

// @dynamic
export class CommonValidators {
  public static required(
    control: AbstractControl
  ): CustomValidationErrors | null {
    if (control.value === null || control.value.toString().trim() === '') {
      return ValidatorMessagesUtils.required(false);
    }
    return null;
  }

  public static requiredArray(
    control: AbstractControl
  ): CustomValidationErrors | null {
    if (control.value !== null) {
      for (let i = 0; i < control.value.length; i++) {
        if (
          control.value[i] === null ||
          control.value[i].toString().trim() === ''
        ) {
          return ValidatorMessagesUtils.required(true);
        }
      }
    }
    return null;
  }

  public static regex(regex: string, isArray: boolean = false): ValidatorFn {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value != null) {
        if (isArray) {
          for (let i = 0; i < control.value.length; i++) {
            const value = control.value[i];
            if (!ValidatorFunctions.regex(value, regex)) {
              return ValidatorMessagesUtils.regex(true);
            }
          }
        } else {
          if (!ValidatorFunctions.regex(control.value, regex)) {
            return ValidatorMessagesUtils.regex(false);
          }
        }
      }
      return null;
    };
  }
}
