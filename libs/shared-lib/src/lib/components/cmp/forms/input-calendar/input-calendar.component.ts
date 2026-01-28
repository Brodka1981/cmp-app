import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  forwardRef,
  Host,
  Input,
  Optional,
  Output,
  SkipSelf
} from '@angular/core';
import {ControlContainer, NG_VALUE_ACCESSOR} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {
  CalendarDates,
  CalendarRange
} from 'libs/shared-lib/src/lib/models/components.models';
import {LanguagesService} from 'libs/shared-lib/src/lib/services/languages/languages.service';
import * as moment from 'moment';
import {TranslocoErrorPipe} from '../../../../core/pipe/transloco-error.pipe';
import {BaseInputComponent} from '../base-input-components';

@Component({
  selector: 'cmp-input-calendar',
  templateUrl: './input-calendar.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpInputCalendarComponent),
      multi: true
    }
  ],
  imports: [TranslocoModule, TranslocoErrorPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpInputCalendarComponent extends BaseInputComponent<
  CalendarRange,
  CalendarRange
> {
  @Input() minDate: string = '0001/01/01';
  @Input() maxDate: string = '2999/12/31';
  @Input() placeholder = 'gg/mm/anno';
  @Input() aruId: string = 'cmp-input-calendar';

  @Input() set startDate(stringDate: string) {
    this.value = {
      to: '',
      ...this.value,
      from: stringDate
    };
  }

  @Input() set endDate(stringDate: string) {
    this.value = {
      from: '',
      ...this.value,
      to: stringDate
    };
  }

  @Input() showApply: boolean = true;

  @Output() onPeriodChange = new EventEmitter<CalendarDates>();
  private _lastValue: CalendarRange = null;
  valueChanged = false;

  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
  }

  protected override toInternalFormat(value: CalendarRange): CalendarRange {
    let ret: CalendarRange = null;
    if (value?.from && value?.to) {
      ret = {
        from: moment(value?.from).format('L'),
        to: moment(value?.to).format('L')
      };
    }
    this._lastValue = ret;
    return ret;
  }

  protected override toExternalFormat(value: CalendarRange): CalendarRange {
    const ret = {
      from: moment(value?.from, 'L').format('YYYY-MM-DD'),
      to: moment(value?.to, 'L').format('YYYY-MM-DD')
    };
    return ret;
  }

  intervalChangedByClick(value: any) {
    if (this.showApply) {
      this.manageIntervalWithApply(value);
    } else {
      this.manageIntervalWithoutApply(value);
    }
  }

  manageIntervalWithApply(value: any) {
    let newValue: CalendarRange = null;
    let setValue: boolean = false;
    if (value?.detail?.startDate && value?.detail?.endDate) {
      if (
        !this._lastValue ||
        this._lastValue.from != value.detail.startDate ||
        this._lastValue.to != value.detail.endDate
      ) {
        setValue = true;
        newValue = {
          from: value.detail.startDate,
          to: value.detail.endDate
        };
      }
    }
    // else {
    //   if (this._lastValue?.from != null || this._lastValue?.to != null) {
    //     setValue = true;
    //   }
    // }
    if (setValue) {
      this.valueChanged = true;
      this._lastValue = newValue;
      this.value = this._lastValue;
    }
  }

  // TODO: implement logic without apply if necessary
  intervalChangedByInput(value: any) {
    if (value?.detail?.inputValue.length === 21) {
      const newValue = <CalendarRange>{
        from: value.detail.inputValue.substring(0, 10),
        to: value.detail.inputValue.substring(11, 21)
      };
      if (
        moment(newValue?.from) > moment(this.minDate) &&
        moment(newValue?.to) < moment(this.maxDate) &&
        moment(newValue?.to) > moment(newValue?.from)
      ) {
        this.value = newValue;
      }
    } else {
      this.value = {
        from: '',
        to: ''
      };
    }

    const a = this.value?.from?.length;
    const b = this.value?.to?.length;
  }

  manageIntervalWithoutApply(value: any) {
    let newValue: CalendarRange = null;
    let setValue: boolean = false;
    if (value?.detail?.startDate && value?.detail?.endDate) {
      if (
        !this.value ||
        this.value.from != value.detail.startDate ||
        this.value.to != value.detail.endDate
      ) {
        setValue = true;
        newValue = {
          from: value.detail.startDate,
          to: value.detail.endDate
        };
      }
    } else {
      if (this.value != null) {
        setValue = true;
      }
    }
    if (setValue) {
      this.value = newValue;
    }
  }

  apply() {
    this.valueChanged = false;
    this.value = this._lastValue;
  }

  emitPeriod() {
    if (this.value?.from?.length && this.value?.to?.length) {
      this.onPeriodChange.emit({
        from: this.value?.from,
        to: this.value?.to
      });
    }
  }
}
