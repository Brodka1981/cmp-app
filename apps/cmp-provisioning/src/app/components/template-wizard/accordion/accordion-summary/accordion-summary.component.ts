import {ManageController} from '@/apps/cmp-provisioning/src/app/controllers/manage-controller/manage.controller';
import {KeyValue} from '@angular/common';
import {ChangeDetectionStrategy, Component, Input, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {ManageModeEnum} from '../../../../core/enums/mange-mode-enum';
import {WidgetLayoutEnum} from '../../../../core/enums/widget-layout.enum';
import {WizardSummaryType} from '../../../../core/enums/wizard-summary-type.enum';
@Component({
  selector: 'aru-accordion-summary',
  templateUrl: './accordion-summary.component.html',
  styleUrls: ['./accordion-summary.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class AccordionSummaryComponent {
  private translocoService = inject(TranslocoService);
  private manageController = inject(ManageController);
  @Input() parsingMode: ManageModeEnum = ManageModeEnum.Create;
  @Input() widgets: any;
  @Input() accordionData: any;
  @Input() index!: number;

  haveSummaryGroupLabel = false;

  summaryValues: any[] = [];

  originalOrder(
    a: KeyValue<string, string>,
    b: KeyValue<string, string>
  ): number {
    return 0;
  }

  isFormFieldValid(index: number, field: KeyValue<string, any>): boolean {
    if (
      field.value === null ||
      typeof field.value === 'undefined' ||
      field.value.length === 0
    )
      return false;
    const form = this.manageController.GetWizardForm;
    const control = form.get(`${index}.${field.key}`);

    /* SECOND CONDITION INCLUDE DISABLED CONTROLS */
    return control?.status === 'VALID' || control?.status !== 'INVALID';
  }

  isObject(fieldValue: any) {
    return typeof fieldValue === 'object' && !Array.isArray(fieldValue)
      ? fieldValue
      : false;
  }

  /** Check if the value is a primitve array or an array of objects  */
  isPrimitiveArray(field: any, value: any, update = true) {
    if (Array.isArray(value) && value[0] === Object(value[0])) {
      if (update) this.updateSummary(field);
      return true;
    } else {
      return false;
    }
  }

  /** Return a custom summary label
   * that can contain a value like the length of inner groups
   * in multiple-widget-groups widget. */
  getSummaryArrayGroupLabel(widgets: any, value: any) {
    let summaryGroupLabel = null;
    const multiWidgetGrups = widgets.filter(
      (w: any) => w.layout == WidgetLayoutEnum.MultipleWidgetGroup
    );
    if (
      multiWidgetGrups[0] &&
      multiWidgetGrups[0].summaryLength &&
      multiWidgetGrups[0].summaryLabel
    ) {
      summaryGroupLabel = `${this.translocoService.translate(
        multiWidgetGrups[0].summaryLabel
      )} ${value.length}`;

      this.haveSummaryGroupLabel = true;
    }
    return summaryGroupLabel;
  }

  /** Return a custom summary label.
   * It is the result of a function like a SUM of values. */
  getFieldsChildCustomSummary(
    summaryValuesConfig: any[],
    formValues: any
  ): any[] {
    let summaryLabels: any[] = [];
    summaryValuesConfig.forEach((singleConfig) => {
      const field = singleConfig.field;
      if (field && singleConfig.summaryType === WizardSummaryType.Sum) {
        const total = formValues.reduce(
          (accumulator: number, object: {[x: string]: number}) => {
            return accumulator + (object[field] ?? 0);
          },
          0
        );
        summaryLabels.push({label: singleConfig.label, value: total});
      }
    });
    return summaryLabels;
  }

  updateSummary(keyValue: any) {
    let alreadyExit = false;
    this.summaryValues.map((obj) => {
      if (obj.key === keyValue.key) {
        obj.value = keyValue.value;
        alreadyExit = true;
      }
    });
    if (!alreadyExit) this.summaryValues.push(keyValue);

    let dataKyes = Object.keys(this.accordionData[this.index]).filter((key) => {
      let value = this.accordionData[this.index][key];
      return value !== null && value !== '' && value.length != 0;
    });

    let summaryFiltered = this.summaryValues.filter((keyValue) => {
      let key = keyValue.key;
      return dataKyes?.includes(key);
    });
    this.summaryValues = summaryFiltered;

    this.summaryValues.sort((a, b) => a.index - b.index);
  }
}
