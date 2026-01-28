import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';
import { UntypedFormArray } from '@angular/forms';
import * as df from 'd-forest';
import { Subscription } from 'rxjs';
import { ManageController } from '../../../controllers/manage-controller/manage.controller';
import { TemplateController } from '../../../controllers/template-controller/template.controller';
import { WidgetController } from '../../../controllers/widget-controller/widget.controller';
import { ManageModeEnum } from '../../../core/enums/mange-mode-enum';
import { WidgetConfigAction } from '../../../core/enums/widget-config-action.enum';
import { WidgetUpdatePayload } from '../../../core/models/widgets.model';

@Component({
  selector: 'aru-conditional-widget',
  templateUrl: './conditional-widget.component.html',
  styleUrls: ['./conditional-widget.component.scss'],
  standalone: false
})
export class ConditionalWidgetComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  private widgetController = inject(WidgetController);
  private manageController = inject(ManageController);
  private templateController = inject(TemplateController);

  @Input() index?: number;
  @Input() fieldset: any;
  @Input() context: string;
  @Input() formArray: UntypedFormArray | null = null;

  @ViewChild('thenBlockContent')
  set watchThen(content: ElementRef) {
    if (content) this.fieldset.showed = 'then';
  }

  @ViewChild('elseBlockContent')
  set watchElse(content: ElementRef) {
    if (content) this.fieldset.showed = 'else';
  }

  updateSubscription!: Subscription;

  ngOnInit(): void {
    if (this.fieldset.ifExistOn) {
      if (this.fieldset.ifExistOn.source && this.fieldset.ifExistOn.valuePath) {
        if (Array.isArray(this.fieldset.ifExistOn.source)) {
          for (let i = 0; i < this.fieldset.ifExistOn.source.length; i++) {
            let path = this.fieldset.ifExistOn.valuePath.split('.');
            let singleValue = df.findByPath(
              this.fieldset.ifExistOn.source[i],
              path
            ) as any;
            if (singleValue) {
              this.fieldset.if = singleValue;
              return;
            }
          }
        }
      }
    }

    this.initWidgetConditional(
      this.fieldset.onInit,
      this.fieldset.observe,
      undefined,
      this.fieldset.observeCallback
    );

    this.updateConditionaHandler();
  }

  private updateConditionaHandler() {
    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateConditionalWidget.bind(this),
          payload
        );
      }
    );
  }

  private updateConditionalWidget(payload: WidgetUpdatePayload) {
    if (Array.isArray(this.fieldset?.observe)) {
      let observe = null;
      observe = this.fieldset?.observe.find(
        (o: any) => o.observeKey === payload.key
      );
      if (observe) {
        this.initWidgetConditional(
          false,
          observe.observeKey,
          payload.value,
          observe.observeCallback
        );
      }
    } else if (payload.key === this.fieldset?.observe) {
      this.initWidgetConditional(
        false,
        this.fieldset.observe,
        payload.value,
        this.fieldset.observeCallback
      );
    }
  }

  ngAfterViewInit() {
    // if (this.widgetController.getParsingMode() !== ManageModeEnum.Create) {
    //   let observe = this.fieldset.observe;
    //   this.checkObserveConfig(observe, true);
    // }
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
  }

  private initWidgetConditional(
    onInit = false,
    observedKey?: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ): void {
    /* data from Manage Data Source */
    if (this.fieldset.datasource) {
      this.getConditionalDataFromDatasource(
        observedKey,
        observedValue,
        callbackData
      );
    } else if (
      this.fieldset.initSourceValues &&
      this.manageController.getParsingMode === ManageModeEnum.Edit
    ) {
      this.getConditionalDataFromInitSourceValues(
        observedKey,
        observedValue,
        callbackData
      );
    } else {
      if (observedValue !== null && callbackData) {
        this.verifyObservedCallback(
          observedKey,
          observedValue,
          callbackData,
          onInit
        );
      }
    }
  }

  private async getConditionalDataFromInitSourceValues(
    observedKey: any,
    observedValue: string | number | boolean | undefined,
    callbackData: any
  ) {
    const datasource = await this.widgetController.searchOnDeepDataSource(
      this.fieldset.initSourceValues,
      this.context,
      true
    );
    if (!datasource) return;
    this.setConditionalData(datasource, this.fieldset.model);
    this.verifyObservedCallback(observedKey, observedValue, callbackData);
  }
  private getConditionalDataFromDatasource(
    observedKey: any,
    observedValue: string | number | boolean | undefined,
    callbackData: any
  ) {
    if (observedKey) {
      this.getConditionalByObserver(
        this.fieldset.datasource,
        observedKey,
        observedValue,
        callbackData
      );
    } else {
      const sourcePath = this.fieldset.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setConditionalData(datasource, this.fieldset.model);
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

  private async getConditionalByObserver(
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

    if (observedValue && this.fieldset.observeValuePath) {
      const datasource = this.manageController.searchOnDataSource(
        datasourcePath,
        observedValue,
        this.fieldset.observeValuePath
      );
      this.setConditionalData(datasource, this.fieldset.model);
      this.verifyObservedCallback(observedKey, observedValue, callbackData);
    } else {
      const datasource =
        await this.widgetController.searchOnDeepDataSource(datasourcePath);
      if (this.fieldset?.datasourceUndefined && !datasource){
        this.setConditionalData(this.fieldset?.datasourceUndefined, 
          this.fieldset.model);
        this.verifyObservedCallback(observedKey, observedValue, callbackData);
      }
      if (!datasource) return;
      this.setConditionalData(datasource, this.fieldset.model);
      this.verifyObservedCallback(observedKey, observedValue, callbackData);
    }
  }

  private setConditionalData(data: any, model: any) {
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
          observeConfig.observe ?? this.fieldset.observe,
          null,
          observeConfig.observeCallback ?? this.fieldset.observeCallback,
          init
        );
      }
    }
  }

  private execObservedCallback(callBackAction: any) {
    switch (callBackAction) {
      case WidgetConfigAction.Hide:
        this.fieldset.hidden = true;
        break;
      case WidgetConfigAction.Show:
        this.fieldset.hidden = false;
        break;
      case WidgetConfigAction.Enable:
        this.fieldset.if = true;
        break;
      case WidgetConfigAction.Disable:
        this.fieldset.if = false;
        break;
      default:
        break;
    }
  }
}
