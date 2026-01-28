import {CalendarState} from '@/apps/cmp-provisioning/src/app/core/enums/calendar-state.enum';
import {
  Component,
  EventEmitter,
  HostListener,
  inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
  ViewEncapsulation
} from '@angular/core';
import {
  AbstractControl,
  AsyncValidatorFn,
  UntypedFormControl,
  UntypedFormGroup,
  ValidationErrors,
  Validators
} from '@angular/forms';
import {TranslocoService} from '@ngneat/transloco';
import {isArray} from 'lodash';
import * as moment from 'moment';
import {
  catchError,
  from,
  map,
  Observable,
  of,
  Subscription,
  switchMap
} from 'rxjs';
import {DateFormatPipe, ProfileService, User} from 'shared-lib';
import {ManageController} from '../../../../controllers/manage-controller/manage.controller';
import {WidgetController} from '../../../../controllers/widget-controller/widget.controller';
import {ManageModeEnum} from '../../../../core/enums/mange-mode-enum';
import {WidgetConfigAction} from '../../../../core/enums/widget-config-action.enum';
import {
  WidgetUpdatePayload,
  widgetValidationBeRequest
} from '../../../../core/models/widgets.model';
import {DynamicService} from '../../../../core/services/dynamic-service/dynamic.service';

@Component({
  selector: 'aru-dynamic-calendar',
  templateUrl: './dynamic-calendar.component.html',
  styleUrls: ['./dynamic-calendar.component.scss'],
  encapsulation: ViewEncapsulation.None,
  standalone: false,
  providers: [DateFormatPipe]
})
export class DynamicCalendarComponent implements OnInit, OnDestroy {
  constructor(
    private readonly translocoService: TranslocoService,
    private readonly widgetController: WidgetController,
    private readonly dateFormatPipe: DateFormatPipe
  ) {
    this.user = this.profileService.userProfile;
  }

  private readonly profileService = inject(ProfileService);
  private readonly dynamicService = inject(DynamicService);
  private readonly manageController = inject(ManageController);

  private fieldControl!: UntypedFormControl; //FormControl non tipizzato
  //private loadCompleteSubscription!: Subscription;
  private updateSubscription!: Subscription;
  protected formGroupRef!: UntypedFormGroup;
  protected beValidationPending = false;
  protected isInvalid: boolean | null = false;
  private readonly user: User;
  protected errors: any | undefined = null;

  protected get id(): string {
    return this.attributes.key;
  }

  protected get inputWrapId(): string {
    return `aru-input-wrap-${String(this.attributes.key).toLowerCase()}`;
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

  private _state: string = 'default';
  protected get state(): any {
    return this._state;
  }
  protected set state(value: any) {
    this._state = value;
  }

  protected get placeholder(): string {
    if (this.attributes.placeholder) {
      return this.translocoService.translate(this.attributes.placeholder);
    } else {
      return '';
    }
  }
  protected get singleDatePicker(): boolean {
    return true;
  }

  protected get format(): string {
    if (this.attributes.format) return this.attributes.format;
    else if (this.user && this.user.language === 'it') return 'DD/MM/YYYY';
    else return 'MM/DD/YYYY';
  }

  private _startDate: string = '';
  protected get startDate(): string {
    return this._startDate;
  }
  protected set startDate(value: string) {
    this.setFormValue(value);
    this._startDate = value;
  }

  protected get maxDate(): string {
    const date = this.attributes.maxDate;
    const isValidFormat = /^\d{4}\/\d{2}\/\d{2}$/.test(date);

    return date && isValidFormat ? date : '';
  }

  protected get minDate(): string {
    const date = this.attributes.minDate;
    const isValidFormat = /^\d{4}\/\d{2}\/\d{2}$/.test(date);

    return date && isValidFormat ? date : '';
  }

  //utcToLocalTime=true: il componente si aspetta da BE come valore in ingresso un date-time in formato ISO con timezone UTC
  //utcToLocalTime=false: il componente si aspetta dal BE come valore in ingresso un date-time in formato ISO col timezone corretto
  protected get utcToLocalTime() {
    return this.attributes.utcToLocalTime || true;
  }
  protected get showApply(): boolean {
    return false;
  }

  @Input() index: number;
  @Input() context: string;
  @Input() attributes: any;
  @Output() handleChangeCalendar = new EventEmitter();

  @ViewChild('aruInputDate') aruInputDate!: any;

  @HostListener('inputValueChange', ['$event']) handleInputValueChange(
    event: any
  ) {
    this.inputValueChange(event);
  }

  private get langCode(): string {
    if (this.translocoService.getActiveLang().toLowerCase().startsWith('en')) {
      return 'en-EN';
    }
    else {
      return 'it-IT';
    }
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
          this.updateCalendar.bind(this),
          payload
        );
      }
    );

    this.initDate();
  }

  ngOnDestroy(): void {
    //this.loadCompleteSubscription?.unsubscribe();
    this.updateSubscription?.unsubscribe();
    this.fieldControl.reset();
    this.formGroupRef.removeControl(this.attributes.key);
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
    )
      this.fieldControl.addAsyncValidators(this.setBEValidator());
  }

  private initDate() {
    
    if (this.attributes.value) { //la data arriva dalla response del BE
      if (this.utcToLocalTime){
        const res = this.convertUTCToLocal(this.attributes.value);
        this.startDate = res;
      } else {
        const res = this.getDatePipe(this.attributes.value);
        this.startDate = res.date;
      }
    } else if (this.attributes.startDate) {
      //la data è impostata nel file yml del template
      const res = this.getDatePipe(this.attributes.startDate);
      this.startDate = res.date;
    }
    else if (this.attributes.currentDate) {//boolean se true imposta la data odierna
      const localDateTime = new Date();
      const localDate = this.getDatePipe(localDateTime.toLocaleDateString());
      this.startDate = localDate?.date ?? '';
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
      const localDate = this.getDatePipe(control.value).date;

      // Evita chiamate inutili se il valore non è cambiato
      if (this.startDate === localDate && !this.fieldControl.dirty) {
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

  private updateDisableCalendar() {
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

  private updateCalendar(payload: WidgetUpdatePayload) {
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
            this.startDate = '';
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

  private validate(dateInput?: any): boolean {
    const calendar: any = document.querySelector(`[aru-id=${this.id}]`);
    let isValidValue: boolean = true;
    let errorMessage: string = '';
    calendar.state = CalendarState.Default;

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

      calendar.state = CalendarState.Danger;
      isValidValue = false;
    }

    if (dateInput === '' && this.attributes.required) {
      const stringKey = `SHELL_FILE.COMPONENTS.VALIDATIONS.REQUIRED`;
      errorMessage = this.translocoService.translate(stringKey, {
        fieldName: this.name
      });
      isValidValue = false;
    } else if (
      typeof dateInput === 'string' &&
      dateInput !== '' &&
      !calendar.isFormatDateValid(dateInput)
    ) {
      const stringKey = `SHELL_FILE.COMPONENTS.VALIDATIONS.DATE`;
      errorMessage = this.translocoService.translate(stringKey, {
        fieldName: this.name
      });
      isValidValue = false;
    }

    if (isValidValue) {
      calendar.state = CalendarState.Success;
      this.showCustomErrorMessage('');
    } else {
      this.showCustomErrorMessage(errorMessage);
      calendar.state = CalendarState.Danger;
      this.fieldControl.setErrors(this.fieldControl.errors || {required: true});
    }

    return isValidValue;
  }

  private showCustomErrorMessage(errorMessage: string) {
    const inputWrap: any = document.getElementById(this.inputWrapId);
    inputWrap.errorMessage = '';
    inputWrap.errorMessage = errorMessage;
  }

  private getDatePipe(date: string) {
    return this.dateFormatPipe.transform({
      dateTime: {
        value: date,
        formatDate: {
          format: 'L',
          splitTime: false
        }
      }
    });
  }

  private convertUTCToLocal(date: string) {
    if (date) {
      try {
        const localDateTime = new Date(date);
        const localDate = localDateTime.toLocaleDateString(this.langCode, {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        });

        return localDate;
      } catch {
        return '';
      }
    } else {
      return '';
    }
  }

  private setFormValue(dateInput: any) {
    
    if (!dateInput || dateInput === '') {
      this.fieldControl.setValue(null);
      return;
    }

    const timeFormat = "HH:mm:ss";

    // Imposta l'ora locale a mezzanotte
    const localMidnight = moment().startOf('day');

    // Calcola l'offset locale in minuti e converti in ore
    const offsetMinutes = localMidnight.utcOffset(); // es. 120 per GMT+2
    const offsetHours = offsetMinutes / 60;

    // Format offset string
    const offsetSign = offsetHours >= 0 ? '+' : '-';
    const offsetStr = `${offsetSign}${Math.abs(offsetHours).toString().padStart(2, '0')}:00`;

    // Combina orario UTC e offset
    const timeWithOffset = `00:00:00${offsetStr}`;

    // Concateno l'orario alla data in formato ISO
    const momentDate = moment(
      `${dateInput} 23:59:59`,
      `${this.format} ${timeFormat}`,
      true
    );
    const isoDate = `${momentDate.toISOString().split('T')[0]}T${timeWithOffset}`;

    // Imposta il valore nel form
    this.fieldControl.setValue(isoDate);
  }

  protected clickDate(event: any) {
    // Caso in cui l'utente seleziona dal Calendar una sola data:
    //  Se la data finale non è presente allora la pongo identica alla data iniziale, il filtro agirà su una unica data (es. 16/05/2024) e non su un range
    //if (!event.detail.endDate) { event.detail.endDate = event.detail.startDate };

    this.startDate = event.detail.startDate;
    //this.endDate = event.detail.endDate

    const From = moment(event.detail.startDate, this.format).toISOString(true);
    const To = moment(event.detail.endDate, this.format).toISOString(true);
    this.handleChangeCalendar.emit({
      valueSelected: {From, To},
      detail: event.detail
    });
  }

  protected inputValueChange(event: any) {
    const inputValue = event.detail.inputValue.split('-');
    event.detail.startDate = inputValue[0];

    this.fieldControl.markAsDirty();

    if (this.validate(inputValue[0])) {
      this.clickDate(event);
    }
  }

  protected clearSelectedValue() {
    // Pulizia campo di valorizzazione del filtro corrente selezionato (secondo filtro di scelta)
    if (this.aruInputDate) {
      this.startDate = '';
    }
  }

  protected input(event: any) {}
  protected keydown(event: any) {}
  protected keyup(event: any) {}
  protected blur(event: any) {}
}
