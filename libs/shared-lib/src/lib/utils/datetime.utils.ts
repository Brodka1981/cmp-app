import * as moment from 'moment';

// @dynamic
export class DatetimeUtils {
  public static toDate = (value: string, isUtc: boolean = true): string => {
    if (value) {
      if (isUtc) {
        return moment.utc(value).local().format('L');
      } else {
        return moment(value, 'YYYY-MM-DD').format('L');
      }
    }
    return value;
  };

  public static toDateTime = (value: string): string => {
    if (value) {
      return moment.utc(value).local().format('L LTS');
    }
    return value;
  };

  public static toTime = (value: string): string => {
    if (value) {
      return moment.utc(value).local().format('LTS');
    }
    return value;
  };

  public static toShortTime = (value: string, isPeriod = false): string => {
    if (value) {
      if (!isPeriod) return moment(value).local().format('LT');
      else return moment(value).format('LT');
    }
    return value;
  };

  public static toTimeSpan = (value: number): string => {
    const duration = moment.duration(value);
    let ret: string = '';
    const dateParts = {
      hours: duration.asHours(),
      minutes: duration.minutes(),
      seconds: duration.seconds()
    };
    ret = ret + Math.trunc(dateParts.hours) + ':';
    if (dateParts.minutes < 10) {
      ret = ret + '0';
    }
    ret = ret + dateParts.minutes + ':';
    if (dateParts.seconds < 10) {
      ret = ret + '0';
    }
    ret = ret + dateParts.seconds;
    return ret;
  };
}
