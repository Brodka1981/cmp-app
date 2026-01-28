import {AbstractControl} from '@angular/forms';
import * as moment from 'moment';

export function ValidateCalendar(control: AbstractControl) {
  if (control.value) {
    const dates = control.value.split('-');
    const start = moment(dates[0], 'DD/MM/YYYY');
    const end = moment(dates[1], 'DD/MM/YYYY');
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
