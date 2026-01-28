import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {
  ControlContainer,
  FormGroupDirective,
  UntypedFormControl,
  UntypedFormGroup,
  Validators
} from '@angular/forms';
import {TranslocoService} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {ManageController} from '../../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../../controllers/widget-controller/widget.controller';
import {ManageModeEnum} from '../../../../core/enums/mange-mode-enum';
import {WidgetConfigAction} from '../../../../core/enums/widget-config-action.enum';
import {WidgetUpdatePayload} from '../../../../core/models/widgets.model';
import {DynamicService} from '../../../../core/services/dynamic-service/dynamic.service';
@Component({
  selector: 'aru-dynamic-lookup',
  templateUrl: './dynamic-lookup.component.html',
  styleUrls: ['./dynamic-lookup.component.scss'],
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  standalone: false
})
export class DynamicLookupComponent implements OnInit {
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
  selectedValue: any = null;
  originalValues: any[] = [];
  dynamicData: any | null = null;
  updateSubscription!: Subscription;
  refresh = false;

  constructor(
    private dynamicService: DynamicService,
    private widgetController: WidgetController,
    private manageController: ManageController,
    private templateController: TemplateController,
    private translocoService: TranslocoService
  ) {}

  ngOnInit() {
    this.fieldControl = this.formGroupRef?.get(
      this.attributes.key
    ) as UntypedFormControl;

    this.attributes.options = this.attributes.options ?? [];
    this.originalValues = [...this.attributes.options];

    this.initLookUp(
      this.attributes.onInit,
      this.attributes.observe,
      undefined,
      this.attributes.observeCallback
    );

    this.updateLookUpDataHandler();
  }

  ngAfterViewInit() {
    if (this.manageController.getParsingMode === ManageModeEnum.Edit) {
      if (this.widgetController.checkDisabled(this.attributes)) {
        this.fieldControl.disable();
      }
    }
  }
  ngOnDestroy() {
    this.attributes.options = this.originalValues;
    this.formGroupRef.removeControl(this.attributes.key);
    this.updateSubscription?.unsubscribe();
  }
  private initLookUp(
    onInit = false,
    observedKey?: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ) {
    /* data from Manage Data Source */
    if (this.attributes.datasource) {
      this.getLookUpDataFromDatasource(
        onInit,
        observedKey,
        observedValue,
        callbackData
      );

      /* data from API */
    } else if (this.attributes.api) {
      if (observedKey && observedValue && !onInit) {
        this.getLookUpDataFromService(observedKey, observedValue, callbackData);
      } else if (
        typeof this.attributes.onInit === 'undefined' ||
        onInit === true
      ) {
        this.getLookUpDataFromService();
      }
    } else {
      if (this.attributes.selected) {
        this.selectDefaultOption();
      }
    }

    this.verifyObservedCallback(
      observedKey,
      observedValue,
      callbackData,
      onInit
    );

    if (this.attributes.attribute && this.attributes.attribute !== null) {
      this.sortByAttribute(this.attributes.attribute);
    }
  }

  private async getLookUpDataFromService(
    observedKey?: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ) {
    const {service, verb, url} = this.attributes.api;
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
        next: (data) => {
          this.dynamicData = data;
          this.appendOptionOnLookUp(data, this.attributes.model);
          this.verifyObservedCallback(observedKey, observedValue, callbackData);
          this.manageController.completedRequest();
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

  private async getLookUpDataFromDatasource(
    onInit: boolean = false,
    observedKey: any,
    observedValue: string | number | boolean | undefined,
    callbackData: any
  ) {
    this.loader = true;
    if (observedKey && !onInit) {
      this.getLookUpOptionsByObserver(
        this.attributes.datasource,
        observedKey,
        observedValue,
        callbackData
      );
    } else {
      if (Array.isArray(this.attributes.datasource)) {
        this.dynamicData = this.attributes.datasource;
      } else {
        const sourcePath = this.attributes.datasource;
        const datasource = await this.widgetController.searchOnDeepDataSource(
          sourcePath,
          this.context
        );
        if (!datasource) return;
        this.dynamicData =
          datasource && !Array.isArray(datasource) ? [datasource] : datasource;
      }
      this.appendOptionOnLookUp(this.dynamicData, this.attributes.model);
      this.verifyObservedCallback(observedKey, observedValue, callbackData);
    }
  }

  private async getLookUpOptionsByObserver(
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
      this.dynamicData = datasource;
      this.appendOptionOnLookUp(this.dynamicData, this.attributes.model);
      this.verifyObservedCallback(observedKey, observedValue, callbackData);
    } else {
      const datasource =
        await this.widgetController.searchOnDeepDataSource(datasourcePath);
      if (!datasource) {
        this.loader = false;
        this.verifyObservedCallback(observedKey, observedValue, callbackData);
        return;
      }
      this.dynamicData = datasource;
      this.appendOptionOnLookUp(this.dynamicData, this.attributes.model);
      this.verifyObservedCallback(observedKey, observedValue, callbackData);
    }
  }

  private async verifyObservedCallback(
    observedKey: any,
    observedValue?: any,
    callbackData?: any,
    init = false
  ) {
    if (
      (callbackData && (init || observedValue === null)) ||
      (typeof observedValue === 'undefined' &&
        this.manageController.getParsingMode === ManageModeEnum.Edit)
    )
      observedValue = await this.widgetController.getObservedValue(
        observedValue,
        observedKey,
        this.index
      );

    if (callbackData && callbackData.if && observedValue !== null) {
      let callBackActions: {actions: any[]; extraConfig: any} | null = null;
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
      callBackActions?.actions.forEach((action: any) => {
        this.execObservedCallback(action, callBackActions?.extraConfig);
      });
    }
  }

  private callBackOnEmptyData(data: any) {
    if (this.attributes.callBackOnEmptyData) {
      let callBackConfig = {actions: [], extraConfig: null};
      if (data && !data.length)
        callBackConfig = this.attributes.callBackOnEmptyData.then;
      else {
        callBackConfig = this.attributes.callBackOnEmptyData.else;
      }
      if (callBackConfig && callBackConfig.actions) {
        callBackConfig.actions.forEach((action: any) => {
          this.execObservedCallback(action, callBackConfig?.extraConfig);
        });
      }
    }
  }

  private execObservedCallback(callBackAction: any, extra?: any) {
    /* TO DO - Check */

    switch (callBackAction) {
      case WidgetConfigAction.Hide:
        this.attributes.hidden = true;
        break;
      case WidgetConfigAction.GetDataSource:
        const datasource = this.manageController.getDataSource(
          extra?.datasource
        );
        this.dynamicData = datasource;
        this.appendOptionOnLookUp(this.dynamicData, extra.model);
        break;
      case WidgetConfigAction.GetStaticData:
        this.attributes.options = extra.options;
        this.setSelectedOption();
        break;
      case WidgetConfigAction.Show:
        this.attributes.hidden = false;
        break;
      case WidgetConfigAction.Disable:
        this.attributes.disabled = true;
        this.fieldControl.disable();
        break;
      case WidgetConfigAction.Enable:
        if (
          this.manageController.getParsingMode === ManageModeEnum.Edit &&
          this.attributes?.disabledOnEdit
        )
          return;

        delete this.attributes.disabled;
        this.fieldControl.enable();
        break;
      case WidgetConfigAction.SetTrue:
        this.fieldControl.setValue(true);
        break;
      case WidgetConfigAction.SelectOpt:
        /* check if you want to select a hidden option */
        const opt = this.attributes.options.find(
          (opt: any) => opt.value === extra.optValue
        );
        if (opt) {
          /* set the hidden attribute tu false to show option*/
          if (opt.hidden) opt.hidden = false;
          this.fieldControl.setValue(opt.value);
          this.checkToWizardUpdate(opt.value);
        }
        break;
      case WidgetConfigAction.SetPlaceholder:
        if (extra?.placeholder) {
          if (!this.attributes.originPlaceholder)
            this.attributes.originPlaceholder = this.attributes.placeholder;

          this.attributes.placeholder = this.translocoService.translate(
            extra.placeholder
          );
        } else {
          this.attributes.placeholder =
            this.attributes.originPlaceholder || this.attributes.placeholder;
        }
        break;
      case WidgetConfigAction.ForceEmpty:
        // this.attributes.options = [];
        break;
      case WidgetConfigAction.ClearSelection:
        this.fieldControl.setValue(null, {emitEvent: false});
        this.checkToWizardUpdate(this.fieldControl.getRawValue());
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

  private updateLookUpDataHandler() {
    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.attributes?.observeScope,
          this.context,
          this.updateLookup.bind(this),
          payload
        );
      }
    );
  }

  private updateLookup(payload: WidgetUpdatePayload) {
    let observe = null;

    if (Array.isArray(this.attributes?.observe)) {
      observe = this.attributes?.observe.find(
        (o: any) => o.observeKey === payload.key
      );

      if (observe) {
        observe = {
          key: observe.observeKey,
          callBack: observe.observeCallback
        };
      }
    } else if (payload.key === this.attributes?.observe) {
      observe = {
        key: this.attributes.observe,
        callBack: this.attributes.observeCallback
      };
    }
    if (observe) {
      this.refresh = payload.key.startsWith('refresh');
      this.initLookUp(false, observe.key, payload.value, observe.callBack);
    }
  }

  private appendOptionOnLookUp(data: any, model: any = null) {
    this.attributes.options = [];
    if (data && !Array.isArray(data)) data = [data];

    if (data?.length > 0) {
      data.forEach((opt: any) => {
        if (this.attributes.exclude) {
          if (opt.id !== this.attributes?.exclude?.id) {
            this.attributes.options.push(this.replaceOptionValue(opt, model));
          }
        } else {
          this.attributes.options.push(this.replaceOptionValue(opt, model));
        }
      });

      if (this.attributes.randomsort) {
        this.attributes.options = this.templateController.shuffleList(
          this.attributes.options
        );
      } else {
        this.sortByAttribute(this.attributes.sortByAttribute);
      }
      this.setSelectedOption();
    } else {
      this.fieldControl.setValue(null);
      this.checkToWizardUpdate(null);
    }

    this.loader = false;
    this.callBackOnEmptyData(data);
  }

  private setSelectedOption() {
    if (this.manageController.extraState) {
      const {property, value} = this.manageController.extraState;
      if (property && property === this.attributes.key)
        this.attributes.selected = value;
    }

    this.checkInitValueRef();

    if (this.attributes.selected) {
      if (this.attributes.selected === 'default') {
        this.selectDefaultOption(true);
      } else {
        this.selectDefaultOption();
      }
    } else if (
      !this.attributes.placeholder &&
      this.attributes.options.length > 0
    ) {
      const firstOpt = this.attributes.options[0].value;
      this.fieldControl.setValue(firstOpt);
      this.checkToWizardUpdate(firstOpt);
    } else {
      let currentValue = this.fieldControl.getRawValue();
      let valueExistOnOpt = this.attributes.options.find(
        (o: any) => o.value === currentValue
      );
      if (!valueExistOnOpt) {
        this.fieldControl.setValue(null);
        this.checkToWizardUpdate(null);
      }
    }
  }

  private checkInitValueRef() {
    let initRefValue = this.widgetController.getRefValue(this.attributes.key);

    if (initRefValue) {
      const option = this.attributes.options.find(
        (e: any) => e.value === initRefValue
      );
      if (option) {
        this.attributes.selected = initRefValue;
        if (this.widgetController.checkDisabled(this.attributes)) {
          this.fieldControl.disable();
        }
      }
    }
  }

  private replaceOptionValue(option: any, model: any = null) {
    if (model) {
      if (typeof option !== 'object') option = {value: option};
      return this.templateController.interpolateOnTemplate(model, option);
    } else {
      return {
        value: option.id,
        label: option.name
      };
    }
  }

  private selectDefaultOption(defaultOption = false) {
    try {
      let optionSelected;
      let defaultOpt: any;

      if (defaultOption) {
        defaultOpt = this.attributes.options.find(
          (o: any) => o.default === true
        );
        // for backwards compatibility.
        if (!defaultOpt)
          defaultOpt = this.dynamicData.find(
            (o: any) => (o.defaultProject || o.default) === true
          );
        //
      }

      let currentValue = this.fieldControl.getRawValue();

      let valueExistOnOpt = this.attributes.options.find(
        // id for backwards compatibility.
        (o: any) => (o.value || o.id) === currentValue
      );

      let attributeSelected = this.attributes.options.filter((o: any) =>
        this.attributes.selected.includes(o.value || o.id)
      );

      if (attributeSelected && !defaultOpt)
        optionSelected = this.attributes.selected;
      if (valueExistOnOpt && defaultOpt) optionSelected = currentValue;
      if (!valueExistOnOpt && defaultOpt)
        optionSelected = defaultOpt?.id ?? defaultOpt?.value;

      if (
        this.attributes.fallBackOnFirstNoDefault &&
        defaultOption &&
        (!optionSelected || optionSelected === 'default')
      ) {
        optionSelected = this.attributes.options
          ? this.attributes.options[0].value
          : optionSelected;
      }

      this.fieldControl.setValue(optionSelected);
      this.checkToWizardUpdate(optionSelected);
    } catch (error) {
      this.fieldControl.setValue(null);
    }
  }

  setOptionValue(option: any) {
    return typeof option?.value === 'undefined'
      ? option
      : option.value == ''
        ? null
        : option.value;
  }

  preventOpenOnDisabled() {
    // if (this.attributes.disabled) this.ngSelectComponent.close();
  }
  onSelectChange(optionSelected: any) {
    optionSelected = this.sanitizeSelectedValue(optionSelected);
    let selectedValue;
    if (this.dynamicData) {
      selectedValue = this.dynamicData.find(
        (d: {[s: string]: unknown} | ArrayLike<unknown>) =>
          Object.entries(d).some(([key, value]) => value === optionSelected)
      );
      this.checkToWizardUpdate(optionSelected);
      // selectedValue = this.dynamicData.find((d: {id: any}) => d.id == value);
    } else {
      selectedValue = optionSelected;
      this.checkToWizardUpdate(selectedValue);
    }
    this.attributes.selected = optionSelected;
    this.outputEvent.emit(selectedValue);
  }

  private sanitizeSelectedValue(value: any) {
    // workaround until this bug of library ng-select will be fixed https://github.com/ng-select/ng-select/issues/761
    if (value && typeof value === 'object') {
      if (value.hasOwnProperty('$ngOptionValue')) {
        this.fieldControl.setValue(null);
        return null;
      }
    }
    return value;
  }

  private checkToWizardUpdate(newSelectedValue: any) {
    if (this.manageController.initialized) {
      if (newSelectedValue != this.selectedValue || this.refresh) {
        this.widgetController.emitUpdate(
          this.attributes.key,
          newSelectedValue === null ? '' : newSelectedValue,
          this.context
        );
      }
    }

    this.refresh = false;
    this.selectedValue = newSelectedValue;
  }

  private sortByAttribute(attribute: any) {
    if (this.attributes?.sorting === false) return;

    const sorKey = attribute ?? 'label';
    return this.attributes.options.sort((a: any, b: any) =>
      a[sorKey] > b[sorKey] ? 1 : a[sorKey] === b[sorKey] ? 0 : -1
    );
  }
}
