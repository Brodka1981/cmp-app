import {DatePipe} from '@angular/common';
import {Pipe, PipeTransform, inject} from '@angular/core';
import {LanguagesService} from '../../services/languages/languages.service';

@Pipe({
    name: 'dateFormatter',
    pure: false
})
export class DateFormatterPipe implements PipeTransform {
  private _languagesService = inject(LanguagesService);

  transform(value: any | string): string | null {
    if (!value) return '-';

    const lang = this._languagesService.currentLang?.initial || '';
    const datePipe = new DatePipe(lang.replace('zu_', ''));
    let format = 'dd/MM/yyyy HH:mm:ss';

    if (lang === 'en') {
      format = 'MM/dd/yyyy h:mm:ss a';
    }

    return datePipe.transform(new Date(value), format);
  }
}
