import {AbstractControl} from '@angular/forms';
import {AruInputChoiceInterface} from '@morningstar/morningstar/elements';

export class MultipleButtonChoiceInputs extends Array<AruInputChoiceInterface> {
  constructor(
    private _textPrefix: string = '',
    private _defaultValues: AruInputChoiceInterface
  ) {
    super();
    if (this._textPrefix) {
      this._textPrefix += '.';
    }
  }

  add(text: string, value: any): MultipleButtonChoiceInputs {
    if (text) {
      if (text.indexOf('.') < 0) {
        text = this._textPrefix + text;
      }
    }
    const button = {
      ...this._defaultValues,
      ...{
        text: text,
        value: value
      }
    };
    this.push(button);
    return this;
  }
}

export class ListItem {
  constructor(
    public value: unknown,
    public label: string,
    public disabled?: boolean,
    public isCollapsable?: boolean,
    public checked?: boolean,
    public subChoices?: any[],
    public id?: string,
    public text?: string,
  ) {}
}

export type CalendarRange = CalendarDates | null;

export interface CalendarDates {
  from: string;
  to: string;
}

export declare type CustomValidationErrors = {
  [key: string]: any;
};
export declare type CustomValidationErrorFunc = {
  (control: AbstractControl): CustomValidationErrors | null;
};

export class FormError {
  error: string = '';
  fieldName: string = '';
  translateField: boolean = true;
  params?: any;
  id = new Date();
  num?: number;
}

export class FormErrorBe {
  errorLabel: string = '';
  errorMessage: string = '';
  fieldName: string = '';
  params?: any;
}

export type AruInputState = `${AruInputStateEnum}`;

export enum AruInputStateEnum {
  Default = 'default',
  Danger = 'danger',
  Success = 'success',
  Warning = 'warning'
}
export type Chip = {
  text: string;
};

export type AruInputLookup = {
  filterOnSearch: boolean;
  footerButtons: [];
  inputGroupBehaviour: string;
  inputGroupExpandCollapseButtonPosition: string;
  inputGroupInputChoiceSpace: string;
  inputGroupInputs: AruInputChoiceInterface[];
  length: number;
  inputGroupSelectAll: boolean;
  inputGroupSelectAllText: string;
  inputGroupType: string;
  inputSearchClearInput: boolean;
  inputSearchIsDisabled: boolean;
  inputSearchPlaceholder: string;
  inputSearchShowSearchButton: boolean;
  inputValue: string;
  isReorderable: boolean;
  isResettable: boolean;
  isSearchable: boolean;
  noResultText: string;
  resetOriginalViewButtonText: string;
  selectedInputs: unknown;
  showResultsOnFocus: boolean;
  state: string;
};
