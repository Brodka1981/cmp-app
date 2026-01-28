import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {
  AbstractControl,
  ControlContainer,
  FormControl,
  FormGroup,
  FormGroupDirective,
  UntypedFormGroup
} from '@angular/forms';
import {Subscription, debounceTime, distinctUntilChanged} from 'rxjs';
import {AruInputStateEnum} from 'shared-lib';
import {ManageController} from '../../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../../controllers/widget-controller/widget.controller';
import {InputGroupStatusEnum} from '../../../../core/enums/input-group-status.enum';
import {ManageModeEnum} from '../../../../core/enums/mange-mode-enum';
import {WidgetConfigAction} from '../../../../core/enums/widget-config-action.enum';
import {
  WidgetUpdatePayload,
  widgetValidationBeRequest
} from '../../../../core/models/widgets.model';
import {DynamicService} from '../../../../core/services/dynamic-service/dynamic.service';

@Component({
  selector: 'aru-dynamic-input-group',
  templateUrl: './dynamic-input-group.component.html',
  styleUrls: ['./dynamic-input-group.component.scss'],
  encapsulation: ViewEncapsulation.None,
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  standalone: false
})
export class DynamicInputGroupComponent implements OnInit, OnDestroy {
  private manageController = inject(ManageController);
  private dynamicService = inject(DynamicService);
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);

  @Input() inputGroupAttributes: any;
  @Input() index: any;
  @Input() formRef?: any;
  @Input() context: string;
  @Output() outputEvent = new EventEmitter();

  readonly InputGroupStatus = InputGroupStatusEnum;
  inputGroupForm: UntypedFormGroup | null = null;
  errors: any | undefined = null;
  private _status: InputGroupStatusEnum | null = null;
  get status() {
    return this._status;
  }
  set status(value) {
    this._status = value;
    this.inputGroupAttributes.elements.forEach((element: any) => {
      switch (value) {
        case InputGroupStatusEnum.Invalid:
          element.input.inputGroupStatus = AruInputStateEnum.Danger;
          break;
        case InputGroupStatusEnum.Valid:
          element.input.inputGroupStatus = AruInputStateEnum.Success;
          break;
        default:
          element.input.inputGroupStatus = AruInputStateEnum.Default;
          break;
      }
    });
  }

  updateSubscription!: Subscription;
  statusChangeSubscription!: Subscription;
  valueChangeSubscription!: Subscription;
  beValidationPending = false;
  ngOnInit() {
    if (
      this.inputGroupAttributes.validationBE ||
      this.inputGroupAttributes.validationFE
    ) {
      this.inputGroupAttributes.elements.forEach((element: any) => {
        element.input.onInputGroup = true;
      });
    }

    if (this.inputGroupAttributes.validationFE) {
      this.inputGroupAttributes.errors = [];
      this.inputGroupAttributes.validationFE.forEach((validation: any) => {
        this.inputGroupAttributes.errors = {
          [validation.type]: validation.message || true
        };
      });
    }

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.inputGroupAttributes?.observeScope,
          this.context,
          this.updateInputGroup.bind(this),
          payload
        );
      }
    );

    this.inputGroupForm = this.formRef.get(
      `${this.inputGroupAttributes.inputGroupKey}`
    ) as UntypedFormGroup;

    this.statusChangeSubscription = this.inputGroupForm.statusChanges
      .pipe(distinctUntilChanged(), debounceTime(150))
      .subscribe((status) => {
        if (this.checkFullFilled()) {
          if (status === InputGroupStatusEnum.Invalid) {
            this.errors = this.inputGroupForm?.errors;
            this.status = InputGroupStatusEnum.Invalid;
          } else if (
            !this.inputGroupForm?.errors &&
            status === InputGroupStatusEnum.Valid
          ) {
            this.errors = this.inputGroupForm?.errors;
            this.status = InputGroupStatusEnum.Valid;
          }
        }
      });

    this.valueChangeSubscription = this.inputGroupForm.valueChanges
      .pipe(distinctUntilChanged(), debounceTime(150))
      .subscribe(() => {
        if (this.checkGroupValueToTriggerValidation()) {
          this.errors = this.inputGroupForm?.errors;
          this.checkInputGroupStatus();
        }
      });
  }

  private updateInputGroup(payload: WidgetUpdatePayload) {
    if (Array.isArray(this.inputGroupAttributes?.observe)) {
      let observe = null;
      observe = this.inputGroupAttributes?.observe.find(
        (o: any) => o.observeKey === payload.key
      );

      if (observe) {
        this.verifyObservedCallback(
          observe.observeKey,
          payload.value,
          observe.observeCallback,
          false
        );
      }
    } else if (payload.key === this.inputGroupAttributes?.observe) {
      this.verifyObservedCallback(
        this.inputGroupAttributes?.observe,
        payload.value,
        this.inputGroupAttributes.observeCallback,
        false
      );
    }
  }

  public checkInputGroupStatus() {
    this.status = this.checkInputGroupFEValidation();
    if (this.inputGroupAttributes.validationBE) {
      this.beValidationInputField();
    } else {
      this.errors = this.inputGroupForm?.errors;
      this.inputGroupChangeCallBack(this.status.toLowerCase());
    }
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
    this.statusChangeSubscription?.unsubscribe();
    this.valueChangeSubscription?.unsubscribe();
    this.inputGroupAttributes.elements.forEach((element: any) => {
      if (element.input.inputGroupStatus) delete element.input.inputGroupStatus;
    });
    this.formRef.removeControl(this.inputGroupAttributes.inputGroupKey);
  }
  private checkInputGroupFEValidation() {
    let status = InputGroupStatusEnum.Pending;
    if (
      this.inputGroupForm?.errors ||
      this.inputGroupForm?.status === InputGroupStatusEnum.Invalid
    ) {
      status = InputGroupStatusEnum.Invalid;
    } else if (this.inputGroupForm?.status !== InputGroupStatusEnum.Pending) {
      status = this.inputGroupAttributes.validationBE
        ? InputGroupStatusEnum.Pending
        : InputGroupStatusEnum.Valid;
    }

    return status;
  }

  private async beValidationInputField() {
    if (
      (this.inputGroupAttributes.validationBE &&
        this.widgetController.getParsingMode() !== ManageModeEnum.Edit) ||
      (this.widgetController.getParsingMode() === ManageModeEnum.Edit &&
        this.inputGroupAttributes.validationBE &&
        (!this.inputGroupAttributes.disabledOnEdit ||
          this.inputGroupAttributes.disabledOnEdit === false))
    ) {
      const {
        verb,
        service,
        url,
        body,
        onEdit,
        filterErrorByKey,
        filterError
      }: widgetValidationBeRequest = this.inputGroupAttributes.validationBE;

      const {newUrl, newBody} =
        await this.widgetController.setValidationRequestParams(
          url,
          body,
          onEdit,
          {[this.inputGroupAttributes.key]: this.inputGroupForm?.getRawValue()}
        );

      this.beValidationPending = true;
      this.status = InputGroupStatusEnum.Pending;
      this.errors = null;
      this.dynamicService
        .dynamicAction(service, verb, newUrl, false, newBody)
        .subscribe({
          next: () => {
            this.beValidationPending = false;
            this.inputGroupForm?.setErrors(null);
            this.status = InputGroupStatusEnum.Valid;
            this.inputGroupChangeCallBack(
              InputGroupStatusEnum.Valid.toLowerCase()
            );
          },
          error: (err) => {
            this.beValidationPending = false;
            this.errors = this.widgetController.filterErrors(
              err,
              filterErrorByKey,
              filterError,
              this.index
            );

            this.status = this.errors
              ? InputGroupStatusEnum.Invalid
              : InputGroupStatusEnum.Valid;

            this.inputGroupForm?.setErrors(this.errors);
            this.errors = this.inputGroupForm?.errors;
            this.inputGroupChangeCallBack(this.status.toLowerCase());
          }
        });
    }
  }

  private checkToWizardUpdate(value: any) {
    this.widgetController.emitUpdate(
      this.inputGroupAttributes.inputGroupKey,
      value,
      this.context
    );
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
      (callBackActions?.actions || callBackActions).forEach((action: any) => {
        this.execObservedCallback(
          action,
          callBackActions?.extraConfig,
          observedValue
        );
      });
    }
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
          observeConfig.observe ?? this.inputGroupAttributes.observe,
          null,
          observeConfig.observeCallback ??
            this.inputGroupAttributes.observeCallback,
          init
        );
      }
    }
  }

  private execObservedCallback(
    callBackAction: any,
    extraConfig: any,
    observedValue: any
  ) {
    if (callBackAction.setProperties) {
      Object.entries(callBackAction.setProperties).forEach(([key, value]) => {
        this.inputGroupAttributes[key] = value as any;
      });
    } else {
      switch (callBackAction) {
        case WidgetConfigAction.TriggerValidation:
          if (
            this.checkGroupValueToTriggerValidation(true) &&
            this.inputGroupAttributes.validationBE
          ) {
            this.beValidationInputField();
          }
          break;
        case WidgetConfigAction.UpdateFillInfo:
          if (extraConfig.datasource) {
            const datasource = this.manageController.searchOnDataSource(
              extraConfig.datasource,
              observedValue,
              extraConfig.observeValuePath
            );
            if (datasource) {
              const extraConfigUpdated =
                this.templateController.interpolateOnTemplate(
                  extraConfig.model,
                  datasource
                );
              Object.entries(extraConfigUpdated).forEach(([key, value]) => {
                this.inputGroupAttributes[key] = value;
              });
            }
          }
          break;
        case WidgetConfigAction.Hide:
          this.inputGroupAttributes.hidden = true;
          break;
        case WidgetConfigAction.Show:
          this.inputGroupAttributes.hidden = false;
          break;
        case WidgetConfigAction.Disable:
        case WidgetConfigAction.Enable:
        case WidgetConfigAction.Required:
        case WidgetConfigAction.NotRequired:
        /* TO DO */
        default:
          break;
      }
    }
  }

  private checkFullFilled() {
    if (this.inputGroupForm?.controls) {
      let values: any[] = [];
      let errors: any[] = [];
      Object.keys(this.inputGroupForm.controls).forEach((key) => {
        const checkResult = this.checkEmptyValues(
          this.inputGroupForm?.controls[key]
        );
        values = [...values, checkResult];
      });

      return values.every((v) => v === true);
    } else {
      return false;
    }
  }

  private checkGroupValueToTriggerValidation(retrigger = false) {
    if (this.inputGroupForm?.controls) {
      let values: any[] = [];
      let errors: any[] = [];
      Object.keys(this.inputGroupForm.controls).forEach((key) => {
        const checkResult = this.checkEmptyValues(
          this.inputGroupForm?.controls[key]
        );
        values = [...values, checkResult];

        const checkErros = this.checkErrors(this.inputGroupForm?.controls[key]);
        errors = [...errors, checkErros];
      });

      if (values.every((v) => v === true)) {
        return retrigger ? retrigger : !errors.includes(true);
      } else {
        this.status = null;
        this.errors = null;
        return false;
      }
    } else {
      return false;
    }
  }

  private checkEmptyValues(formItem: AbstractControl | undefined): any {
    if (formItem instanceof FormGroup) {
      const values: boolean[] = [];
      Object.keys(formItem.controls).forEach((key) => {
        const findResult = this.checkEmptyValues(formItem.controls[key]);
        values.push(findResult);
      });
      return values;
    }

    if (formItem instanceof FormControl) {
      const value = formItem.getRawValue();
      if (
        value !== null &&
        typeof value !== 'undefined' &&
        `${value}`.length > 0
      ) {
        return true;
      }
      return false;
    }
  }

  private checkErrors(formItem: AbstractControl | undefined): any {
    if (formItem instanceof FormGroup) {
      const hasError: boolean[] = [];
      Object.keys(formItem.controls).forEach((key) => {
        const findResult = this.checkErrors(formItem.controls[key]);
        hasError.push(findResult);
      });
      return hasError;
    }

    if (formItem instanceof FormControl) return formItem.errors !== null;
  }

  handleFieldOutput(data: any): void {
    if (data === 'change') {
      this.status = InputGroupStatusEnum.Pending;
      this.errors = null;
    }
    this.outputEvent.emit(data);
  }

  private inputGroupChangeCallBack(status: string) {
    if (this.manageController.initialized) {
      if (
        this.inputGroupAttributes.onCart &&
        status === InputGroupStatusEnum.Valid.toLowerCase()
      ) {
        this.widgetController.requireCartUpdate();
      }
    }
    this.checkToWizardUpdate(status);
  }
}
