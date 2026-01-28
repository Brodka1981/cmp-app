import {AbstractControl, AsyncValidatorFn} from '@angular/forms';
import {CustomValidationErrors, ValidatorMessagesUtils} from 'shared-lib';
import {ApikeysService} from '@/apps/cmp-apikeys/src/app/service/apikeys-service/apikeys.service';
import {Observable} from 'rxjs/internal/Observable';
import {map} from 'rxjs';

export class ApikeyValidator {
  static nameTaken = (apikeyService: ApikeysService): AsyncValidatorFn => {
    return (
      control: AbstractControl
    ): Observable<CustomValidationErrors | null> => {
      return apikeyService.getApiKeyList().pipe(
        map((resp) => {
          const isTaken = resp.values.some(
            (apikey: any) => apikey.name === control.value
          );
          return isTaken ? ValidatorMessagesUtils.stringTaken() : null;
        })
      );
    };
  };
}
