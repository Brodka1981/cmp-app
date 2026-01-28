import * as moment from 'moment';
import {DateFormatter} from '../core/models/dateFormatter.model';

export class DateHelper {
  public static format(
    formatter: DateFormatter,
    value: string,
    locale: string
  ) {
    let date = moment.parseZone(value).local().locale(locale);
    let dateFormatted = date.format(formatter.format);
    if (moment(Date.parse(value), true).isValid()) {
      if (formatter.splitTime) {
        return this.splitTimeFromDate(formatter, date, locale);
      } else {
        if (formatter.customLabel) {
          return {
            customLabel: formatter.customLabel,
            params: {date: dateFormatted}
          };
        } else {
          return dateFormatted;
        }
      }
    } else {
      return value;
    }
  }

  public static splitTimeFromDate(
    formatter: DateFormatter,
    dateTime: moment.Moment,
    locale: string
  ) {
    const date = dateTime.locale(locale).format('L');
    const time = dateTime.locale(locale).format('HH.mm');

    if (formatter.customLabel) {
      return {
        customLabel: formatter?.customLabel,
        params: {date: date, time: time}
      };
    } else {
      return {
        customLabel: dateTime.toString(),
        params: {date: date, time: time}
      };
    }
  }
}
