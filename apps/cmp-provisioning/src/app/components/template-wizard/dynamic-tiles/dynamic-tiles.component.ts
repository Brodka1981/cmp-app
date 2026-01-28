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
  ControlContainer,
  FormGroup,
  FormGroupDirective,
  UntypedFormArray,
  UntypedFormControl,
  UntypedFormGroup,
  ValidatorFn,
  Validators
} from '@angular/forms';
import * as df from 'd-forest';
import {Subscription} from 'rxjs';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {ManageModeEnum} from '../../../core/enums/mange-mode-enum';
import {InputAttributes} from '../../../core/models/InputAttributes.model';
import {WidgetUpdatePayload} from '../../../core/models/widgets.model';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';

@Component({
  selector: 'aru-dynamic-tiles',
  templateUrl: './dynamic-tiles.component.html',
  styleUrls: ['./dynamic-tiles.component.scss'],
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class DynamicTilesComponent implements OnInit, OnDestroy {
  private parentForm = inject(FormGroupDirective);
  private dynamicService = inject(DynamicService);
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private manageController = inject(ManageController);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() formArray: UntypedFormArray | null = null;

  @Input() context: string;

  @Output() outputEvent = new EventEmitter();
  fieldControl!: UntypedFormControl;
  formGroupRef!: UntypedFormGroup;
  loader = false;
  fieldChecked: string | null = null;
  updateOnItemsChange: string[] | null = null;
  updateSubscription!: Subscription;

  ngOnInit(): void {
    this.updateOnItemsChange = this.fieldset.updateOnItemChange;
    this.initTiles(this.fieldset.onInit);

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateTiles.bind(this),
          payload
        );
      }
    );
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
  }
  private initTiles(
    onInit?: boolean,
    observedValue?: string | number | boolean
  ) {
    /* data from  Parent Widget */
    if (this.fieldset.dataFromParent) {
      this.setTilesData(this.fieldset.data, this.fieldset.model[0]);

      /* data from Manage Data Source */
    } else if (this.fieldset.datasource) {
      this.setTilesValueFromDatasource(observedValue);

      /* data from API */
    } else if (this.fieldset.api) {
      if (this.fieldset.observe && observedValue && !onInit) {
        this.getTilesValueFromService(observedValue);
      } else {
        this.getTilesValueFromService();
      }

      /* static data from template */
    } else {
      this.manageTiles();
    }
  }

  private updateTiles(payload: WidgetUpdatePayload) {
    if (payload.key === this.fieldset.observe)
      this.initTiles(false, payload.value);

    this.updateTilesByOtherItems(payload.key);
  }

  private setTilesValueFromDatasource(
    observedValue: string | number | boolean | undefined
  ) {
    this.loader = true;
    if (this.fieldset.observe) {
      this.fieldControl?.setValue(null);
      this.setTilesDataFiltered(this.fieldset.datasource, observedValue);
    } else {
      const sourcePath = this.fieldset.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setTilesData(datasource, this.fieldset.model);
    }
  }

  private async setTilesDataFiltered(
    datasourcePath: string,
    observedValue?: string | number | boolean
  ) {
    if (!observedValue)
      observedValue = await this.getObservedValue(observedValue);

    if (observedValue && this.fieldset.observeValuePath) {
      const datasource = this.manageController.searchOnDataSource(
        datasourcePath,
        observedValue,
        this.fieldset.observeValuePath
      );
      this.setTilesData(datasource, this.fieldset.model);
    } else {
      const datasource =
        await this.widgetController.searchOnDeepDataSource(datasourcePath);
      if (!datasource) return;
      this.setTilesData(datasource, this.fieldset.model);
    }
  }

  private async getObservedValue(
    observedValue: string | number | boolean | undefined
  ) {
    const widgetValues = await this.manageController.getProvisioningValues();
    const observed = df.findNodes(widgetValues, (node) =>
      Object.prototype.hasOwnProperty.call(node, this.fieldset.observe)
    ) as any;
    if (observed.length > 0) {
      observedValue = observed[0][this.fieldset.observe];
    }
    return observedValue;
  }

  private async getTilesValueFromService(
    observedValue?: string | number | boolean
  ) {
    const {service, verb, url, model} = this.fieldset.api;
    const urlUpdated = await this.widgetController.setUrlGetDataRequest(
      url,
      this.fieldset.observe,
      observedValue
    );
    this.loader = true;
    this.manageController.addRequest();
    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, false)
      .subscribe({
        next: (data) => {
          if (data.length === 0) {
            this.callBackServiceError();
          } else {
            this.setTilesData(data, model);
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

  private setTilesData(data: any, model: any) {
    const tiles: any[] = [];
    data.forEach((element: any) => {
      tiles.push(this.templateController.interpolateOnTemplate(model, element));
    });
    this.fieldset.elements = tiles;
    this.manageTiles();
    this.loader = false;
  }

  private manageTiles() {
    if (this.fieldset.randomsort) {
      this.fieldset.elements = this.templateController.shuffleList(
        this.fieldset.elements
      );
    }

    this.addTilesControls();
    const selected = this.getSelectedTileValue();
    if (selected) {
      this.fieldControl?.setValue(selected);
      this.checkUpgradableTileValue(selected);
      this.tileSelectionCallBack(selected);
    } else {
      this.checkUpgradableTileValue(null);
    }

    this.fieldset.elements.forEach((el: any) => {
      this.widgetController.checkDisabled(el.input, this.fieldset.elements);
    });
  }

  private checkUpgradableTileValue(selected: any) {
    if (
      this.widgetController.getParsingMode() === ManageModeEnum.Create &&
      this.fieldset.upgradable
    ) {
      this.widgetController.setUpgradableValue(
        selected,
        selected,
        this.index,
        this.fieldset.elements[0].input.key,
        this.fieldset.upgradeData
      );
    }
  }

  private getSelectedTileValue() {
    let initRefValue = this.widgetController.getRefValue(
      this.fieldset.elements[0].input.key
    );
    const selectedValue =
      this.fieldset.lastUpgradableSelectedValue ??
      initRefValue ??
      this.fieldset?.api?.selected ??
      this.fieldset?.model?.selected ??
      this.fieldset?.selected ??
      this.fieldset.elements.find((e: any) => e.input.checked === true)?.input
        .value ??
      this.fieldChecked;

    if (
      this.fieldset.elements.length === 1 &&
      this.fieldset.elements[0].input?.checkedIfUnique
    ) {
      this.fieldset.elements[0].input.checked = true;
      return this.fieldset.elements[0].input.value;
    }

    return this.fieldset.elements.find(
      (e: any) => e.input.value === selectedValue
    )
      ? selectedValue
      : null;
  }

  private addTilesControls() {
    if (this.formArray != null) {
      this.formGroupRef = this.formArray.get(
        `${this.index}`
      ) as UntypedFormGroup;
      if (this.formGroupRef == null) {
        this.formGroupRef = new UntypedFormGroup({});
        this.formArray.push(this.formGroupRef);
        this.formGroupRef = this.formArray.get(
          `${this.index}`
        ) as UntypedFormGroup;
      }
      this.fieldset.elements.forEach((element: any) => {
        this.registerTilesValidatorOnFormGroupInArray(
          element,
          this.formGroupRef
        );
      });
    } else {
      // TODO: add check if exist but fieldControl key is different
      if (!this.parentForm.form.controls[this.index]) {
        this.formGroupRef = new UntypedFormGroup({});
        this.registerTilesValidator(
          this.fieldset.elements[0],
          this.formGroupRef
        );
        this.parentForm.form.addControl(`${this.index}`, this.formGroupRef);
      } else {
        this.registerTilesValidator(
          this.fieldset.elements[0],
          this.parentForm.form.controls[this.index] as FormGroup
        );
      }
      this.formGroupRef = this.parentForm.form.controls[
        this.index
      ] as UntypedFormGroup;
    }
    this.fieldControl = this.formGroupRef?.get(
      this.fieldset.elements[0].input.key
    ) as UntypedFormControl;
  }

  private registerTilesValidatorOnFormGroupInArray(
    field: InputAttributes,
    formGroup: UntypedFormGroup
  ) {
    {
      const validators: ValidatorFn[] = [];
      if (field.input.key != null) {
        if (field.input.required) {
          validators.push(Validators.required);
        }
        if (this.formArray?.get(`${this.index}`)) {
          const alreadyExistFromGroup = this.formArray.get(
            `${this.index}`
          ) as UntypedFormGroup;
          this.registerTilesControl(alreadyExistFromGroup, field, validators);
        } else {
          this.registerTilesControl(formGroup, field, validators);
          this.formArray?.push(formGroup);
        }
      }
    }
  }

  private registerTilesValidator(
    field: InputAttributes,
    newFormGroup: UntypedFormGroup
  ) {
    const validators: ValidatorFn[] = [];
    if (field.input.key != null) {
      if (field.input.required) {
        validators.push(Validators.required);
      }
      if (this.parentForm.form.controls[this.index]) {
        const alreadyExistFromGroup = this.parentForm.form.controls[
          this.index
        ] as UntypedFormGroup;
        this.registerTilesControl(alreadyExistFromGroup, field, validators);
      } else {
        this.registerTilesControl(newFormGroup, field, validators);
      }
    }
  }

  private registerTilesControl(
    formGroup: UntypedFormGroup,
    field: InputAttributes,
    validators: ValidatorFn[]
  ) {
    formGroup.registerControl(
      field.input.key,
      new UntypedFormControl('', validators)
    );

    if (field.select) {
      formGroup.registerControl(
        field.select.name,
        new UntypedFormControl('', Validators.required)
      );
    }
  }

  onTileSelected(
    event: Event,
    disabled: boolean,
    withSelect: boolean,
    key: string,
    icon: string,
    fieldControlSelectName?: string,
    value?: any
  ): void {
    event.preventDefault();

    const isAlreadySelected =
      this.fieldChecked === value &&
      this.fieldChecked === this.fieldControl.value;

    if (disabled || isAlreadySelected) return;

    this.fieldControl?.setValue(value);
    this.fieldControl.markAsDirty();
    this.fieldControl.markAsTouched();
    this.tileSelectionCallBack(value);

    if (this.fieldset.upgradable && !isAlreadySelected) {
      let currentValue;
      if (this.widgetController.getParsingMode() !== ManageModeEnum.Edit) {
        currentValue = value;
      } else {
        const currentValues =
          this.manageController.getCleanedValuesFromStepIndex() ??
          this.manageController.GetInitValues;
        currentValue = currentValues
          ? (currentValues[key].currentValue ?? currentValues[key])
          : value;
      }

      this.widgetController.setUpgradableValue(
        currentValue,
        value,
        this.index,
        key,
        this.fieldset.upgradeData
      );

      this.fieldset.lastUpgradableSelectedValue = value;
    }

    const fieldElement = event.target as Element;
    if (withSelect && fieldControlSelectName) {
      const select = fieldElement.parentNode?.querySelector('select');
      const selectedValue = select?.value;
      if (select != undefined) {
        if (!this.formGroupRef.controls[fieldControlSelectName]) {
          this.formGroupRef.addControl(
            fieldControlSelectName,
            new UntypedFormControl('', Validators.required)
          );
        }
        this.formGroupRef.controls[fieldControlSelectName].setValue(
          selectedValue ? selectedValue : ''
        );
        // this.parentForm.form.updateValueAndValidity;
      }
    } else {
      if (
        fieldControlSelectName &&
        this.formGroupRef.controls[fieldControlSelectName] != undefined
      ) {
        this.formGroupRef.controls[fieldControlSelectName].setValue('');
        this.formGroupRef.removeControl(fieldControlSelectName);
        // this.parentForm.form.updateValueAndValidity;
      }
    }
  }

  updateTilesControlAndValue(
    event: Event,
    fieldControlName: string,
    icon: string,
    fieldControlSelectName?: string
  ): void {
    const selectElement = event.target as Element;
    const select = selectElement.parentNode?.querySelector('select');
    const selectedValue = select?.value;
    const inputElement = selectElement.parentNode?.querySelector('input');
    if (inputElement) {
      const inputValue = inputElement?.getAttribute('target-value');
      if (fieldControlSelectName) {
        if (!this.formGroupRef.controls[fieldControlSelectName]) {
          this.formGroupRef.addControl(
            fieldControlSelectName,
            new UntypedFormControl('', Validators.required)
          );
        }
        this.formGroupRef.controls[fieldControlSelectName].setValue(
          selectedValue
        );
      }
      this.formGroupRef.controls[fieldControlName].setValue(inputValue);
      this.fieldChecked = inputValue ? inputValue : inputElement?.id;
      // this.parentForm.form.updateValueAndValidity;
    }
  }

  private checkToWizardUpdate(newfieldChecked: any) {
    if (newfieldChecked != this.fieldChecked) {
      const key = this.fieldset.elements[0].input.key;
      this.widgetController.emitUpdate(key, newfieldChecked, this.context);
    }
    this.fieldChecked = newfieldChecked;
  }

  private tileSelectionCallBack(newfieldChecked: any) {
    if (this.fieldset.dataFromParent) {
      if (
        this.fieldset.elements.find(
          (elem: any) => elem.input.value === newfieldChecked
        )
      ) {
        this.outputEvent.emit({
          category: this.fieldset?.category,
          checked: this.fieldChecked
        });
      }
    }

    if (this.manageController.initialized) {
      if (this.fieldset.onCart) this.widgetController.requireCartUpdate();
      this.checkToWizardUpdate(newfieldChecked);
    }
  }

  private updateTilesByOtherItems(key: string) {
    if (this.updateOnItemsChange?.includes(key)) {
      this.initTiles(false);
    }
  }

  getClassCheckForm(element: any) {
    return element.customCol && element.customCol <= 12
      ? `form-check col-${element.customCol}`
      : 'form-check form-check-width';
  }
}
