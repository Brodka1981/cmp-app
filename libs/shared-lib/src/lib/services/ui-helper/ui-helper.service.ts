import {Injectable} from '@angular/core';
import {MultipleButtonChoiceInputs} from '../../models/components.models';
import {AruInputChoiceInterface} from '@morningstar/morningstar/elements';

@Injectable({
  providedIn: 'root'
})
export class UiHelperService {
  constructor() {}

  private static defaultValue: AruInputChoiceInterface = {
    type: 'button',
    buttonKind: 'outline',
    buttonSize: 'md',
    buttonSkin: 'secondary',
    buttonBorderRadius: '2xs',
    buttonBorderSize: 1
  };
  public createButtonList(
    textPrefix: string,
    defaultValues?: AruInputChoiceInterface
  ): MultipleButtonChoiceInputs {
    defaultValues = {...UiHelperService.defaultValue, ...(defaultValues || {})};
    const buttonList = new MultipleButtonChoiceInputs(
      textPrefix,
      defaultValues
    );
    return buttonList;
  }
}
