import {Pipe, PipeTransform, inject} from '@angular/core';
import {LanguagesService} from '../../services/languages/languages.service';
import {Utils} from '../../utils';

@Pipe({
    name: 'dateFormat',
    pure: false
})
export class DateFormatPipe implements PipeTransform {
  private languagesService = inject(LanguagesService);

  transform(item: any) {
    item = this.formatDate(item, this.languagesService.currentLangCode);
    return item;
  }

  formatDate(params: any, lang: string) {
    if (params) {
      Object.keys(params).map((key) => {
        if (key.toLowerCase().includes('datetime')) {
          const {formatDate, value} = params[key];
          if (value) {
            const formattedDate = Utils.DateHelper.format(
              formatDate,
              value,
              lang
            );
            if (typeof formattedDate === 'string') {
              params = {
                ...params,
                ...{date: formattedDate}
              };
            } else {
              params = {
                ...params,
                ...formattedDate.params
              };
            }
          }
        }
      });
    }
    return params;
  }
}
