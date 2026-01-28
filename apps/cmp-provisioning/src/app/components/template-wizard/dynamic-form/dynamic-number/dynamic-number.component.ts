import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject
} from '@angular/core';
import {
  AbstractControl,
  AsyncValidatorFn,
  UntypedFormControl,
  UntypedFormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import {
  Observable,
  Subscription,
  catchError,
  combineLatest,
  distinctUntilChanged,
  finalize,
  from,
  map,
  of,
  switchMap
} from 'rxjs';
import {ManageController} from '../../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../../controllers/widget-controller/widget.controller';
import {ManageModeEnum} from '../../../../core/enums/mange-mode-enum';
import {WidgetConfigAction} from '../../../../core/enums/widget-config-action.enum';
import {
  WidgetUpdatePayload,
  widgetValidationBeRequest
} from '../../../../core/models/widgets.model';
import {DynamicService} from '../../../../core/services/dynamic-service/dynamic.service';

const MAX_LENGTH = 15;

@Component({
  selector: 'aru-dynamic-number',
  templateUrl: './dynamic-number.component.html',
  styleUrls: ['./dynamic-number.component.scss'],
  standalone: false
})
export class DynamicNumberComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private dynamicService = inject(DynamicService);
  private manageController = inject(ManageController);

  @Input() index: number;
  @Input() attributes: any;
  @Input() formGroupRef!: UntypedFormGroup;
  @Input() context: string;
  @Output() outputEvent = new EventEmitter();

  fieldControl!: UntypedFormControl;
  loader = false;
  beValidationPending = false;
  currentValue: string | null = null;
  valueToValidate: string | null = null;
  selectedNumber = '';
  isValid: boolean | null = null;
  errors: any | undefined = null;
  updateSubscription!: Subscription;
  valueChangeSubscription!: Subscription;

  ngOnInit(): void {
    this.fieldControl = this.formGroupRef?.get(
      this.attributes.key
    ) as UntypedFormControl;

    this.initNumber(
      this.attributes.onInit,
      this.attributes.observe,
      undefined,
      this.attributes.observeCallback
    );
    this.updateNumberDataHandler();

    combineLatest([
      this.fieldControl?.valueChanges,
      this.fieldControl?.statusChanges
    ])
      .pipe(
        map((n) => {
          this.errors = this.fieldControl?.errors;
          return n;
        }),
        distinctUntilChanged()
      )
      .subscribe(([value, status]) => {
        this.isValid = this.checkInputIsValid(value);
        if (this.errors) this.currentValue = null;
        if (!this.attributes.validationBE) this.numberSelectionCallBack(value);
      });
  }

  ngAfterViewInit(): void {
    if (this.widgetController.getParsingMode() != ManageModeEnum.Edit) {
      if (this.attributes.validationBE)
        this.fieldControl.addAsyncValidators(this.setBEValidator());
    }

    if (
      this.widgetController.getParsingMode() == ManageModeEnum.Edit &&
      this.attributes.validationBE &&
      (!this.attributes.disabledOnEdit ||
        this.attributes.disabledOnEdit === false)
    )
      this.fieldControl.addAsyncValidators(this.setBEValidator());

    this.widgetController.checkDisabled(this.attributes);

    if (this.widgetController.getParsingMode() !== ManageModeEnum.Create) {
      let observe = this.attributes.observe;
      this.checkObserveConfig(observe);
    }
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
    this.fieldControl.reset();
    this.formGroupRef.removeControl(this.attributes.key);
    this.valueChangeSubscription?.unsubscribe();
  }

  private initNumber(
    onInit = false,
    observedKey: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ) {
    if (this.attributes.datasource) {
      if (onInit) {
        this.setNumberDataFromDatasource(null, undefined, callbackData);
      } else {
        this.setNumberDataFromDatasource(
          observedKey,
          observedValue,
          callbackData
        );
      }
      /* data from API */
    } else if (this.attributes.api) {
      if (observedKey && observedValue && !onInit) {
        this.getNumberDataFromService(observedKey, observedValue, callbackData);
      } else {
        this.getNumberDataFromService();
      }
    } else {
      this.setNumberValidators();

      if (this.widgetController.getParsingMode() === ManageModeEnum.Create) {
        this.setDefaultNumber();
      }

      if (observedValue !== null && callbackData) {
        this.verifyObservedCallback(
          observedKey,
          observedValue,
          callbackData,
          onInit
        );
      }
    }
  }

  private updateNumberDataHandler() {
    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.attributes?.observeScope,
          this.context,
          this.updateNamber.bind(this),
          payload
        );
      }
    );
  }

  private updateNamber(payload: WidgetUpdatePayload) {
    if (Array.isArray(this.attributes?.observe)) {
      let observe = null;
      observe = this.attributes?.observe.find(
        (o: any) => o.observeKey === payload.key
      );

      if (observe) {
        this.initNumber(
          false,
          observe.observeKey,
          payload.value,
          observe.observeCallback
        );
      }
    } else if (payload.key === this.attributes?.observe) {
      this.initNumber(
        false,
        this.attributes.observe,
        payload.value,
        this.attributes.observeCallback
      );
    }
  }

  private isNumber(value: any) {
    let number =
      value ||
      this.attributes.value ||
      this.fieldControl.getRawValue() ||
      this.attributes.min;
    return typeof number === 'number' || !isNaN(number);
  }

  private setDefaultNumber() {
    let initRefValue = this.widgetController.getRefValue(this.attributes.key);
    if (this.isNumber(initRefValue)) {
      const value =
        initRefValue ??
        this.attributes.value ??
        this.fieldControl.getRawValue() ??
        (this.attributes?.minValueAsDefault === false
          ? null
          : this.attributes.min);

      value !== null
        ? this.fieldControl.setValue(Number(value))
        : this.fieldControl.reset();
    }
  }

  private setNumberDataFromDatasource(
    observedKey: any,
    observedValue: string | number | boolean | undefined,
    callbackData: any
  ) {
    this.loader = true;
    if (observedKey) {
      this.setNumberByObserver(
        this.attributes.datasource,
        observedKey,
        observedValue,
        callbackData
      );
    } else {
      const sourcePath = this.attributes.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setNumberData(datasource, this.attributes.model);
    }
  }

  private async setNumberByObserver(
    datasourcePath: string,
    observedKey?: string,
    observedValue?: string | number | boolean,
    callbackData?: any
  ) {
    if (!observedValue && observedKey)
      observedValue = await this.widgetController.getObservedValue(
        observedValue,
        observedKey,
        this.index
      );

    if (observedValue && this.attributes.observeValuePath) {
      const datasource = this.manageController.searchOnDataSource(
        datasourcePath,
        observedValue,
        this.attributes.observeValuePath
      );
      this.setNumberData(datasource, this.attributes.model);
    } else {
      const datasource = await this.widgetController.searchOnDeepDataSource(
        datasourcePath,
        this.context
      );
      if (!datasource) return;
      this.setNumberData(datasource, this.attributes.model);
    }
    this.verifyObservedCallback(observedKey, observedValue, callbackData);
  }

  private async getNumberDataFromService(
    observedKey?: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ) {
    const {service, verb, url, model} = this.attributes.api;
    const urlUpdated = await this.widgetController.setUrlGetDataRequest(
      url,
      observedKey,
      observedValue
    );

    this.loader = true;
    this.manageController.addRequest();
    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, false)
      .subscribe({
        next: (data: any) => {
          if (!data) {
            this.callBackServiceError();
          } else {
            this.setNumberData(data, model);
            this.verifyObservedCallback(
              observedKey,
              observedValue,
              callbackData
            );
            this.manageController.completedRequest();
          }
        },
        error: (e) => {
          this.callBackServiceError();
        }
      });
  }
  private callBackServiceError() {
    this.fieldControl?.setValue(null);
    this.loader = true;
    this.manageController.completedRequest();
  }

  private setNumberData(data: any, model: any) {
    if (data) {
      const extraConfig = this.templateController.interpolateOnTemplate(
        model,
        data
      );
      Object.entries(extraConfig).forEach(([key, value]) => {
        this.attributes[key] = value;
      });

      this.setNumberValidators();

      this.attributes.maxLength = this.attributes.maxLength ?? MAX_LENGTH;

      const value =
        this.attributes.value ??
        this.attributes.currentValue ??
        (this.attributes?.minValueAsDefault === false
          ? null
          : this.attributes.min);

      if (this.widgetController.getParsingMode() === ManageModeEnum.Create) {
        this.setDefaultNumber();
      } else {
        this.fieldControl.setValue(value);
      }

      if (value) this.fieldControl.markAsDirty({onlySelf: true});

      this.fieldControl.updateValueAndValidity();
      this.loader = false;
    }
  }

  private setNumberValidators() {
    const validators = [];
    if (this.attributes.required) {
      validators.push(Validators.required);
    }
    if (
      this.attributes?.min &&
      this.attributes?.currentValue &&
      this.attributes?.currentValueAsMin &&
      this.widgetController.getParsingMode() === ManageModeEnum.Edit
    ) {
      this.attributes.min = this.attributes.currentValue;
    }

    if ((this.attributes.min, this.attributes.max)) {
      validators.push(
        this.rangeValidator(this.attributes.min, this.attributes.max)
      );
      this.fieldControl.setValidators(validators);
    }
  }

  private checkToWizardUpdate(newSelectedNumber: any) {
    if (newSelectedNumber != this.selectedNumber) {
      this.widgetController.emitUpdate(
        this.attributes.key,
        newSelectedNumber,
        this.context
      );
    }
    this.selectedNumber = newSelectedNumber;
  }
  private checkObserveConfig(observeConfig: any, init = false) {
    if (observeConfig) {
      if (Array.isArray(observeConfig)) {
        observeConfig.forEach((o) => {
          this.verifyObservedCallback(
            o.observeKey,
            null,
            o.observeCallback,
            init
          );
        });
      } else {
        this.verifyObservedCallback(
          observeConfig.observe ?? this.attributes.observe,
          null,
          observeConfig.observeCallback ?? this.attributes.observeCallback,
          init
        );
      }
    }
  }

  private async verifyObservedCallback(
    observedKey: any,
    observedValue?: any,
    callbackData?: any,
    init = false
  ) {
    if (callbackData && (init || observedValue === null))
      observedValue = await this.widgetController.getObservedValue(
        observedValue,
        observedKey,
        this.index
      );

    if (callbackData && callbackData.if && observedValue !== null) {
      let callBackActions: any | null = null;
      if (
        callbackData.if === observedValue ||
        (callbackData.if === 'valued' && observedValue)
      ) {
        callBackActions = callbackData.then;
      } else if (callbackData.elseIf) {
        this.checkObserveConfig(callbackData.elseIf);
      } else {
        callBackActions = callbackData.else;
      }
      (callBackActions?.actions || callBackActions)?.forEach((action: any) => {
        this.execObservedCallback(
          action,
          callBackActions?.extraConfig,
          observedValue
        );
      });
    }
  }

  private execObservedCallback(
    callBackAction: any,
    extraConfig: any,
    observedValue: any
  ) {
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
          this.fieldControl.enable();
        }
        break;
      case WidgetConfigAction.Reset:
        if (this.widgetController.getParsingMode() === ManageModeEnum.Edit) {
          if (this.attributes.disabled && this.attributes.disabledOnEdit)
            return;
        }
        this.fieldControl.reset();
        this.currentValue = null;
        this.errors = null;
        break;
      case WidgetConfigAction.Required:
        /** Set field as required */
        this.fieldControl.addValidators(Validators.required);
        this.fieldControl.updateValueAndValidity();
        break;
      case WidgetConfigAction.ShowRequired:
        /** Set field as required and show required message error if empty */
        this.fieldControl.addValidators(Validators.required);
        this.fieldControl.markAsTouched();
        this.fieldControl.updateValueAndValidity();
        break;
      case WidgetConfigAction.NotRequired:
        this.fieldControl.removeValidators(Validators.required);
        this.fieldControl.updateValueAndValidity();
        break;
      case WidgetConfigAction.GetDataSource:
        const datasource = this.manageController.searchOnDataSource(
          extraConfig.datasource,
          observedValue,
          extraConfig.observeValuePath
        );
        this.setNumberData(datasource, extraConfig.model);
        break;
      default:
        break;
    }
  }

  private setBEValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (this.currentValue === control.value)
        return of(this.fieldControl.errors);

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
        switchMap(({newUrl, newBody}: {newUrl: string; newBody: any}) => {
          return this.dynamicService
            .dynamicAction(service, verb, newUrl, false, newBody)
            .pipe(
              map(() => {
                this.beValidationPending = false;
                this.numberSelectionCallBack(control.value);
                return null;
              }),
              catchError((err) => {
                this.beValidationPending = false;
                this.valueToValidate = null;
                this.errors = this.widgetController.filterErrors(
                  err,
                  filterErrorByKey,
                  filterError,
                  this.index
                );
                if (!this.errors) {
                  this.numberSelectionCallBack(control.value);
                  this.isValid = true;
                } else {
                  this.isValid = false;
                }

                return of(this.errors);
              })
            );
        }),
        finalize(() =>{
           this.beValidationPending = false;
        })
      );
    };
  }

  private numberSelectionCallBack(newValue: any) {
    this.currentValue = newValue;
    this.valueToValidate = null;

    if (this.manageController.initialized) {
      this.attributes.value = this.currentValue;
      if (this.attributes.onCart && this.selectedNumber !== this.currentValue)
        this.widgetController.requireCartUpdate();
      this.checkToWizardUpdate(newValue);
    }
  }

  private rangeValidator(min: number, max: number): ValidatorFn {
    return (control: AbstractControl): {[key: string]: any} | null => {
      const value = control.value;
      if (value === null || value === undefined || value === '') {
        return null;
      }
      const number = parseFloat(value);
      if (isNaN(number) || number < min || number > max) {
        return {range: {min: min, max: max}};
      }
      return null;
    };
  }

  omitLeadingZero(event: any) {
    const value = (event.target.value &&= Number(event.target.value));
    /* NOT REMOVE: required for firefox on click input arrows */
    this.fieldControl.setValue(value === '' ? null : value);
    this.fieldControl.markAsTouched();
    /* firefox */
    return value;
  }

  markAsPendingAndcheckMaxLength(event: any) {
    if (
      this.attributes?.maxLength &&
      event.target.value.length >= this.attributes?.maxLength
    ) {
      switch (event.keyCode) {
        case 8: // backCancel
        case 46: //cancel
          this.omitSpecialChar(event);
          break;
        case 37: // 37 to 40 - Arrow key
        case 38:
        case 39:
        case 40:
          break;
        default:
          event.preventDefault();
          return event.target.value;
      }
    } else {
      this.omitSpecialChar(event);
    }
  }
  private omitSpecialChar(event: any) {
    const targetValue =
      this.attributes.style == 'quantifier'
        ? event.target.inputValue
        : event.target.value;
    switch (event.keyCode) {
      //omit consecutive 0
      case 48:
      case 96:
        if (/^0{1,}/.test(targetValue)) {
          event.preventDefault();
          return false;
        }
        break;
    }

    this.isValid = null;
    if (this.attributes.onInputGroup) this.outputEvent.emit('change');

    const key = event.keyCode;
    if (key == 9) return; //tab

    //0 is allowed on sg_rules
    if (
      typeof this.attributes?.min === 'undefined' ||
      this.attributes?.min >= 1
    ) {
      if (
        targetValue.length === 0 &&
        (key === 48 || key === 96 || event.key === 0) // zero
      ) {
        event.preventDefault();
        return;
      }
    }

    if (
      (key > 47 && key < 58) ||
      key === 8 ||
      key === 37 ||
      key === 39 ||
      key === 46 ||
      (key > 95 && key < 106)
    ) {
      if (/./.test(event.key) && event.keyCode != 9) {
        //exclude tab
        this.fieldControl.markAsPending();
        this.errors = null;
      }
      return true;
    } else {
      event.preventDefault();
      return false;
    }
  }

  checkInputIsValid(value: number | string | null): boolean | null {
    if (this.attributes.disabled) return null;

    if (
      value !== null &&
      value !== '' &&
      this.fieldControl.valid &&
      !this.attributes.validationGroup
    ) {
      return true;
    } else if (
      (!this.fieldControl.pending &&
        this.fieldControl.errors &&
        this.fieldControl.touched) ||
      (!this.fieldControl.pending &&
        this.fieldControl.errors &&
        (value ? value.toString().length > 0 : false))
    ) {
      return false;
    } else {
      return null;
    }
  }

  updateOnBlur(event: any) {
    if (this.fieldControl.pending) {
      this.fieldControl.updateValueAndValidity();
    }
  }
}
