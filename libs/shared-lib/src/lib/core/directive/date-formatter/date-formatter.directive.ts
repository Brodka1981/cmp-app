import {Directive, ElementRef, Input, OnChanges, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {LanguagesService} from '../../../services/languages/languages.service';
import {Utils} from '../../../utils';
import {DateFormatter} from '../../models/dateFormatter.model';

@Directive({ selector: '[aruDateFormatter]' })
export class DateFormatterDirective implements OnChanges {
  private element = inject(ElementRef);
  private languagesService = inject(LanguagesService);
  private translocoService = inject(TranslocoService);

  @Input('value') value!: string;
  @Input('formatter') formatter!: DateFormatter;
  dateFormatted!: string;
  lang!: string;
  ngOnChanges() {
    this.languagesService.currentLangSubject$.subscribe((lang) => {
      this.lang = lang;
      if (this.formatter && this.formatter.type === 'date' && this.value) {
        const formattedDate = Utils.DateHelper.format(
          this.formatter,
          this.value,
          this.lang
        );

        if (typeof formattedDate === 'object') {
          const {customLabel, params} = formattedDate;
          this.element.nativeElement.textContent =
            this.translocoService.translate(customLabel, params);
        } else {
          this.translocoService.translate(formattedDate);
        }
      }
    });
  }
}
