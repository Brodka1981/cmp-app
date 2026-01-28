import {trigger} from '@angular/animations';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  Output
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import * as moment from 'moment';

@Component({
  selector: 'aru-calendar-custom',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss'],
  animations: [trigger('inputValueChange', [])],
  imports: [TranslocoModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CalendarComponent {
  today = moment().format('DD/MM/YYYY');

  @Input() isDisabled = false;
  @Input() state = 'default';
  //@Input() placeholder = 'SHARED_FILE.SHARED.CALENDAR_PLACEHOLDER';
  @Input() placeholder = 'gg/mm/aaaa';
  @Input() placeholderStart = 'gg/mm/aaaa';
  @Input() placeholderEnd = 'gg/mm/aaaa';
  @Input() singleDatePicker = false;
  @Input() format = 'DD/MM/YYYY';
  @Input() minDate: any;
  @Input() maxDate: any;
  @Input() startDate: string = '';
  @Input() endDate: string = '';
  @Output() handleChangeCalendar = new EventEmitter();

  clickDate(event: any) {
    const From = moment(event.detail.startDate, this.format).toISOString(true);
    const To = moment(event.detail.endDate, this.format).toISOString(true);
    this.handleChangeCalendar.emit({
      valueSelected: {From, To},
      detail: event.detail
    });
  }

  inputValueChange(event: any) {
    const inputValue = event.detail.inputValue.split('-');
    event.detail.startDate = inputValue[0];
    event.detail.endDate = inputValue[1];
    if (
      event.detail.startDate &&
      event.detail.startDate !== '' &&
      event.detail.endDate &&
      event.detail.endDate !== ''
    )
      this.clickDate(event);
  }

  input(event: any) {
    //console.log('input-->', event)
  }
  keydown(event: any) {
    //console.log('keydown-->', event.target.value)
  }
  keyup(event: any) {
    //console.log('keyup-->', event.target.value)
  }
  blur(event: any) {
    //console.log('blur-->', event.target.value)
  }
}
