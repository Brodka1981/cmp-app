import { Component, CUSTOM_ELEMENTS_SCHEMA, EventEmitter, forwardRef, HostListener, Input, Output } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { TranslocoModule } from '@ngneat/transloco';
import { TranslocoErrorPipe } from 'libs/shared-lib/src/lib/core/pipe/transloco-error.pipe';

@Component({
  selector: 'cmp-time-picker',
  templateUrl: './time-picker.component.html',
  styleUrls: ['./time-picker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpTimePickerComponent),
      multi: true
    }
  ],
  standalone: true,
  imports: [TranslocoModule, TranslocoErrorPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpTimePickerComponent {
  format = 'hh:mm';
  @Input() isDisabled = false;
  @Input() placeholder = 'hh:mm';
  @Input() singleDatePicker = false;
  @Input() state = 'default';
  @Input() size = 'md';
  @Input() hour = '00';
  @Input() minute = '00';
  @Input() inputMin: string | null = null;
  @Input() inputMax: string | null = null;
  @Input() validators: any[] = [];
  @Output() handleChangeTime = new EventEmitter();

  @HostListener('inputValueChange', ['$event']) handleInputValueChange(
    event: any
  ) {
    this.inputValueChange(event);
  }

  inputValueChange(event: any) {
    let times = event.detail.inputValue.split(':');
    const hours = parseInt(times[0]);
    const minutes = parseInt(times[1]);
    const seconds = 0;
    this.handleChangeTime.emit(
      {
        time: { hours, minutes, seconds },
      }
    );
  }
}
