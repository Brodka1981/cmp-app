import {CustomValidationErrors} from 'libs/shared-lib/src/lib/models/components.models';
import * as moment from 'moment';

export class ValidatorMessagesUtils {
  static required(isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {requiredArray: {}};
    } else {
      return {required: {}};
    }
  }

  static integer(isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {integerArray: {}};
    } else {
      return {integer: {}};
    }
  }

  static hours(isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {hoursArray: {}};
    } else {
      return {hours: {}};
    }
  }

  static minutes(isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {minutesArray: {}};
    } else {
      return {minutes: {}};
    }
  }

  static seconds(isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {secondsArray: {}};
    } else {
      return {seconds: {}};
    }
  }

  static date(isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {dateArray: {}};
    } else {
      return {date: {}};
    }
  }

  static decimal(isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {decimalArray: {}};
    } else {
      return {decimal: {}};
    }
  }

  static decimalInvalidDigits(
    digits: number,
    isArray: boolean
  ): CustomValidationErrors {
    if (isArray) {
      return {decimalInvalidDigitsArray: {digits: digits}};
    } else {
      return {decimalInvalidDigits: {digits: digits}};
    }
  }

  static maximum(value: any, isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {maximumArray: {value: value}};
    } else {
      return {maximum: {value: value}};
    }
  }

  static exclusiveMaximum(
    value: any,
    isArray: boolean
  ): CustomValidationErrors {
    if (isArray) {
      return {exclusiveMaximumArray: {value: value}};
    } else {
      return {exclusiveMaximum: {value: value}};
    }
  }

  static minimum(value: any, isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {minimumArray: {value: value}};
    } else {
      return {minimum: {value: value}};
    }
  }

  static exclusiveMinimum(
    value: any,
    isArray: boolean
  ): CustomValidationErrors {
    if (isArray) {
      return {exclusiveMinimumArray: {value: value}};
    } else {
      return {exclusiveMinimum: {value: value}};
    }
  }

  static minLength(num: number, isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {minLengthArray: {num: num}};
    } else {
      return {minLengthString: {num: num}};
    }
  }

  static minLengthName(num: number, isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {nameMinLength: {num: num}};
    } else {
      return {nameMinLength: {num: num}};
    }
  }

  static fixedLength(num: number, isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {lengthArray: {num: num}};
    } else {
      return {lengthString: {num: num}};
    }
  }

  static maxLength(num: number, isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {maxLengthArray: {num: num}};
    } else {
      return {maxLengthString: {num: num}};
    }
  }

  static maxLengthTag(
    num: number,
    text: string,
    isArray: boolean
  ): CustomValidationErrors {
    debugger;
    if (isArray) {
      return {tagMaxLength: {num: num, text: text}};
    } else {
      return {tagMaxLength: {num: num, text: text}};
    }
  }

  static mustBeTrue(): CustomValidationErrors {
    return {mustBeTrue: {}};
  }

  static regex(isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {regexArray: {}};
    } else {
      return {regex: {}};
    }
  }

  //TODO CORRECT IF ARRAY
  static noStartEndCharacter(
    ch: string,
    isArray: boolean
  ): CustomValidationErrors {
    if (isArray) {
      return {startEndWith: {character: ch}};
    } else {
      return {startEndWith: {character: ch}};
    }
  }

  //TODO CORRECT IF ARRAY
  static atLeastOneLowerCase(isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {lowerCaseLetter: {}};
    } else {
      return {lowerCaseLetter: {}};
    }
  }
  static atLeastOneLetter(isArray: boolean): CustomValidationErrors {
    if (isArray) {
      return {atLeastOneLetter: {}};
    } else {
      return {atLeastOneLetter: {}};
    }
  }

  static stringTaken(): CustomValidationErrors {
    return {nameTaken: {}};
  }
}

export class ValidatorFunctions {
  static regex(value: string, regex: string): boolean {
    const regexp = new RegExp(regex);
    if (!regexp.test(value)) {
      return false;
    }
    return true;
  }

  static isInteger(value: any): boolean {
    if (isNaN(value)) {
      return false;
    }
    if (Math.trunc(value) != value) {
      return false;
    }
    return true;
  }

  static isDecimal(value: any): boolean {
    if (isNaN(value)) {
      return false;
    }
    return true;
  }

  static numOfDecimals(value: any, numOfDecimals: number): boolean {
    if (isNaN(value)) {
      return false;
    }
    if (value) {
      if (Math.trunc(value) != value) {
        if (value.toString().split('.')[1].length > numOfDecimals) {
          return false;
        }
      }
    }
    return true;
  }

  static isDate(value: any, isArray: boolean): CustomValidationErrors | null {
    if (value) {
      //Parse let hours
      let momentValue = moment.utc(value);
      if (!momentValue.isValid()) {
        if (
          !ValidatorFunctions.#checkTimeParts(
            (<string>value).substr(10, 4),
            'T',
            [':'],
            23
          )
        ) {
          return ValidatorMessagesUtils.hours(isArray);
        }
        if (
          !ValidatorFunctions.#checkTimeParts(
            (<string>value).substr(14, 4),
            ':',
            [':'],
            59
          )
        ) {
          return ValidatorMessagesUtils.minutes(isArray);
        }
        if (
          !ValidatorFunctions.#checkTimeParts(
            (<string>value).substr(14, 4),
            ':',
            ['.', '+', 'Z'],
            59
          )
        ) {
          return ValidatorMessagesUtils.seconds(isArray);
        }
        return ValidatorMessagesUtils.date(isArray);
      }
    }
    return null;
  }

  static #checkTimeParts(
    value: string,
    startSeparator: string,
    endSeparators: string[],
    maxValue: number
  ): boolean {
    if (
      value.startsWith(startSeparator) &&
      endSeparators.indexOf(value.substr(3, 1)) >= 0
    ) {
      let intValue = parseInt(value.substr(1, 2));
      if (!isNaN(intValue) && intValue >= 0 && intValue <= maxValue) {
        return true;
      }
    }
    return false;
  }
}
