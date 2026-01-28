import {AbstractControl} from '@angular/forms';
import {ValidatorMessagesUtils} from './validator-utils';
import {CustomValidationErrors} from 'libs/shared-lib/src/lib/models/components.models';

export class BooleanValidators {
  public static mustBeTrue(
    control: AbstractControl
  ): CustomValidationErrors | null {
    if (control.value != null && control.value === false) {
      return ValidatorMessagesUtils.mustBeTrue();
    }
    return null;
  }
}
