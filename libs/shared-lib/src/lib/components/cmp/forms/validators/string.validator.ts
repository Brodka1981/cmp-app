import {AbstractControl, ValidatorFn} from '@angular/forms';
import {ValidatorMessagesUtils} from './validator-utils';
import {CustomValidationErrors} from 'libs/shared-lib/src/lib/models/components.models';

// @dynamic
export class StringValidators {
  static minLength = (
    minLength: number,
    isArray: boolean = false
  ): ValidatorFn => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value != null) {
        if (isArray) {
          for (let i = 0; i < control.value.length; i++) {
            if (
              control.value[i] == null ||
              control.value[i].length < minLength
            ) {
              return ValidatorMessagesUtils.minLength(minLength, false);
            }
          }
        } else {
          if (control.value.length < minLength) {
            return ValidatorMessagesUtils.minLength(minLength, false);
          }
        }
      }
      return null;
    };
  };

  static minLengthName = (
    minLength: number,
    isArray: boolean = false
  ): ValidatorFn => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value != null) {
        if (isArray) {
          for (let i = 0; i < control.value.length; i++) {
            if (
              control.value[i] == null ||
              control.value[i].length < minLength
            ) {
              return ValidatorMessagesUtils.minLengthName(minLength, false);
            }
          }
        } else {
          if (control.value.length < minLength) {
            return ValidatorMessagesUtils.minLengthName(minLength, false);
          }
        }
      }
      return null;
    };
  };

  static maxLength = (
    maxLength: number,
    isArray: boolean = false
  ): ValidatorFn => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value != null) {
        if (isArray) {
          for (let i = 0; i < control.value.length; i++) {
            if (
              control.value[i] == null ||
              control.value[i].length > maxLength
            ) {
              return ValidatorMessagesUtils.maxLength(maxLength, false);
            }
          }
        } else {
          if (control.value.length > maxLength) {
            return ValidatorMessagesUtils.maxLength(maxLength, false);
          }
        }
      }
      return null;
    };
  };

  static maxLengthTag = (
    maxLength: number,
    text: string,
    isArray: boolean = false
  ): ValidatorFn => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value != null) {
        if (isArray) {
          for (let i = 0; i < control.value.length; i++) {
            if (
              control.value[i] == null ||
              control.value[i].length > maxLength
            ) {
              return ValidatorMessagesUtils.maxLengthTag(
                maxLength,
                text,
                false
              );
            }
          }
        } else {
          if (control.value.length > maxLength) {
            return ValidatorMessagesUtils.maxLengthTag(maxLength, text, false);
          }
        }
      }
      return null;
    };
  };

  static noStartEndChar = (
    ch: string,
    isArray: boolean = false
  ): ValidatorFn => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value != null) {
        if (isArray) {
          for (let i = 0; i < control.value.length; i++) {
            if (control.value[i] === null || /^-|-$/.test(control.value)) {
              return ValidatorMessagesUtils.noStartEndCharacter(ch, true);
            }
          }
        } else {
          if (/^-|-$/.test(control.value)) {
            return ValidatorMessagesUtils.noStartEndCharacter(ch, false);
          }
        }
      }
      return null;
    };
  };

  static atLeastOneLowerCase = (isArray: boolean = false): ValidatorFn => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value != null) {
        if (isArray) {
          for (let i = 0; i < control.value.length; i++) {
            if (control.value[i] === null || !/[a-z]/.test(control.value)) {
              return ValidatorMessagesUtils.atLeastOneLowerCase(true);
            }
          }
        } else {
          if (!/[a-z]/.test(control.value)) {
            return ValidatorMessagesUtils.atLeastOneLowerCase(false);
          }
        }
      }
      return null;
    };
  };

  static atLeastOneLetter = (isArray: boolean = false): ValidatorFn => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value != null) {
        if (isArray) {
          for (let i = 0; i < control.value.length; i++) {
            if (control.value[i] === null || !/[a-zA-Z]/.test(control.value)) {
              return ValidatorMessagesUtils.atLeastOneLetter(true);
            }
          }
        } else {
          if (!/[a-zA-Z]/.test(control.value)) {
            return ValidatorMessagesUtils.atLeastOneLetter(false);
          }
        }
      }
      return null;
    };
  };

  static regexValidator(
    regex: string,
    isArray: boolean = false,
    pattern: string = 'pattern'
  ): ValidatorFn {
    const getMismatchedCharacterOnPattern = (
      regex: string,
      actualValue: string
    ) => {
      const pattern = regex.replace('^', '').replace('$', '');
      const characterError = [
        ...actualValue.replace(new RegExp(pattern, 'g'), '')
      ];

      return [...new Set(characterError)];
    };

    return (control: AbstractControl): CustomValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const value = isArray
        ? (control.value as string[])[control.value.length - 1]
        : control.value;
      const valid = new RegExp(regex, '').test(value);
      if (valid) {
        return null;
      } else {
        const characterError = getMismatchedCharacterOnPattern(regex, value);

        const error = {
          [pattern]: {character: characterError}
        };
        return error;
      }
    };
  }

  //ngx-chips automatically removes duplicates. maybe useful with morningstar
  static tagTaken = (): ValidatorFn => {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (!control.value || control.value.length === 0) {
        return null;
      } else {
        const last = (control.value as string[])[control.value.length - 1];
        const otherElements = control.value.slice(0, -1);
        if (otherElements.includes(last)) {
          return ValidatorMessagesUtils.stringTaken();
        }
        return null;
      }
    };
  };
}
