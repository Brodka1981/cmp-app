import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {UntypedFormArray} from '@angular/forms';
import { Subscription } from 'rxjs';
import { ManageController } from '../../../controllers/manage-controller/manage.controller';
import { TemplateController } from '../../../controllers/template-controller/template.controller';
import { DynamicService } from '../../../core/services/dynamic-service/dynamic.service';
import { WidgetController } from '../../../controllers/widget-controller/widget.controller';

@Component({
  selector: 'aru-dynamic-chart',
  templateUrl: './dynamic-chart.component.html',
  styleUrls: ['./dynamic-chart.component.scss'],
  standalone:false
})

export class DynamicChartComponent implements OnInit, OnDestroy {
  @Input() index!: number;
  @Input() fieldset: any;
  @Input() formArray: UntypedFormArray | null = null;
  @Output() outputEvent = new EventEmitter();

  updateSubscription!: Subscription;
  dynamicData: any | null = null;
  
  constructor(
    private manageController: ManageController,
    private templateController: TemplateController,
    private dynamicService: DynamicService,
    private widgetController: WidgetController

  ) {}

  ngOnInit(): void {
    console.log(this?.fieldset, "fieldset chart");
    this.initChart();
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
  }

  private initChart(
    onInit: boolean = false,
    observedKey?: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ) {
    /* data from parent widget */
    if (this.fieldset.dataFromParent) {

      /* data from Manage Data Source */
    } else if (this.fieldset.datasource) {
      this.setChartData(this.fieldset.datasource, this.fieldset.model);
      /* data from API */
    } else if (this.fieldset.api) {
      if (this.fieldset.observe && observedValue && !onInit) {
            this.getChartValueFromService(observedValue);
          } else {
            this.getChartValueFromService();
          }
      } else {}
  }

  private async getChartValueFromService(
    observedValue?: string | number | boolean
  ) {
    const {service, verb, url, model} = this.fieldset.api;
    const urlUpdated = await this.widgetController.setUrlGetDataRequest(
      url,
      this.fieldset.observe,
      observedValue
    );
    this.manageController.addRequest();

    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, false)
      .subscribe({
        next: (data) => {
          if (data.length === 0) {
            this.callBackServiceError();
          } else {
            this.setChartData(data, model);
            this.manageController.completedRequest();
          }
        },
        error: (e) => {
          this.callBackServiceError();
        }
      });
  }

  private callBackServiceError() {
    this.manageController.completedRequest();
  }

  private setChartData(data: any, model: any) {
    if (data) {
      const isArray = Array.isArray(data);
      const extraConfig = this.templateController.interpolateOnTemplate(
        model,
        isArray ? data[0] : data
      );
      Object.entries(extraConfig).forEach(([key, value]) => {
        if (value === 'null') value = null;
        this.fieldset[key] = isArray
          ? {...this.fieldset[key], ...(value as any)}
          : (value as any);
      });
    }
  }


}
