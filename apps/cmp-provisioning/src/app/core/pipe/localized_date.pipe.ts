import {LanguagesService} from 'shared-lib';
import {DatePipe} from '@angular/common';
import {Pipe, PipeTransform, inject} from '@angular/core';

@Pipe({
    name: 'localizedDate',
    pure: false
})
export class LocalizedDate implements PipeTransform {
  private _languagesService = inject(LanguagesService);

  transform(value: any | string, format = 'shortDate'): string | null {
    const datePipe = new DatePipe(
      (this._languagesService.currentLang?.initial || '').replace('zu_', '')
    );
    return datePipe.transform(value, format);
  }
}
