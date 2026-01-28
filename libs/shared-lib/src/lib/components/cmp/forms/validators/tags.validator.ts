import {AbstractControl, ValidatorFn} from '@angular/forms';
import {ValidatorMessagesUtils} from './validator-utils';
import {CustomValidationErrors} from 'libs/shared-lib/src/lib/models/components.models';
import {StringValidators} from './string.validator';
import {ArrayValidators} from './array.validator';

// @dynamic
export class TagsValidators {
  public static tags = (
    minLength: number = 1,
    maxLength?: number,
    minItems: number = 0
  ): ValidatorFn[] => {
    const ret: ValidatorFn[] = [StringValidators.minLength(minLength, true)];
    if (maxLength) {
      ret.push(StringValidators.maxLength(maxLength, true));
    }
    if (minItems) {
      ret.push(ArrayValidators.minLength(minItems));
    }
    return ret;
  };
}
