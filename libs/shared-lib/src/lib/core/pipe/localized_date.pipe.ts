import {DatePipe} from '@angular/common';
import {Pipe, PipeTransform, inject} from '@angular/core';
import {LanguagesService} from '../../services/languages/languages.service';

@Pipe({
    name: 'localizedDate',
    pure: false
})
export class LocalizedDatePipe implements PipeTransform {
  private _languagesService = inject(LanguagesService);

  transform(value: any | string, format = 'shortDate'): string | null {
    const datePipe = new DatePipe(
      (this._languagesService.currentLang?.initial || '').replace('zu_', '')
    );
    return value ? datePipe.transform(value, format) : '-';
  }
}
