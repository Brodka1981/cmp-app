import { AfterViewInit, Component, EventEmitter, HostListener, inject, Input, OnDestroy, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, UntypedFormControl, UntypedFormGroup, ValidationErrors, Validators } from '@angular/forms';
import { TranslocoService } from '@ngneat/transloco';
import { catchError, from, map, Observable, of, Subscription, switchMap } from 'rxjs';
import { WidgetController } from '../../../controllers/widget-controller/widget.controller';
import { ManageModeEnum } from '../../../core/enums/mange-mode-enum';
import { WidgetConfigAction } from '../../../core/enums/widget-config-action.enum';
import { WidgetUpdatePayload, widgetValidationBeRequest } from '../../../core/models/widgets.model';
import * as moment from 'moment';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';
import { isArray } from 'lodash';

@Component({
  selector: 'aru-dynamic-time-picker',
  templateUrl: './dynamic-time-picker.component.html',
  styleUrl: './dynamic-time-picker.component.scss',
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class DynamicTimePickerComponent
  implements OnInit, OnDestroy, AfterViewInit
{
  @Input() index: number;
  @Input() attributes: any;
  @Input() context: string;
  @Output() handleChangeTime = new EventEmitter();
  
  @HostListener('inputValueChange', ['$event']) handleInputValueChange(
    event: any
  ) {
    this.inputValueChange(event);
  }

  constructor(
    private readonly translocoService: TranslocoService,
    private readonly widgetController: WidgetController
  ) {}

  private readonly hourDefault = '00';
  private readonly minuteDefault = '00';

  private readonly dynamicService = inject(DynamicService);
  private readonly manageController = inject(ManageController);
  private fieldControl!: UntypedFormControl; //FormControl non tipizzato
  //private loadCompleteSubscription!: Subscription;
  private updateSubscription!: Subscription;
  protected formGroupRef!: UntypedFormGroup;
  protected beValidationPending = false;
  protected isInvalid: boolean | null = false;
  protected errors: any | undefined = null;

  protected get id(): string {
    return this.attributes.key;
  }

  protected get inputWrapId(): string {
    return `aru-input-wrap-${this.attributes.key}`;
  }

  protected get name(): string {
    return (
      this.translocoService.translate(this.attributes.label) ||
      this.attributes.key
    );
  }

  protected get isDisabled(): boolean {
    return this.attributes.disabled || false;
  }

  protected get state(): string {
    return 'default';
  }

  protected get size(): string {
    return this.attributes.size || 'md';
  }

  private _hour: string = this.hourDefault;
  protected get hour(): string {
    return this._hour;
  }

  protected set hour(value: string) {
    this._hour = value;
  }

  private _minute: string = this.minuteDefault;
  protected get minute(): string {
    return this._minute;
  }
  protected set minute(value: string) {
    this._minute = value;
  }

  protected get time(): string {
    if (this.utcToLocalTime) {
      // Imposta l'ora locale a mezzanotte
      const localMidnight = moment().startOf('day');

      // Calcola l'offset locale in minuti e converti in ore
      const offsetMinutes = localMidnight.utcOffset(); // es. 120 per GMT+2
      const offsetHours = offsetMinutes / 60;
      const offsetSign = offsetHours >= 0 ? '+' : '-';
      const offsetStr = `${offsetSign}${Math.abs(offsetHours).toString().padStart(2, '0')}:00`;

      // Combina orario UTC e offset
      const timeWithOffset = `${this.hour}:${this.minute}:00${offsetStr}`;
      const isoDate = new Date().toISOString().split("T")[0];      
      return `${isoDate}T${timeWithOffset}`;
    } else {
      return moment(`${this.hour}:${this.minute}:00`, 'HH:mm:ss').format(
        this.format
      );
    }
  }

  private _inputMin: string = '00:00';
  protected get inputMin(): string {
    return this.attributes.inputMin || this._inputMin;
  }

  protected set inputMin(value: string) {
    this._inputMin = value;
  }

  private _inputMax: string = '23:59';
  protected get inputMax() {
    return this.attributes.inputMax || this._inputMax;
  }
  protected set inputMax(value: string) {
    this._inputMax = value;
  }

  protected get format(): string {
    return this.attributes.format || 'HH:mm';
  }

  private _selectedTime: string = '';
  protected get selectedTime(): string {
    return this._selectedTime;
  }
  protected set selectedTime(value: string) {
    this._selectedTime = value;
  }

  //utcToLocalTime=true: il componente si aspetta da BE come valore in ingresso un date-time  in formato ISO con timezone UTC
  //utcToLocalTime=false: il componente si aspetta dal BE una valore hh:mm col timezone corretto
  protected get utcToLocalTime() {
    return this.attributes.utcToLocalTime || true;
  }
  
  private get langCode(): string {
    if (this.translocoService.getActiveLang().toLowerCase().startsWith('en') ){
      return 'en-EN';
    }
    else{
      return 'it-IT';
    }
  }

  protected validators: any[] = [];

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
    this.fieldControl.reset();
    this.formGroupRef.removeControl(this.attributes.key);
  }

  ngOnInit(): void {
    this.fieldControl = this.formGroupRef.get(
      this.attributes.key
    ) as UntypedFormControl;

    this.setValidators();

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.attributes?.observeScope,
          this.context,
          this.updateTime.bind(this),
          payload
        );
      }
    );

    this.initTime();
  }

  ngAfterViewInit(): void {
    if (this.widgetController.getParsingMode() != ManageModeEnum.Edit) {
      if (this.attributes.validationBE)
        this.fieldControl.addAsyncValidators(this.setBEValidator());
    }

    if (
      this.widgetController.getParsingMode() == ManageModeEnum.Edit &&
      this.attributes.validationBE &&
      !this.attributes.disabledOnEdit
    ) {
      this.fieldControl.addAsyncValidators(this.setBEValidator());
    }
  }
  private initTime() {
    if (this.attributes.value) {
      if (this.utcToLocalTime ){
        const localTime = this.convertUTCToLocal(this.attributes.value);
        this.timeSplit(localTime);
      } else {
        this.timeSplit(this.attributes.value);
      }
    } else {
      if (this.attributes.hour) {
        this.hour = String(this.attributes.hour).padStart(2, '0');
      }
      if (this.attributes.minute) {
        this.minute = String(this.attributes.minute).padStart(2, '0');
      }
    }

    if (this.attributes.required) {
      this.fieldControl.setValue(this.time);
    }
  }

  private timeSplit(timeString: string) {
    const match = RegExp(/(\D+)/).exec(timeString); // cerca il primo separatore non numerico
    const separator = match ? match[0] : ':';

    const timeParts = timeString.split(separator);
    if (timeParts.length >= 2) {
      this.hour = String(timeParts[0]).padStart(2, '0');
      this.minute = String(timeParts[1]).padStart(2, '0');
    }
  }

  private convertUTCToLocal(utcDateTime: string) {
    if (utcDateTime) {
      try {
        const localDateTime = new Date(utcDateTime);
        const localTime = localDateTime.toLocaleTimeString
          ( this.langCode, {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
          });

        return localTime;
      } catch {
        return '';
      }
    } else {
      return '';
    }
  }

  private updateTime(payload: WidgetUpdatePayload) {
    let observe = null;

    if (payload.key === this.attributes?.observe) {
      observe = this.attributes.observe;
    }

    if (observe) {
      if (payload.value !== null && this.attributes.observeCallback)
        this.verifyObservedCallback(
          this.attributes.observeCallback,
          payload.value
        );
    }
  }

  private updateDisableTime() {
    if (this.widgetController.getParsingMode() == ManageModeEnum.Edit) {
      if (this.attributes.disabled && this.attributes.disabledOnEdit) {
        this.fieldControl.disable();
      } else {
        this.fieldControl.enable({
          emitEvent: false
        });
      }
    }
  }

  private verifyObservedCallback(callbackData?: any, observedValue?: any) {
    if (callbackData && callbackData.if && observedValue !== null) {
      let callBackActions =
        callbackData.if === observedValue ||
        (callbackData.if === 'valued' && observedValue)
          ? callbackData.then
          : callbackData.else;
      callBackActions?.forEach((action: any) => {
        this.execObservedCallback(action);
      });
    }
  }

  private execObservedCallback(callBackAction: any) {
    switch (callBackAction) {
      case WidgetConfigAction.Hide:
        /* TO DO - Check on accordion summary */
        this.attributes.hidden = true;
        break;
      case WidgetConfigAction.Show:
        this.attributes.hidden = false;
        break;
      case WidgetConfigAction.Disable:
        this.attributes.disabled = true;
        this.fieldControl.disable();
        break;
      case WidgetConfigAction.Enable:
        if (this.widgetController.getParsingMode() === ManageModeEnum.Edit) {
          if (this.attributes.disabledOnEdit) {
            this.attributes.disabled = true;
            this.fieldControl.disable();
          }
        } else {
          delete this.attributes.disabled;
          if (this.fieldControl.getRawValue() !== null) {
            this.clearSelectedValue();
            this.fieldControl.enable({
              emitEvent: true
            });
          } else {
            this.fieldControl.enable({
              emitEvent: false
            });
          }
        }
        break;
      case WidgetConfigAction.Reset:
        if (this.widgetController.getParsingMode() === ManageModeEnum.Edit) {
          if (this.attributes.disabled && this.attributes.disabledOnEdit)
            return;
        }
        this.fieldControl.reset('');
        this.clearSelectedValue();
        //this.errors = null;
        break;
      case WidgetConfigAction.Required:
        this.fieldControl.addValidators(Validators.required);
        this.fieldControl.updateValueAndValidity();
        break;
      case WidgetConfigAction.NotRequired:
        this.fieldControl.removeValidators(Validators.required);
        this.fieldControl.updateValueAndValidity();
        break;
      default:
        break;
    }
  }

  private setValidators() {
    if (this.attributes.required) {
      this.fieldControl.addValidators(Validators.required);
    } else {
      this.fieldControl.removeValidators(Validators.required);
    }
    this.fieldControl.updateValueAndValidity();
  }

  private setBEValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (this.time === this.selectedTime) {
        return of(this.fieldControl.errors);
      }

      const {
        verb,
        service,
        url,
        body,
        onEdit,
        filterErrorByKey,
        filterError
      }: widgetValidationBeRequest = this.attributes.validationBE;

      this.beValidationPending = true;

      return from(
        this.widgetController.setValidationRequestParams(url, body, onEdit, {
          [this.attributes.key]: control.value
        })
      ).pipe(
        switchMap(({newUrl, newBody}) =>
          this.dynamicService
            .dynamicAction(service, verb, newUrl, false, newBody)
            .pipe(
              map(() => {
                this.beValidationPending = false;
                this.errors = null;
                this.validate();
                return null;
              }),
              catchError((err) => {
                this.beValidationPending = false;
                this.errors = this.widgetController.filterErrors(
                  err,
                  filterErrorByKey,
                  filterError,
                  this.index
                );
                this.validate();
                return of(this.errors);
              })
            )
        )
      );
    };
  }

  private validate(inputTime?: any): boolean {
    const timer: any = document.querySelector(`[id=aru-input-wrap-${this.id}]`);
    let isValidValue: boolean = true;
    let errorMessage: string = '';
    timer.state = 'default';

    if (this.attributes.validationBE && this.errors) {
      if (isArray(this.errors.errorBe) && this.errors.errorBe.length > 0) {
        if (this.errors.errorBe[0].errorLabel) {
          errorMessage = this.translocoService.translate(
            this.errors.errorBe[0].errorLabel
          );
        }

        if (errorMessage === '' && !this.errors.errorBe[0].errorMessage) {
          errorMessage = this.errors.errorBe[0].errorMessage;
        }
      }

      timer.state = 'danger';
      this.showCustomErrorMessage(errorMessage);
      this.fieldControl.setErrors(this.fieldControl.errors || {required: true});
    } else {
      this.selectedTime = this.time;
      timer.state = 'success';
      this.showCustomErrorMessage('');
    }

    return isValidValue;
  }

  private showCustomErrorMessage(errorMessage: string) {
    const inputWrap: any = document.getElementById(this.inputWrapId);
    inputWrap.errorMessage = '';
    inputWrap.errorMessage = errorMessage;
  }

  private clearSelectedValue() {
    this.hour = this.hourDefault;
    this.minute = this.minuteDefault;
  }

  protected inputValueChange(event: any) {
    const timeParts = event.detail.inputValue.split(':');
    this.hour = timeParts[0].padStart(2, '0');
    this.minute = timeParts[1].padStart(2, '0');
    const second = '00';
    this.fieldControl.markAsDirty();
    this.fieldControl.setValue(this.time);

    this.handleChangeTime.emit({
      time: {hours: this.hour, minutes: this.minute, seconds: second}
    });
  }
}
