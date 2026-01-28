import {TemplateController} from '@/apps/cmp-provisioning/src/app/controllers/template-controller/template.controller';
import {ToastLevelEnum} from '@/apps/cmp-provisioning/src/app/core/enums/toast.enum';
import {
  AfterViewInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {UntypedFormControl, UntypedFormGroup, Validators} from '@angular/forms';
import {TranslocoService} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {ToastService} from 'shared-lib';
import {ManageController} from '../../../../controllers/manage-controller/manage.controller';
import {WidgetController} from '../../../../controllers/widget-controller/widget.controller';
import {ManageModeEnum} from '../../../../core/enums/mange-mode-enum';
import {WidgetConfigAction} from '../../../../core/enums/widget-config-action.enum';
import {WidgetUpdatePayload} from '../../../../core/models/widgets.model';
import {DynamicService} from '../../../../core/services/dynamic-service/dynamic.service';

@Component({
  selector: 'aru-dynamic-toggle',
  templateUrl: './dynamic-toggle.component.html',
  styleUrls: ['./dynamic-toggle.component.scss'],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class DynamicToggleComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private manageController = inject(ManageController);
  private dynamicService = inject(DynamicService);
  private _translocoService = inject(TranslocoService);
  private _toastService = inject(ToastService);

  @Input() index: number;
  @Input() attributes: any;
  @Input() formGroupRef!: UntypedFormGroup;
  @Input() fieldset!: any;
  @Input() context: string;
  fieldControl!: UntypedFormControl;
  fieldChecked = false;
  loader = false;
  updateSubscription!: Subscription;
  show = true;

  ngOnInit() {
    this.fieldControl = this.formGroupRef?.get(
      this.attributes.key
    ) as UntypedFormControl;
    this.initToggle(this.attributes.onInit, this.attributes.observe);

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.attributes?.observeScope,
          this.context,
          this.updateToggle.bind(this),
          payload
        );
      }
    );
    // this.updateSubscription = this.widgetController.checkToContextUpdate(
    //   this.attributes.observeScope,
    //   this.context,
    //   this.updateToggle.bind(this)
    // );

    this.widgetController.checkDisabled(this.attributes);
  }

  ngAfterViewInit() {
    if (this.widgetController.getParsingMode() !== ManageModeEnum.Create) {
      let observe = this.attributes.observe;
      this.checkObserveConfig(observe, true);
    }
    this.fieldChecked = this.fieldControl.getRawValue();
  }
  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
    this.formGroupRef.removeControl(this.attributes.key);
  }

  private initToggle(
    onInit = false,
    observedKey?: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ): void {
    /* data from Manage Data Source */
    if (this.attributes.datasource) {
      this.getToggleDataFromDatasource(
        observedKey,
        observedValue,
        callbackData
      );

      /* data from API */
    } else if (this.attributes.api) {
      if (observedKey && observedValue && !onInit) {
        this.getToggleDataFromService(observedKey, observedValue, callbackData);
      } else {
        this.getToggleDataFromService();
      }
    } else {
      this.setToggleValue();
      if (observedValue !== null && callbackData) {
        this.verifyObservedCallback(observedKey, observedValue, callbackData);
      }
    }
  }

  private updateToggle(payload: WidgetUpdatePayload) {
    if (Array.isArray(this.attributes?.observe)) {
      let observe = null;
      observe = this.attributes?.observe.find(
        (o: any) => o.observeKey === payload.key
      );

      if (observe) {
        this.initToggle(
          false,
          observe.observeKey,
          payload.value,
          observe.observeCallback
        );
      }
    } else if (payload.key === this.attributes?.observe) {
      this.initToggle(
        false,
        this.attributes.observe,
        payload.value,
        this.attributes.observeCallback
      );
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
        (callbackData.if === 'valued' && observedValue)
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
          }
        } else {
          delete this.attributes.disabled;
          this.fieldControl.enable();
        }
        break;
      case WidgetConfigAction.SetTrue:
        this.fieldControl.setValue(true);
        this.fieldChecked = true;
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

  private getToggleDataFromDatasource(
    observedKey: any,
    observedValue: string | number | boolean | undefined,
    callbackData: any
  ) {
    this.loader = true;
    if (observedKey) {
      this.getToggleByObserver(
        this.attributes.datasource,
        observedKey,
        observedValue,
        callbackData
      );
    } else {
      const sourcePath = this.attributes.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setToggleData(datasource, this.attributes.model);
    }
  }

  private async getToggleByObserver(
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
      this.setToggleData(datasource, this.attributes.model);
      this.verifyObservedCallback(observedKey, observedValue, callbackData);
    } else {
      const datasource =
        await this.widgetController.searchOnDeepDataSource(datasourcePath);
      if (!datasource) return;
      this.setToggleData(datasource, this.attributes.model);
      this.verifyObservedCallback(observedKey, observedValue, callbackData);
    }
  }

  private async getToggleDataFromService(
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
            this.setToggleData(data, model);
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

  private setToggleData(data: any, model: any) {
    if (data) {
      const isArray = Array.isArray(data);
      const extraConfig = this.templateController.interpolateOnTemplate(
        model,
        isArray ? data[0] : data
      );
      Object.entries(extraConfig).forEach(([key, value]) => {
        this.attributes[key] = isArray
          ? {...this.attributes[key], ...(value as any)}
          : (value as any);
      });

      this.setToggleValue();
      this.loader = false;
    }
  }

  private setToggleValue() {
    let initRefValue = this.widgetController.getRefValue(this.attributes.key);
    const value =
      initRefValue ??
      this.attributes.value ??
      this.attributes.currentValue ??
      false;
    this.fieldControl?.setValue(value);

    if (!this.widgetController.checkDisabled(this.attributes))
      this.fieldControl.enable();
    this.checkToWizardUpdate(value);
  }

  private callBackServiceError() {
    this.fieldControl?.setValue(null);
    this.loader = true;
    this.manageController.completedRequest();
  }

  getLabelOfToggleFieldByValue(inputField: any) {
    const fieldValue = this.fieldControl.value ?? false;
    let label: any = '';
    if (fieldValue !== '') {
      label = inputField.options.filter(
        (o: {value: any}) => o.value.toString() === fieldValue.toString()
      )[0].label;
    }

    return label;
  }

  preventClick(disabled: boolean) {
    return !disabled;
  }

  toggleSelectionCallBack(event: any) {
    let newValue = event.target.checked;

    if (this.manageController.initialized) {
      this.attributes.currentValue = newValue;
      if (this.attributes.onCart) this.widgetController.requireCartUpdate();
      this.checkToWizardUpdate(newValue);
    }
    if (
      this.attributes.apiCallbackDataFalse ||
      this.attributes.apiCallbackDataTrue
    ) {
      this.apiCallbackRequest(newValue);
    }
  }

  private async apiCallbackRequest(newValue: boolean) {
    if (
      !this.attributes.apiCallbackDataFalse &&
      !this.attributes.apiCallbackDataTrue
    )
      return;
    let apiCallBackData = newValue
      ? this.attributes.apiCallbackDataTrue
      : this.attributes.apiCallbackDataFalse;
    let {service, verb, url, loader, data, message} = apiCallBackData;
    const urlUpdated = await this.widgetController.setUrlGetDataRequest(url);
    this.manageController.addRequest();

    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, loader, data)
      .subscribe({
        next: (res) => {
          const translatedName = this._translocoService.translate(data.name);
          this._toastService.showToast(
            this._translocoService.translate(message, {name: translatedName}),
            ToastLevelEnum.Success
          );
        },
        error: (e) => {
          this.errorCallback(e);
        }
      });
  }

  private errorCallback(obj: any) {
    if (Array.isArray(obj?.error?.errors)) {
      obj?.error?.errors.forEach((err: any) => {
        const message = this._translocoService.translate(
          err.errorLabel,
          err.params
        );
        this._toastService.showToast(message, ToastLevelEnum.Danger);
      });
    }
  }

  private checkToWizardUpdate(newfieldChecked: any) {
    if (newfieldChecked != this.fieldChecked) {
      this.widgetController.emitUpdate(
        this.attributes.key,
        newfieldChecked,
        this.context
      );
    }
    this.fieldChecked = newfieldChecked;
  }
}
