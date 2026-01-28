import {ManageModeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/mange-mode-enum';
import {Injectable, inject} from '@angular/core';
import {UntypedFormGroup} from '@angular/forms';
import * as df from 'd-forest';
import {Subject, delay, of} from 'rxjs';
import {WidgetLayoutEnum} from '../../core/enums/widget-layout.enum';
import {RefInitValues} from '../../core/models/ManageRequestData.model';
import {UpgradeValues} from '../../core/models/UpgradeValues.model';

import {WidgetUpdatePayload} from '../../core/models/widgets.model';
import {CartService} from '../../core/services/cart-service/cart-service.service';
@Injectable({
  providedIn: 'root'
})
export class ManageController {
  private cartService = inject(CartService);

  readonly widgetLayout = WidgetLayoutEnum;

  private typologyId!: string;
  private controllerName: string = '';
  private deploymentId: string;
  private deploymentParentId!: string;
  private snapshotId?: string;

  private parsingMode: ManageModeEnum = ManageModeEnum.Create;

  private wizardForm!: UntypedFormGroup;

  private totalRequestes = 0;
  private completedRequestes = 0;
  public get isFullLoaded() {
    return this._isFullLoaded;
  }

  private _isFullLoaded = false;

  private manageInputValues: any | null = null;
  public datasource = {} as any;
  public initValues = {} as any;
  private initValuesFromReference: RefInitValues[] | undefined;

  public extraState: any;

  get DataSource() {
    return this.datasource;
  }

  get GetWizardForm() {
    return this.wizardForm;
  }

  get GetInitValues() {
    return this.initValues;
  }

  get GetReferenceValues() {
    return this.initValuesFromReference;
  }

  public updateData$: Subject<WidgetUpdatePayload> =
    new Subject<WidgetUpdatePayload>();

  get getParsingMode() {
    return this.parsingMode;
  }

  get DeploymentParentId() {
    return this.deploymentParentId;
  }

  get TypologyId() {
    return this.typologyId;
  }

  get ControllerName() {
    return this.controllerName;
  }
  get DeploymentId() {
    return this.deploymentId;
  }

  get SnapshotId() {
    return this.snapshotId;
  }

  private manageSubmitErrors$!: Subject<any>;
  get getManageSubmitErrors() {
    return this.manageSubmitErrors$;
  }

  private manageScrollToFragment$!: Subject<any>;
  get getScrollToFragment() {
    return this.manageScrollToFragment$;
  }
  private loadComplete$!: Subject<boolean>;
  get loadComplete() {
    return this.loadComplete$;
  }

  hasCart = false;

  get HasCart() {
    return this.hasCart;
  }

  upgradableValues: any | null = null;

  initialized = false;

  init() {
    this.manageScrollToFragment$ = new Subject<any>();
    this.updateData$ = new Subject<WidgetUpdatePayload>();
    this.manageSubmitErrors$ = new Subject<any>();
    this.loadComplete$ = new Subject<boolean>();
    this.initialized = true;
    this.hasCart = false;
  }

  addRequest(fromDatasource = false) {
    if (fromDatasource && this.initialized) {
      this.totalRequestes++;
    } else if (!this.isFullLoaded && this.initialized) this.totalRequestes++;
  }

  completedRequest(fromDatasource = false) {
    if (this.initialized) {
      if (fromDatasource) {
        const simulateDtsReq = of(fromDatasource).pipe(delay(100));
        simulateDtsReq.subscribe(() => {
          this.completedRequestes++;
          this.checkIsFullLoaded();
        });
      } else if (!this.isFullLoaded) this.completedRequestes++;
      this.checkIsFullLoaded();
    }
  }

  private checkIsFullLoaded() {
    if (!this.isFullLoaded && this.completedRequestes === this.totalRequestes) {
      this.loadComplete?.next(true);
      this._isFullLoaded = true;
    }
  }

  saveDataSource(datasource: any) {
    this.datasource = datasource;
  }

  getDataSource(sourcePath: string) {
    this.addRequest(true);
    const path = sourcePath.split('.');
    const datasource = df.findByPath(this.datasource, path) as any;
    this.completedRequest(true);
    return datasource;
  }

  /**
   * @example
   * Here an example of template to use this method:
   * ```
   * datasource: "regions[value={{location}}].autoConfig.blocked[project={{project}}]"
   * ```
   */
  searchOnDeepDataSource(path: string, fromInitValues = false) {
    if (fromInitValues && path === ':root') return this.GetInitValues;

    const regex = /[^.[\]]+|\[(.*?)\]/g;
    const keys = path.match(regex);

    if (!keys) return;

    this.addRequest(true);
    const valueFound = keys.reduce(
      (currentValue: any, key: string) => {
        if (!currentValue) return undefined;

        if (/\[(.*?)\]/g.test(key)) {
          key = key.slice(1, -1);
          if (Array.isArray(currentValue)) {
            const [property, value] = key.split('=');
            if (typeof value === 'undefined') {
              return undefined;
            } else {
              return currentValue.find((item: any) => item[property] == value);
            }
          } else {
            return undefined;
          }
        } else {
          return currentValue[key];
        }
      },
      fromInitValues ? this.GetInitValues : this.datasource
    );
    this.completedRequest(true);

    return valueFound;
  }

  /**
   * @deprecated The method should not be used.
   *
   * Need to refactor all references to use {@link searchOnDeepDataSource}
   *
   * @see {widgetController.searchOnDeepDataSource(path)}
   */
  searchOnDataSource(
    dataSourcePath: any,
    filterParams: string | number | boolean,
    observeValuePath: string
  ) {
    this.addRequest(true);
    let sourceIndex: number | undefined;
    const path = dataSourcePath.split('[')[0] as any;
    let datasource = this.getDataSource(path);
    if (Array.isArray(datasource)) {
      datasource.filter((d: any, index: number) => {
        if (d[observeValuePath] === filterParams) {
          sourceIndex = index;
        }
      });
    }
    datasource = this.getFromDataSource(sourceIndex ?? '', dataSourcePath);
    this.completedRequest(true);
    return datasource[0];
  }
  private getFromDataSource(
    sourceIndex: number | string,
    ...selectors: string[]
  ) {
    return [...selectors].map((s) =>
      s
        .replace(/\[([^\\[\]]*)\]/g, `.${sourceIndex}.`)
        .split('.')
        .filter((t: string) => t !== '')
        .reduce(
          (prev: {[x: string]: any}, cur: string | number) => prev && prev[cur],
          this.datasource
        )
    );
  }

  setDeploymentParentId(parentId: string) {
    this.deploymentParentId = parentId;
  }

  setDeploymentId(deploymentId: string) {
    this.deploymentId = deploymentId;
  }

  setsnapshotId(snapshotId?: string) {
    if (snapshotId) this.snapshotId = snapshotId;
  }
  saveTypologyId(typologyId: string, controllerName: string) {
    this.typologyId = typologyId;
    this.controllerName = controllerName ?? '';
  }
  cleanManageData() {
    this.datasource = null;
    this.totalRequestes = 0;
    this.completedRequestes = 0;
    this._isFullLoaded = false;
    this.getScrollToFragment.complete();
    this.loadComplete.complete();
    this.updateData$.complete();
    this.getManageSubmitErrors.complete();
    this.extraState = undefined;
    this.initValues = null;
    this.upgradableValues = null;
    this.initialized = false;
    this.hasCart = false;
    this.initValuesFromReference = undefined;
    this.snapshotId = undefined;
  }

  saveInitValues(placeholders: any) {
    this.initValues = placeholders;
  }
  setWidgetValue(formValue: any): void {
    this.manageInputValues = formValue;
  }

  saveReferenceValues(valuesRef: RefInitValues[]) {
    this.initValuesFromReference = valuesRef;
  }

  getProvisioningValues(partialValues = false) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(
          partialValues
            ? {
                deploymentId: this.DeploymentId,
                parentId: this.DeploymentParentId,
                typologyId: this.TypologyId,
                snapshotId: this.SnapshotId,
                values:
                  !this.isFullLoaded && this.parsingMode === ManageModeEnum.Edit
                    ? this.GetInitValues
                    : this.initialized
                      ? this.getCleanedValuesFromStepIndex(null, true)
                      : null
              }
            : this.manageInputValues
        );
      }, 0);
    });
  }

  public getCleanedValuesFromStepIndex(
    values?: any,
    addUpgradableValue?: boolean
  ) {
    const rawValue = values ?? this.manageInputValues ?? {};
    const formatedData: any = {};
    Object.keys(rawValue).forEach((section: any) => {
      Object.entries(rawValue[section]).forEach((entry) => {
        const [key, value] = entry;
        formatedData[key] = value;
      });
    });

    return addUpgradableValue
      ? this.mergeUpgradableValues(formatedData)
      : formatedData;
  }

  private mergeUpgradableValues(values: any) {
    return {
      ...values,
      ...this.upgradableValues
    };
  }

  setParsingMode(mode: ManageModeEnum): void {
    this.parsingMode = mode;
  }

  addParamsToNameFieldForBeValidation(params: any, template: any) {
    const deploymentNameNode = df.findNode(
      template,
      (node) => node['key'] === 'name'
    ) as any;
    if (deploymentNameNode.validationBE) {
      deploymentNameNode.validationBE = {
        ...deploymentNameNode.validationBE,
        ...params
      };
    }
  }

  setWizardForm(form: UntypedFormGroup): void {
    this.wizardForm = form;
  }

  setValueToUpgrade(values: any) {
    this.upgradableValues = {
      ...this.upgradableValues,
      ...values
    };
  }

  handleSubmitErrors(errors: any) {
    if (!this.manageSubmitErrors$)
      this.manageSubmitErrors$ = new Subject<any>();

    this.manageSubmitErrors$.next(errors);
  }

  setScrollToFragment(index: number, fragment: string) {
    this.manageScrollToFragment$.next({index: index, fragment: fragment});
  }

  checkUpgradableValueOnLoad(widget: any, placeholders: any, key: any) {
    if (widget?.upgradable) {
      if (typeof placeholders[key] === 'object') {
        let fieldValues = new UpgradeValues();
        fieldValues = {...fieldValues, ...placeholders[key]};
        if (this.parsingMode === ManageModeEnum.Edit) {
          this.setValueToUpgrade({[key]: fieldValues});
        } else {
          fieldValues.newValue = fieldValues.currentValue;
          fieldValues.scheduledUpgrade = false;
          fieldValues.scheduledUpdateDate = null;
          this.setValueToUpgrade({[key]: fieldValues});
        }
        return fieldValues.currentValue;
      } else {
        // for retrocompatibility
        let fieldValues = new UpgradeValues();
        fieldValues.currentValue = placeholders[key];
        fieldValues.newValue = placeholders[key];
        fieldValues.scheduledUpgrade = false;
        fieldValues.scheduledUpdateDate = null;
        this.setValueToUpgrade({[key]: fieldValues});
        return placeholders[key];
      }
    } else {
      return placeholders[key];
    }
  }

  public updateCart() {
    if (this.HasCart) {
      this.getProvisioningValues(true).then((deploymentData) => {
        this.cartService.updateCart$.next(deploymentData);
      });
    }
  }
}
