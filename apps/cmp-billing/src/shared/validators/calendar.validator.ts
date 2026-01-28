import {AbstractControl} from '@angular/forms';
import * as moment from 'moment';
import {CalendarDates} from 'shared-lib';

export function ValidateCalendar(control: AbstractControl<CalendarDates>) {
  if (control.value.from.length && control.value.to.length) {
    const dates = control.value;
    const start = moment(dates.from, 'YYYY/MM/DD');
    const end = moment(dates.to, 'YYYY/MM/DD');
    const max = moment();
    const min = moment().subtract(18, 'month');

    if (
      start.isValid() &&
      end.isValid() &&
      start.isSameOrAfter(min) &&
      start.isSameOrBefore(end) &&
      end.isSameOrBefore(max) &&
      end.isSameOrAfter(min)
    ) {
      return null;
    } else {
      return {invalidUrl: true};
    }
  }

  return {invalidUrl: true};
}
