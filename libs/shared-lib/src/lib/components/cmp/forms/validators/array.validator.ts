import {AbstractControl, ValidatorFn} from '@angular/forms';
import {ValidatorMessagesUtils} from './validator-utils';
import {
  CustomValidationErrorFunc,
  CustomValidationErrors
} from 'libs/shared-lib/src/lib/models/components.models';

// @dynamic
export class ArrayValidators {
  public static minLength = (minLength: number): ValidatorFn => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value != null && control.value.length < minLength) {
        return ValidatorMessagesUtils.minLength(minLength, true);
      }
      return null;
    };
  };
  public static maxLength = (maxLength: number): ValidatorFn => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value != null && control.value.length > maxLength) {
        return ValidatorMessagesUtils.maxLength(maxLength, true);
      }
      return null;
    };
  };
  public static minLengthIf = (
    minLength: number,
    condition: () => boolean
  ): CustomValidationErrorFunc | null => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      try {
        if (!condition()) {
          return null;
        }
      } catch (e) {
        return null;
      }
      if (control.value != null && control.value.length < minLength) {
        return ValidatorMessagesUtils.maxLength(minLength, true);
      }
      return null;
    };
  };
  public static maxLengthIf = (
    maxLength: number,
    condition: () => boolean
  ): CustomValidationErrorFunc | null => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      try {
        if (!condition()) {
          return null;
        }
      } catch (e) {
        return null;
      }
      if (control.value != null && control.value.length > maxLength) {
        return ValidatorMessagesUtils.maxLength(maxLength, true);
      }
      return null;
    };
  };
}
