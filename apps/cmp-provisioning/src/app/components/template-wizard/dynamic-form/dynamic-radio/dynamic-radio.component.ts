import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject
} from '@angular/core';
import {
  ControlContainer,
  FormGroupDirective,
  UntypedFormControl,
  UntypedFormGroup
} from '@angular/forms';
import * as df from 'd-forest';
import {Subscription} from 'rxjs';
import {ManageController} from '../../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../../controllers/template-controller/template.controller';
import {WidgetUpdatePayload} from '../../../../core/models/widgets.model';
import {DynamicService} from '../../../../core/services/dynamic-service/dynamic.service';
import {WidgetController} from './../../../../controllers/widget-controller/widget.controller';

@Component({
  selector: 'aru-dynamic-radio',
  templateUrl: './dynamic-radio.component.html',
  styleUrls: ['./dynamic-radio.component.scss'],
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  standalone: false
})
export class DynamicRadioComponent implements OnInit, OnDestroy {
  private dynamicService = inject(DynamicService);
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private manageController = inject(ManageController);

  @Input() attributes: any;
  @Input() index!: number;
  @Input() formGroupRef!: UntypedFormGroup;
  @Input() context: string;
  @Output() outputEvent = new EventEmitter();

  fieldControl: UntypedFormControl | null = null;

  loader = false;
  fieldChecked = '';
  updateSubscription!: Subscription;

  ngOnInit(): void {
    this.initRadios(this.attributes.onInit);

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.attributes?.observeScope,
          this.context,
          this.updateRadio.bind(this),
          payload
        );
      }
    );

    // this.fieldControl?.valueChanges.subscribe((value) =>
    //   // this.radioSelectionCallBack(value)
    // );
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
    this.formGroupRef.removeControl(this.attributes.key);
  }

  private initRadios(
    onInit?: boolean,
    observedValue?: string | number | boolean
  ): void {
    /* data from Manage Data Source */
    if (this.attributes.datasource) {
      this.getGroupRadioValueFromDatasource(observedValue);

      /* data from API */
    } else if (this.attributes.api) {
      if (this.attributes.observe && observedValue && !onInit) {
        this.getGroupRadioValueFromService(observedValue);
      } else {
        this.getGroupRadioValueFromService();
      }

      /* static data from template */
    } else {
      this.manageGroupRadio();
    }
  }

  private updateRadio(payload: WidgetUpdatePayload) {
    if (payload.key === this.attributes.observe)
      this.initRadios(false, payload.value);
  }

  private getGroupRadioValueFromDatasource(
    observedValue: string | number | boolean | undefined
  ) {
    this.loader = true;
    if (this.attributes.observe) {
      this.fieldControl?.setValue(null);
      this.setGroupRadioFiltered(this.attributes.datasource, observedValue);
    } else {
      const sourcePath = this.attributes.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setGroupRadioData(datasource, this.attributes.model);
    }
  }

  private async setGroupRadioFiltered(
    datasourcePath: string,
    observedValue?: string | number | boolean
  ) {
    if (!observedValue)
      observedValue = await this.getObservedValue(observedValue);

    if (observedValue && this.attributes.observeValuePath) {
      const datasource = this.manageController.searchOnDataSource(
        datasourcePath,
        observedValue,
        this.attributes.observeValuePath
      );
      this.setGroupRadioData(datasource, this.attributes.model);
    } else {
      const datasource =
        await this.widgetController.searchOnDeepDataSource(datasourcePath);
      if (!datasource) return;
      this.setGroupRadioData(datasource, this.attributes.model);
    }
  }

  private async getObservedValue(
    observedValue: string | number | boolean | undefined
  ) {
    const widgetValues = await this.manageController.getProvisioningValues();
    const observed = df.findNodes(widgetValues, (node) =>
      Object.prototype.hasOwnProperty.call(node, this.attributes.observe)
    ) as any;
    if (observed.length > 0) {
      observedValue = observed[0][this.attributes.observe];
    }
    return observedValue;
  }

  private async getGroupRadioValueFromService(
    observedValue?: string | number | boolean
  ) {
    const {service, verb, url, model} = this.attributes.api;
    const urlUpdated = await this.widgetController.setUrlGetDataRequest(
      url,
      this.attributes.observe,
      observedValue
    );

    this.loader = true;
    this.manageController.addRequest();
    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, false)
      .subscribe({
        next: (data) => {
          if (!data) {
            this.callBackServiceError();
          } else {
            this.setGroupRadioData(data, model);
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

  private setGroupRadioData(data: any, model: any) {
    if (data) {
      const radios: any[] = [];

      data.forEach((element: any) => {
        radios.push(
          this.templateController.interpolateOnTemplate(model, element)
        );
      });

      if (this.attributes.extraValues) radios.push(this.attributes.extraValues);

      if (radios.length === 1) {
        radios.map((el: any) => {
          el.checked = true;
          if (!this.attributes.showAlways) {
            this.attributes.hidden = true;
          }
        });
      } else {
        delete this.attributes?.hidden;
      }
      this.attributes.radioList = radios;
      this.manageGroupRadio();
      this.loader = false;
    }
  }

  private manageGroupRadio() {
    // if (this.attributes.randomsort) {
    //   this.attributes.radioList = this.templateController.shuffleList(
    //     this.attributes.radioList
    //   );
    // }

    this.fieldControl?.patchValue(null, {emitEvent: false, onlySelf: true});

    let initRefValue = this.widgetController.getRefValue(this.attributes.key);

    this.fieldControl = this.formGroupRef?.get(
      this.attributes.key
    ) as UntypedFormControl;
    let selected =
      initRefValue ??
      this.attributes?.value ??
      this.attributes?.currentValue ??
      this.attributes?.api?.selected ??
      this.attributes?.model?.selected ??
      this.attributes?.selected ??
      (this.attributes.radioList.length === 1
        ? this.attributes.radioList[0].value
        : null);

    if (!selected)
      selected =
        this.attributes.radioList.find((r: any) => r?.checked)?.value || null;

    if (selected) {
      const selectedRadio = this.attributes.radioList.find(
        (r: any) => r.value == selected
      );
      if (selectedRadio) this.fieldControl?.setValue(selected);
      this.radioSelectionCallBack(selected, selectedRadio);
    }

    this.widgetController.checkDisabled(
      this.attributes,
      this.attributes.radioList
    );
  }

  onRadioSelected(event: Event, radio: any) {
    event.preventDefault();
    if (!this.attributes.disabled || !radio.disabled) {
      this.attributes.radioList.forEach((radioElement: any) => {
        radioElement.checked = radioElement.value === radio.value;
      });
      this.fieldControl?.setValue(radio.value);
      this.fieldControl?.markAsDirty();
      this.radioSelectionCallBack(radio.value, radio);
      this.outputEvent.emit(this.fieldChecked);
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

  private radioSelectionCallBack(newValue: any, radio?: any) {
    if (radio?.actionValue) {
      this.widgetController.emitAction$.next(radio?.actionValue);
    }

    if (this.manageController.initialized) {
      this.attributes.value = newValue;
      if (this.attributes.onCart) this.widgetController.requireCartUpdate();
      this.checkToWizardUpdate(newValue);
    }
  }

  setId(key: string, radioIndex: number, value: string | number) {
    return `radio-${this.index}${key}${radioIndex}${value}`.replace(/\s/g, '');
  }
}
