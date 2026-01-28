import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  OnInit,
  Output
} from '@angular/core';
import * as moment from 'moment';

@Component({
  selector: 'aru-calendar-custom-2',
  templateUrl: './calendar-custom.component.html',
  styleUrls: ['./calendar-custom.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CalendarCustomComponent implements OnInit {
  @Input() isDisabled = false;
  @Input() state = 'default';
  @Input() placeholder = 'gg/mm/aaaa - gg/mm/aaaa';
  @Input() singleDatePicker = false;
  @Input() format = 'DD/MM/YYYY';
  @Input() minDate = '';
  @Input() maxDate = '';
  @Input() startDate = '';
  @Input() endDate = '';

  @Output() handleChangeCalendar = new EventEmitter();

  maxSelect = moment().format('DD/MM/YYYY');
  minSelect = moment().subtract(1, 'month').format('DD/MM/YYYY');

  ngOnInit(): void {}

  clickDate(event: any) {
    const From = moment(event.detail.startDate, this.format);
    const To = moment(event.detail.endDate, this.format);
    console.log('changed2', From, To);
    this.handleChangeCalendar.emit({
      valueSelected: {From, To},
      detail: event.detail
    });
  }

  inputValueChange(event: any) {
    const inputValue = event.detail.inputValue.split('-');
    console.log('changed', inputValue[0], inputValue[1]);
    event.detail.startDate = inputValue[0];
    event.detail.endDate = inputValue[1];
    this.clickDate(event);
  }
}
