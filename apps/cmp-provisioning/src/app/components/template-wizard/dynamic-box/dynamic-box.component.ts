import {
  AfterViewInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
  inject
} from '@angular/core';
import { TranslocoService } from '@ngneat/transloco';
import { Subscription } from 'rxjs';
import { ManageController } from '../../../controllers/manage-controller/manage.controller';
import { TemplateController } from '../../../controllers/template-controller/template.controller';
import { WidgetController } from '../../../controllers/widget-controller/widget.controller';
import { WidgetConfigAction } from '../../../core/enums/widget-config-action.enum';
import { WidgetUpdatePayload } from '../../../core/models/widgets.model';
import { DynamicService } from '../../../core/services/dynamic-service/dynamic.service';

@Component({
  selector: 'aru-dynamic-box',
  templateUrl: './dynamic-box.component.html',
  styleUrls: ['./dynamic-box.component.scss'],
  standalone: false
})
export class DynamicBoxComponent implements OnInit, AfterViewInit, OnDestroy {
  private manageController = inject(ManageController);
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private dynamicService = inject(DynamicService);
  private translocoService = inject(TranslocoService);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() context: string;
  loader = false;
  updateSubscription!: Subscription;

  ngOnInit(): void {
    this.initBox(this.fieldset.onInit, this.fieldset.observe);
    this.updateBoxDataHandler();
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

  private initBox(
    onInit = false,
    observedKey?: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ): void {
    /* data from Manage Data Source */
    if (this.fieldset.datasource) {
      this.getBoxDataFromDatasource(observedKey, observedValue, callbackData);

      /* data from API */
    } else if (this.fieldset.api) {
      if (observedKey && observedValue && !onInit) {
        this.getBoxDataFromService(observedKey, observedValue, callbackData);
      } else {
        this.getBoxDataFromService();
      }
    } else {
      if (observedValue !== null && callbackData) {
        this.verifyObservedCallback(observedKey, observedValue, callbackData);
      }
    }
  }

  private getBoxDataFromDatasource(
    observedKey: any,
    observedValue: string | number | boolean | undefined,
    callbackData: any
  ) {
    this.loader = true;
    if (observedKey) {
      this.getBoxDataByObserver(
        this.fieldset.datasource,
        observedKey,
        observedValue,
        callbackData
      );
    } else {
      const sourcePath = this.fieldset.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setBoxData(datasource, this.fieldset.model);
    }
  }

  private async getBoxDataByObserver(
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
      this.setBoxData(datasource, this.fieldset.model);
      this.verifyObservedCallback(observedKey, observedValue, callbackData);
    }
  }

  private async getBoxDataFromService(
    observedKey?: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ) {
    const {service, verb, url, model} = this.fieldset.api;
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
        next: (data: any) => {
          if (!data) {
            this.callBackServiceError();
          } else {
            this.setBoxData(data, model);
            this.verifyObservedCallback(
              observedKey,
              observedValue,
              callbackData
            );
            this.manageController.completedRequest();
          }
        },
        error: (e) => {
          this.callBackServiceError();
        }
      });
  }

  private updateBoxDataHandler() {
    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateBox.bind(this),
          payload
        );
      }
    );
  }

  private updateBox(payload: WidgetUpdatePayload) {
    if (Array.isArray(this.fieldset?.observe)) {
      let observe = null;
      observe = this.fieldset?.observe.find(
        (o: any) => o.observeKey === payload.key
      );

      if (observe) {
        this.verifyObservedCallback(
          observe.observeKey,
          payload.value as any,
          observe.observeCallback
        );
      }
    } else if (payload.key === this.fieldset?.observe) {
      this.verifyObservedCallback(
        this.fieldset.observe,
        payload.value as any,
        this.fieldset.observeCallback
      );
    }
  }

  private callBackServiceError() {
    this.loader = true;
    this.manageController.completedRequest();
  }

  private setBoxData(data: any, model: any) {
    if (data) {
      const isArray = Array.isArray(data);
      if (isArray) {
        let bodyList: any = [];
        data.forEach((obj: any) => {
          bodyList.push(
            this.templateController.interpolateOnTemplate(model, obj)
          );
        });
        this.fieldset.data = bodyList;
      } else {
        const bodyList = this.templateController.interpolateOnTemplate(
          model,
          data
        );
        this.fieldset.data = [bodyList];
        if (bodyList?.title) this.fieldset.title = bodyList.title;
      }
      this.loader = false;
    }
  }

  private async verifyObservedCallback(
    observedKey: any,
    observedValue?: any,
    callbackData?: any,
    init = false
  ) {
    if (init || observedValue === null)
      observedValue = await this.widgetController.getObservedValue(
        observedValue,
        observedKey,
        this.index
      );

    if (callbackData && callbackData.if && observedValue !== null) {
      let callBackActions = null;
      if (callbackData.if === observedValue) {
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
        this.fieldset.visible = false;
        break;
      case WidgetConfigAction.Show:
        this.fieldset.visible = true;
        break;
      default:
        break;
    }
  }
}
