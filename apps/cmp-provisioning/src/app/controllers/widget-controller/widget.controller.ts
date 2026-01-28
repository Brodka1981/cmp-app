import {inject, Injectable} from '@angular/core';
import * as df from 'd-forest';
import {BehaviorSubject, Subject, Subscription} from 'rxjs';
import {ManageModeEnum} from '../../core/enums/mange-mode-enum';
import {WidgetLayoutEnum} from '../../core/enums/widget-layout.enum';
import {
  ManageRequestData,
  RefInitValues
} from '../../core/models/ManageRequestData.model';
import {UpgradeValues} from '../../core/models/UpgradeValues.model';
import {
  filterError,
  widgetFieldError,
  WidgetObserveScope,
  WidgetUpdatePayload,
  widgetValidationBeRequest
} from '../../core/models/widgets.model';
import {ManageController} from '../manage-controller/manage.controller';
import {TemplateController} from '../template-controller/template.controller';

@Injectable({
  providedIn: 'root'
})
export class WidgetController {
  private manageController = inject(ManageController);
  private templateController = inject(TemplateController);

  readonly widgetLayout = WidgetLayoutEnum;

  public emitAction$: Subject<any> = new Subject();
  get HandleAction() {
    return this.emitAction$;
  }

  private valueChange$: Subject<any> = new Subject();
  get ValueIsChange() {
    return this.valueChange$;
  }

  public updateInfo$: BehaviorSubject<any> = new BehaviorSubject(null);
  get HandleUpdateInfo() {
    return this.updateInfo$;
  }

  private _modalFormData: any;
  set ModalFormData(value: any) {
    this._modalFormData = value;
  }

  get ModalFormData() {
    return this._modalFormData;
  }

  getParsingMode() {
    return this.manageController.getParsingMode || ManageModeEnum.Create;
  }

  notInitialize(widget: any): boolean {
    return widget.initializeOn &&
      !widget.initializeOn?.some((mode: string) => {
        return mode.toLowerCase() === this.getParsingMode().toLowerCase();
      })
      ? true
      : false;
  }

  checkDisabled(input: any, listItems?: any[]) {
    switch (this.manageController.getParsingMode) {
      case ManageModeEnum.Edit:
        if (input.disabledOnEdit == true) {
          input.disabled = input.disabledOnEdit;
        } else if (typeof input.disabledOnEdit === 'object') {
          if (input.disabledOnEdit?.whenValueIs) {
            input.disabled = input.disabledOnEdit?.whenValueIs == input.value;
          } else if (input.disabledOnEdit?.whenTypeIs) {
            const datasource = this.manageController.getDataSource(
              input.disabledOnEdit.pathType
            );
            if (datasource) {
              input.disabledOnEdit?.whenTypeIs.forEach((type: any) => {
                if (datasource === type) {
                  input.disabled = true;
                }
              });
            }
          }
        }
        return this.manageInputRefValueAttributes(input, listItems);
      case ManageModeEnum.Create:
      case ManageModeEnum.Duplicate:
        return this.manageInputRefValueAttributes(input, listItems);
      default:
        return input.disabled;
    }
  }

  private manageInputRefValueAttributes(input: any, listItems?: any[]) {
    let keyAttributes = this.getInitialRefAttributes(input.key);
    if (keyAttributes) {
      if (!listItems) {
        return (input.disabled = keyAttributes?.disabled ?? input.disabled);
      } else {
        const item = listItems?.find(
          (r: any) => (r.value || r.input?.value) == keyAttributes.value
        );
        return item
          ? (input.disabled = keyAttributes?.disabled ?? input.disabled)
          : null;
      }
    }
    return input.disabled ?? false;
  }

  setUpgradableValue(
    currentValue: string | number | boolean,
    newValue: string | number | boolean,
    index: number,
    key: string,
    configData: any
  ) {
    const parsingMode = this.manageController.getParsingMode;

    let fieldValues = new UpgradeValues();
    fieldValues.currentValue = currentValue ?? newValue;
    fieldValues.newValue = newValue ?? currentValue;
    fieldValues.scheduledUpgrade = false;

    const upgradeConfigData = {
      index: index,
      upgradeData: configData,
      fieldTarget: key,
      changed: currentValue !== newValue
    };

    switch (parsingMode) {
      case ManageModeEnum.Edit:
        upgradeConfigData.changed = this.checkChangedValueBasedInitValue(
          key,
          upgradeConfigData.changed,
          fieldValues
        );

        if (upgradeConfigData.changed) {
          this.valueChange$.next({
            ...fieldValues,
            ...upgradeConfigData
          });
        } else {
          this.manageController.setValueToUpgrade({[key]: fieldValues});
          const {upgradeData, ...widgetInfo} = upgradeConfigData;
          this.valueChange$.next(widgetInfo);
        }
        break;
      default:
        this.manageController.setValueToUpgrade({[key]: fieldValues});
        break;
    }
  }

  private checkChangedValueBasedInitValue(
    key: string,
    changed: boolean,
    fieldValues: UpgradeValues
  ) {
    const initValue =
      this.manageController.GetInitValues[key].currentValue ||
      this.manageController.GetInitValues[key];
    if (changed) {
      if (fieldValues.newValue === initValue) {
        fieldValues.currentValue = fieldValues.newValue;
        return false;
      } else {
        return changed;
      }
    } else {
      return changed;
    }
  }

  async getObservedValue(
    observedValue: string | number | boolean | undefined,
    observeKey: string,
    index = 0 // index used to search value if widget is included in a formArray (multipleWidgetGroup -> multiple same key)
  ) {
    const widgetValues = await this.manageController.getProvisioningValues();
    const observed = df.findNodes(widgetValues, (node) =>
      Object.prototype.hasOwnProperty.call(node, observeKey)
    ) as any;
    if (observed.length > 0) {
      if (observed.length > 1) {
        observedValue = observed[index][observeKey];
      } else {
        observedValue = observed[0][observeKey];
      }
    }
    return observedValue;
  }

  async getProvisioningValues() {
    let provisioningData = null;
    if (this.manageController.initialized)
      provisioningData =
        await this.manageController.getProvisioningValues(true);

    return provisioningData;
  }

  async setUrlGetDataRequest(
    url: string,
    observedKey?: string,
    observedValue?: string | number | boolean
  ) {
    let params: any = {};

    if (observedKey && !observedValue) {
      observedValue = await this.getObservedValue(observedValue, observedKey);
      params[observedKey] = observedValue;
    }

    const provisioningData = (await this.getProvisioningValues()) as any;
    if (provisioningData) {
      params.provisioning = encodeURIComponent(
        JSON.stringify(provisioningData.values)
      );
      const {values, ...rest} = provisioningData;
      params = {...params, ...values, ...rest};
    }
    const newUrl = this.templateController.interpolateOnTemplate(url, params);
    return newUrl;
  }

  async setValidationRequestParams(
    url: string,
    rawBody: string | any,
    onEditParams?: widgetValidationBeRequest,
    fieldValue?: {[key: string]: any}
  ) {
    let rawUrl = url;

    let provisioningData = (await this.getProvisioningValues()) as any;
    if (provisioningData)
      provisioningData = {...provisioningData, ...provisioningData.values};

    if (
      this.manageController.getParsingMode === ManageModeEnum.Edit &&
      onEditParams
    )
      rawUrl = onEditParams.url || url;

    let newUrl = this.templateController.interpolateOnTemplate(
      rawUrl,
      provisioningData ?? fieldValue
    );

    let newBody = rawBody;
    if (rawBody) {
      switch (rawBody) {
        case 'provisioning':
          newBody = provisioningData?.values ?? fieldValue;
          break;
        case 'modalForm':
          if (this.ModalFormData) {
            newBody = this.ModalFormData;
            if (
              Object.keys(newBody).length > 0 &&
              newBody.constructor === Object
            ) {
              newBody = Array.isArray(Object.values(newBody))
                ? Object.values(newBody)[0]
                : newBody;
              newBody =
                Object.values(newBody).length > 0
                  ? newBody
                  : (provisioningData?.values ?? fieldValue);
            } else {
              newBody = provisioningData?.values ?? fieldValue;
            }
          }
          break;
        default:
          newBody = this.templateController.interpolateOnTemplate(
            JSON.stringify(rawBody),
            provisioningData ?? fieldValue
          );
          break;
      }
    }

    return {newUrl, newBody};
  }

  filterErrors(
    err: any,
    fieldName?: string,
    filter?: filterError,
    index?: number
  ) {
    let errors = [];
    if (err?.error?.errors) {
      // MockError TO-BE:
      // err.error.errors = [
      //   {
      //     errorLabel:
      //       'PROVISIONING_FILE.SHARED.BACKEND_ERROR_MESSAGES.K8S.NAME.ALREADY_EXIST',
      //     fieldName: 'name',
      //     index: 0  // opzionale
      //     params: null
      //   }
      // ];
      const filterKey = filter?.fieldName || fieldName;
      const rawErrors = err.error.errors;
      if (this.checkCorrectFormatError(rawErrors)) {
        errors = rawErrors.filter(
          (err: widgetFieldError) =>
            err.fieldName === filterKey &&
            (!filter?.checkIndex || err.index === index)
        );
      } else {
        // This case re-map error response when error aren't formatted from BE,
        // example when url has a format error, or missing parameters
        for (const keyError in rawErrors) {
          errors.push({
            errorLabel: rawErrors[keyError][0],
            fieldName: filterKey
          });
        }
      }
    } else {
      errors.push({errorLabel: err?.error?.detail, fieldName: fieldName});
    }
    return errors.length === 0 ? null : {errorBe: [errors[0]]};
  }

  private checkCorrectFormatError(
    toBeDetermined: widgetFieldError[] | any
  ): toBeDetermined is widgetFieldError[] {
    if ((toBeDetermined as widgetFieldError[])[0]?.fieldName) {
      return true;
    }
    return false;
  }

  public requireCartUpdate() {
    this.manageController.updateCart();
  }

  public getInitialRefAttributes(key: string, attribute?: keyof RefInitValues) {
    let propertyTarget: RefInitValues | undefined;
    const valuesRef = this.manageController.GetReferenceValues;
    if (valuesRef) {
      propertyTarget = valuesRef.find((e: RefInitValues) => e.property === key);
    }

    return propertyTarget && attribute
      ? propertyTarget[attribute]
      : (propertyTarget ?? null);
  }

  public getRefValue(key: string) {
    let initRefValue = null;
    initRefValue = this.getInitialRefAttributes(key, 'value');
    return initRefValue;
  }

  public async interpolateManageParamsOnAction(action: any) {
    if (
      this.manageController.initialized &&
      action.manageParams &&
      (action.manageParams as ManageRequestData).initValues
    ) {
      let newAction = JSON.parse(JSON.stringify(action));
      const manageData: any = await this.getProvisioningValues();
      newAction.manageParams.initValues =
        this.templateController.interpolateOnTemplate(
          action.manageParams.initValues,
          manageData.values
        );
      return newAction;
    }
    return action;
  }

  public async searchOnDeepDataSource(
    path: string,
    context?: string,
    fromInitValues = false
  ) {
    if (context) path = path.replace('/context/', context);
    let widgetValues = await this.manageController.getProvisioningValues();
    widgetValues =
      this.manageController.getCleanedValuesFromStepIndex(widgetValues);
    const newPath = this.templateController.interpolateOnTemplate(
      path,
      widgetValues
    );
    return this.manageController.searchOnDeepDataSource(
      newPath,
      fromInitValues
    );
  }

  public emitUpdate(key: string, value: any, context: string) {
    const payload: WidgetUpdatePayload = {
      key: key,
      value: value,
      context: context
    };

    this.manageController.updateData$.next(payload);
  }


  public checkToContextUpdate(
    scope: WidgetObserveScope = WidgetObserveScope.GLOBAl,
    context: string,
    callback: (data: any) => void,
    payload?: WidgetUpdatePayload
  ): void {
    if (scope === WidgetObserveScope.CONTEXT) {
      if (context && context === payload?.context) callback(payload);
    } else {
      callback(payload);
    }
  }
}
