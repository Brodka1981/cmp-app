import {TemplateController} from '@/apps/cmp-provisioning/src/app/controllers/template-controller/template.controller';
import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {
  AbstractControl,
  AsyncValidatorFn,
  UntypedFormControl,
  UntypedFormGroup,
  ValidationErrors,
  Validators
} from '@angular/forms';
import {
  Observable,
  Subscription,
  catchError,
  distinctUntilChanged,
  from,
  map,
  of,
  switchMap
} from 'rxjs';
import {ManageController} from '../../../../controllers/manage-controller/manage.controller';
import {ManageModeEnum} from '../../../../core/enums/mange-mode-enum';
import {WidgetConfigAction} from '../../../../core/enums/widget-config-action.enum';
import {
  WidgetUpdatePayload,
  widgetValidationBeRequest
} from '../../../../core/models/widgets.model';
import {DynamicService} from '../../../../core/services/dynamic-service/dynamic.service';
import {WidgetController} from './../../../../controllers/widget-controller/widget.controller';

@Component({
  selector: 'aru-dynamic-input',
  templateUrl: './dynamic-input.component.html',
  styleUrls: ['./dynamic-input.component.scss'],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class DynamicInputComponent implements OnInit, AfterViewInit, OnDestroy {
  private dynamicService = inject(DynamicService);
  private widgetController = inject(WidgetController);
  private manageController = inject(ManageController);
  private templateController = inject(TemplateController);

  @Input() index: number;
  @Input() attributes: any;
  @Input() formGroupRef!: UntypedFormGroup;
  @Input() context: string;
  @Output() outputEvent = new EventEmitter();
  fieldControl!: UntypedFormControl;
  errors: any | undefined = null;
  minLength = '';
  maxLength = '';
  loadCompleteSubscription!: Subscription;
  updateSubscription!: Subscription;
  currentValue: string | null = null;
  valueToValidate: string | null = null;
  beValidationPending = false;
  isInvalid: boolean | null = false;

  @ViewChild('baseInput') baseInput!: any /* CmpInputStringComponent */;

  ngOnInit(): void {
    this.fieldControl = this.formGroupRef.get(
      this.attributes.key
    ) as UntypedFormControl;

    this.initInput(
      this.attributes.onInit,
      this.attributes.observe,
      undefined,
      this.attributes.observeCallback
    );

    this.updateInputDataHandler();

    this.fieldControl?.valueChanges
      .pipe(
        map((n) => {
          this.errors = this.fieldControl?.errors;
          return n;
        }),
        distinctUntilChanged()
      )
      .subscribe((value) => {
        if (this.errors) this.currentValue = null;
        if (!this.attributes.validationBE) this.inputEnterCallBack(value);
      });

    // this.loadCompleteSubscription =
    //   this.manageController.loadComplete?.subscribe(() => {
    //     if (this.widgetController.getParsingMode() !== ManageModeEnum.Create) {
    //       this.beValidationInputField(this.fieldControl.value);
    //     }
    //   });
  }

  ngAfterViewInit() {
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

    if (this.fieldControl?.getRawValue() !== null) {
      this.errors = this.fieldControl?.errors;
    }

    this.widgetController.checkDisabled(this.attributes);

    if (this.widgetController.getParsingMode() !== ManageModeEnum.Create) {
      let observe = this.attributes.observe;
      this.checkObserveConfig(observe);
    }

    if (this.widgetController.getParsingMode() === ManageModeEnum.Duplicate) {
      this.fieldControl.updateValueAndValidity();
    }
  }

  ngOnDestroy() {
    this.loadCompleteSubscription?.unsubscribe();
    this.updateSubscription?.unsubscribe();
    this.fieldControl.reset();
    this.formGroupRef.removeControl(this.attributes.key);
  }

  private initInput(
    onInit = false,
    observedKey: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ) {
    if (this.attributes.datasource) {
      this.setInputDataFromDatasource(observedKey, observedValue, callbackData);

      /* data from API */
    } else if (this.attributes.api) {
      if (observedKey && observedValue && !onInit) {
        this.getInputDataFromService(observedKey, observedValue, callbackData);
      } else {
        if (this.widgetController.getParsingMode() !== ManageModeEnum.Create) {
          this.setDefaultValue();
        } else {
          this.getInputDataFromService();
        }
      }
    } else {
      if (this.widgetController.getParsingMode() === ManageModeEnum.Create)
        this.setDefaultValue();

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

  private updateInputDataHandler() {
    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.attributes?.observeScope,
          this.context,
          this.updateInputWidget.bind(this),
          payload
        );
      }
    );
  }

  private updateInputWidget(payload: WidgetUpdatePayload) {
    if (Array.isArray(this.attributes?.observe)) {
      let observe = null;
      observe = this.attributes?.observe.find(
        (o: any) => o.observeKey === payload.key
      );

      if (observe) {
        this.initInput(
          false,
          observe.observeKey,
          payload.value,
          observe.observeCallback
        );
      }
    } else if (payload.key === this.attributes?.observe) {
      this.initInput(
        false,
        this.attributes.observe,
        payload.value,
        this.attributes.observeCallback
      );
    }
  }

  private setDefaultValue() {
    let initRefValue =
      this.widgetController.getRefValue(this.attributes.key) ??
      this.attributes.value;
    if (initRefValue) this.fieldControl.setValue(initRefValue);
  }

  private setInputDataFromDatasource(
    observedKey: any,
    observedValue: string | number | boolean | undefined,
    callbackData: any
  ) {
    if (observedKey) {
      this.setInputByObserver(
        this.attributes.datasource,
        observedKey,
        observedValue,
        callbackData
      );
    } else {
      const sourcePath = this.attributes.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setInputData(datasource, this.attributes.model);
    }
  }

  private async getInputDataFromService(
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

    this.manageController.addRequest();
    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, false)
      .subscribe({
        next: (data: any) => {
          if (!data) {
            this.callBackServiceError(observedKey, observedValue, callbackData);
          } else {
            this.setInputData(data, model);
            this.verifyObservedCallback(
              observedKey,
              observedValue,
              callbackData
            );
            this.manageController.completedRequest();
          }
        },
        error: (e) => {
          this.callBackServiceError(observedKey, observedValue, callbackData);
        }
      });
  }

  private async setInputByObserver(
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
      this.setInputData(datasource, this.attributes.model);
    } else {
      const datasource = await this.widgetController.searchOnDeepDataSource(
        datasourcePath,
        this.context
      );
      if (!datasource) return;
      this.setInputData(datasource, this.attributes.model);
    }
    this.verifyObservedCallback(observedKey, observedValue, callbackData);
  }

  private setInputData(data: any, model: any) {
    if (data) {
      const extraConfig = this.templateController.interpolateOnTemplate(
        model,
        data
      );
      Object.entries(extraConfig).forEach(([key, value]) => {
        this.attributes[key] = value as any;
      });

      let initRefValue = this.widgetController.getRefValue(this.attributes.key);

      this.fieldControl?.setValue(
        initRefValue ??
          this.attributes.currentValue ??
          (this.attributes.value === 'null' ? null : this.attributes.value)
      );
    }
  }

  private callBackServiceError(
    observedKey: any,
    observedValue?: any,
    callbackData?: any
  ) {
    this.fieldControl?.setValue(null);
    this.manageController.completedRequest();

    this.verifyObservedCallback(observedKey, observedValue, callbackData);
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
      let callBackActions = null;
      if (
        callbackData.if === observedValue ||
        (callbackData.if === 'valued' && observedValue) ||
        (callbackData.if === 'valid' &&
          observedValue &&
          this.widgetController.getParsingMode() === ManageModeEnum.Edit)
      ) {
        callBackActions = callbackData.then;
      } else if (callbackData.elseIf) {
        this.checkObserveConfig(callbackData.elseIf);
      } else {
        callBackActions = callbackData.else;
      }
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
            this.currentValue = null;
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
        this.errors = null;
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
                this.inputEnterCallBack(control.value);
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
                  this.inputEnterCallBack(control.value);
                } else {
                  /**  Case error on duplicate name after provisioning load **/
                  if (this.fieldControl.pristine) {
                    setTimeout(() => {
                      this.fieldControl.markAsDirty();
                      this.baseInput.checkErrors('INVALID');
                    }, 100);
                  }
                }

                return of(this.errors);
              })
            );
        })
      );
    };
  }

  private inputEnterCallBack(value: any) {
    this.valueToValidate = null;

    if (this.manageController.initialized) {
      if (this.attributes.onCart) this.widgetController.requireCartUpdate();
      this.checkToWizardUpdate(value);
    }

    this.currentValue = value;
    this.attributes.value = this.currentValue;
  }

  private checkToWizardUpdate(value: any) {
    if (this.currentValue != value) {
      this.widgetController.emitUpdate(
        this.attributes.key,
        value === null ? '' : value,
        this.context
      );
    }
  }

  checkInputIsValid() {
    if (this.attributes.validationGroup) return false;
    return (
      this.fieldControl.value !== '' &&
      this.fieldControl.valid &&
      this.fieldControl.dirty &&
      !this.fieldControl.disabled
    );
  }
  checkInputIsInvalid() {
    /* not use status Valid cause conflict with status Disabled, check con Errors */
    return (this.isInvalid =
      (!this.fieldControl.pending &&
        this.fieldControl.errors &&
        this.fieldControl.dirty &&
        this.fieldControl.touched) ||
      (!this.fieldControl.pending &&
        this.fieldControl.errors &&
        !this.fieldControl.dirty &&
        this.fieldControl.value?.length > 0));
  }

  handleKeyDown(keyBoardEvent: KeyboardEvent) {
    if (/./.test(keyBoardEvent.key) && keyBoardEvent.keyCode != 9) {
      // exclude tab
      this.fieldControl.markAsPending();
      this.fieldControl.markAsDirty();
      this.errors = null;
    }
  }
  updateOnBlur(event: any) {
    if (this.fieldControl.pending) {
      this.fieldControl.updateValueAndValidity();
    }
  }

  handleInputValue(event: any) {
    this.valueToValidate = event.target.value;
    if (this.attributes.validationGroup) this.outputEvent.emit('change');
  }
}
