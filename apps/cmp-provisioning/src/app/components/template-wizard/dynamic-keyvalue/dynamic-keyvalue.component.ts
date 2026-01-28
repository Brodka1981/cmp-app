import {CommonModule} from '@angular/common';
import {Component, Input, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';
import {WidgetController} from '@/apps/cmp-provisioning/src/app/controllers/widget-controller/widget.controller';
import {TemplateController} from "@/apps/cmp-provisioning/src/app/controllers/template-controller/template.controller";
import * as moment from 'moment';
import { ManageController } from '../../../controllers/manage-controller/manage.controller';
import { DynamicService } from '../../../core/services/dynamic-service/dynamic.service';

@Component({
  selector: 'aru-dynamic-keyvalue',
  standalone: true,
  imports: [CommonModule, TranslocoModule, SharedLibModule],
  templateUrl: './dynamic-keyvalue.component.html',
  styleUrls: ['./dynamic-keyvalue.component.scss']
})
export class DynamicKeyValueComponent {
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private manageController = inject(ManageController);
  private dynamicService = inject(DynamicService);

  @Input() index!: number;
  @Input() fieldset: any;
  loader = false;

  ngOnInit(): void {
    if (this.fieldset.datasource) {
      this.setInputDataFromDatasource();
    } else if (this.fieldset.api) {
      this.setInputDataFromService(this.fieldset.onInit);
    }
  }

  private setInputDataFromDatasource() {
    if (!this.fieldset.datasource || !this.fieldset.model || !this.fieldset.datasource?.length) return;
    let newData: any[] = []
    this.fieldset.datasource.forEach( (row: any) => {
      if (this.fieldset?.model.aliasText) {
        row.name = row[this.fieldset?.model.aliasText]
      }
      if (this.fieldset?.model.aliasQuantity) {
        row.quantity = row[this.fieldset?.model.aliasQuantity]
      }
      let newRow = {...this.fieldset?.model} || {}
      newRow = this.templateController.interpolateOnTemplate(
        newRow,
        row
      );
      newRow.params = this.manipulateData(newRow?.params);
      newData.push(newRow)
    })
    this.fieldset.labels = newData;
  }

  private manipulateData (data: any) {
    if (!data.formatData) return data;

    let result = {...data};
    for (const [key, value] of Object.entries(result.formatData)) {
      switch (value) {
        case 'defaultDate':
          result[key] = moment(new Date(result[key])).format('DD/MM/YYYY');
          break;
          // other format cases
        default:
          break;
      }
    }
    return result;
  }

  private async setInputDataFromService(
    observedValue?: string | number | boolean
  ) {
    if (!this.fieldset?.api || !this.fieldset?.api?.model) return;
    const {service, verb, url, model} = this.fieldset.api;
    const urlUpdated = await this.widgetController.setUrlGetDataRequest(
      url,
      this.fieldset.observe,
      observedValue
    );
    this.manageController.addRequest();

    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, this.fieldset.loader)
      .subscribe({
        next: (data) => {
          if (data.length === 0) {
            this.callBackServiceError();
          } else {
            this.setWidgetData(data, model);
            this.manageController.completedRequest();
          }
        },
        error: (e) => {
          this.callBackServiceError();
        }
      });
  }

  private setWidgetData(data: any, model: any) {
    //TODO
  }

  private callBackServiceError() {
    this.loader = true;
    this.manageController.completedRequest();
  }

  addClass({weight, dimension, color}: any) {
    let style: string[] = [];
    if (weight) style.push(`fw-${weight}`);
    if (color) style.push(`text-${color}`);
    style.push(dimension ? `aru-fs-${dimension}` : 'aru-fs-md');

    return style;
  }

  async handleSubmitButton(event: any, fieldset: any) {
    const btn = fieldset?.card?.buttons?.find((x: any) => x.id === event.id);
    if (btn) {
      this.widgetController.emitAction$.next(btn.action);
    }
  }
}
