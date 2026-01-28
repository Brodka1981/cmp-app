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
  FormGroupDirective,
  UntypedFormArray,
  UntypedFormControl,
  UntypedFormGroup,
  ValidatorFn,
  Validators
} from '@angular/forms';
import * as df from 'd-forest';
import * as _ from 'lodash';
import {Subscription} from 'rxjs';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {ManageModeEnum} from '../../../core/enums/mange-mode-enum';
import {InputAttributes} from '../../../core/models/InputAttributes.model';
import {WidgetUpdatePayload} from '../../../core/models/widgets.model';
import {CartService} from '../../../core/services/cart-service/cart-service.service';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';
import {WidgetController} from './../../../controllers/widget-controller/widget.controller';

@Component({
  selector: 'aru-dynamic-cards-select',
  templateUrl: './dynamic-cards-select.component.html',
  styleUrls: ['./dynamic-cards-select.component.scss'],
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class DynamicCardsSelectComponent implements OnInit, OnDestroy {
  private parentForm = inject(FormGroupDirective);
  private dynamicService = inject(DynamicService);
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private manageController = inject(ManageController);
  private cartService = inject(CartService);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() formArray: UntypedFormArray | null = null;

  @Input() context: string;
  @Output() outputEvent = new EventEmitter();

  fieldControl!: UntypedFormControl;
  formGroupRef!: UntypedFormGroup;
  loader = false;
  fieldChecked: string | null = null;
  isAlreadySelected: boolean = false;
  updateOnItemsChange: string[] | null = null;
  updateSubscription!: Subscription;

  ngOnInit(): void {
    this.updateOnItemsChange = this.fieldset.updateOnItemChange;
    this.initCards(this.fieldset.onInit);

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateCardSelect.bind(this),
          payload
        );
      }
    );

    this.selectRightTab();
  }

  private selectRightTab() {
    if (this.widgetController.getParsingMode() === ManageModeEnum.Edit) {
      var currentTemplate = this.manageController.initValues?.template;

      this.fieldset.elements.forEach((card: any) => {
        var myOpt = card.options.find((x: any) => x.key === currentTemplate);
        if (myOpt) {
          this.fieldChecked = currentTemplate;
          this.fieldControl.setValue(currentTemplate);

          card.input.value = currentTemplate;
          card.selectLabel = myOpt.name;

          this.cardSelectionCallBack(currentTemplate);
        }
      });
    }
  }

  private updateCardSelect(payload: WidgetUpdatePayload) {
    if (payload.key === this.fieldset.observe)
      this.initCards(false, payload.value);

    this.updateCardsByOtherItems(payload.key);
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
  }

  private initCards(
    onInit?: boolean,
    observedValue?: string | number | boolean
  ) {
    /* data from parent widget */
    if (this.fieldset.dataFromParent) {
      this.setCardsData(this.fieldset.data, this.fieldset.model[0]);

      /* data from Manage Data Source */
    } else if (this.fieldset.datasource) {
      this.setCardValueFromDatasource(observedValue);

      /* data from API */
    } else if (this.fieldset.api) {
      if (this.fieldset.observe && observedValue && !onInit) {
        this.getCardsValueFromService(observedValue);
      } else {
        this.getCardsValueFromService();
      }

      /* static data from template */
    } else {
      this.manageCards();
    }
  }

  private setCardValueFromDatasource(
    observedValue: string | number | boolean | undefined
  ) {
    this.loader = true;
    if (this.fieldset.observe) {
      this.fieldControl?.setValue(null);
      this.setCardsDataFiltered(this.fieldset.datasource, observedValue);
    } else {
      const sourcePath = this.fieldset.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setCardsData(datasource, this.fieldset.model);
    }
  }

  private async setCardsDataFiltered(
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
      this.setCardsData(datasource, this.fieldset.model);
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

  private async getCardsValueFromService(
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
            this.setCardsData(data, model);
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

  private groupBy(list: any[], getKey: (item: any) => string) {
    return list.reduce(
      (previous, currentItem) => {
        const group = getKey(currentItem);
        if (!previous[group]) previous[group] = [];
        previous[group].push(currentItem);
        return previous;
      },
      {} as Record<string, any[]>
    );
  }

  private setCardsData(data: any, model: any) {
    let cards: any[] = [];
    data.forEach((element: any) => {
      cards.push(this.templateController.interpolateOnTemplate(model, element));
    });
    let groups = _.groupBy(cards, 'groupBy');

    var tmp: any[] = [];
    Object.keys(groups).forEach((key) => {
      let objDefault = groups[key].find((obj: any) => obj.isDefault);
      objDefault =
        objDefault && objDefault.isDefault ? objDefault : groups[key][0];
      if (objDefault) {
        if (!objDefault.selectLabel) objDefault.selectLabel = objDefault.name;
        objDefault.options = groups[key].map((obj: any) => {
          return {
            key: obj.input.value,
            name: obj.selectLabel || obj.name
          };
        });
        tmp.push(objDefault);
      }
    });

    cards = tmp;
    this.fieldset.elements = cards;
    this.manageCards();
    this.loader = false;
  }

  updateValue(templateValue: any) {
    const selected = this.getSelectedCardValue();
    this.fieldset.elements.every((el: any) => {
      if (el.input.value == selected) {
        el.input.value = templateValue;
        return false;
      }
      return true;
    });
  }

  private manageCards() {
    if (this.fieldset.randomsort) {
      this.fieldset.elements = this.templateController.shuffleList(
        this.fieldset.elements
      );
    }
    this.addCardsControls();
    const selected = this.getSelectedCardValue();
    if (selected) {
      this.fieldControl?.setValue(selected);
      this.checkUpgradableCardValue(selected);
      this.cardSelectionCallBack(selected);
    }
    this.fieldset.elements.forEach((el: any) => {
      this.widgetController.checkDisabled(el.input, this.fieldset.elements);
    });
  }

  private checkUpgradableCardValue(selected: any) {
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

  private getSelectedCardValue() {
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
      this.manageController.initValues?.template ??
      this.fieldChecked;

    return this.fieldset.elements.find(
      (e: any) => e.input.value === selectedValue
    )
      ? selectedValue
      : null;
  }

  private addCardsControls() {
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
        this.registerCardsValidatorOnFormGroupInArray(
          element,
          this.formGroupRef
        );
      });
    } else {
      // TODO: add check if exist but fieldControl key is different
      if (!this.parentForm.form.controls[this.index]) {
        this.formGroupRef = new UntypedFormGroup({});
        this.fieldset.elements.forEach((element: any) => {
          this.registerCardsValidator(element, this.formGroupRef);
        });

        this.parentForm.form.addControl(`${this.index}`, this.formGroupRef);
      }
      this.formGroupRef = this.parentForm.form.controls[
        this.index
      ] as UntypedFormGroup;
    }
    this.fieldControl = this.formGroupRef?.get(
      this.fieldset.elements[0].input.key
    ) as UntypedFormControl;
  }

  private registerCardsValidatorOnFormGroupInArray(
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
          this.registerCardsControl(alreadyExistFromGroup, field, validators);
        } else {
          this.registerCardsControl(formGroup, field, validators);
          this.formArray?.push(formGroup);
        }
      }
    }
  }

  private registerCardsValidator(
    field: InputAttributes,
    newFormGroup: UntypedFormGroup
  ) {
    {
      const validators: ValidatorFn[] = [];
      if (field.input.key != null) {
        if (field.input.required) {
          validators.push(Validators.required);
        }
        if (this.parentForm.form.controls[this.index]) {
          const alreadyExistFromGroup = this.parentForm.form.controls[
            this.index
          ] as UntypedFormGroup;
          this.registerCardsControl(alreadyExistFromGroup, field, validators);
        } else {
          this.registerCardsControl(newFormGroup, field, validators);
        }
      }
    }
  }

  private registerCardsControl(
    formGroup: UntypedFormGroup,
    field: InputAttributes,
    validators: ValidatorFn[]
  ) {
    formGroup.registerControl(
      field.input.key,
      new UntypedFormControl('', validators)
    );
  }

  onCardsSelected(
    event: Event,
    value: any,
    disabled: boolean,
    key: string
  ): void {
    event.preventDefault();

    this.isAlreadySelected =
      this.fieldChecked === value &&
      this.fieldChecked === this.fieldControl.value;

    if (disabled || this.isAlreadySelected) return;

    if (this.fieldset.upgradable && !this.isAlreadySelected) {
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

    this.fieldControl?.setValue(value);
    this.fieldControl.markAsDirty();
    this.fieldControl.markAsTouched();
    this.cardSelectionCallBack(value);
    // this.parentForm.form.updateValueAndValidity;
  }

  private checkToWizardUpdate(newfieldChecked: any) {
    if (!this.isAlreadySelected) {
      const key = this.fieldset.elements[0].input.key;
      this.widgetController.emitUpdate(key, newfieldChecked, this.context);
    }
    this.fieldChecked = newfieldChecked;
  }

  private cardSelectionCallBack(newfieldChecked: any) {
    if (this.fieldset?.api) {
      this.fieldset.api.selected = newfieldChecked;
    } else if (this.fieldset?.dataFromParent === true || !this.fieldset.model) {
      this.fieldset.selected = newfieldChecked;
    } else {
      this.fieldset.model.selected = newfieldChecked;
    }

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

  private updateCardsByOtherItems(key: string) {
    if (this.updateOnItemsChange?.includes(key)) this.initCards(false);
  }
}
