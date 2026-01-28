import {
  AfterViewInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
  inject
} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {LanguagesService, Utils} from 'shared-lib';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {WidgetConfigAction} from '../../../core/enums/widget-config-action.enum';
import {WidgetUpdatePayload} from '../../../core/models/widgets.model';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';

@Component({
  selector: 'aru-dynamic-price',
  templateUrl: './dynamic-price.component.html',
  styleUrls: ['./dynamic-price.component.scss'],
  standalone: false
})
export class DynamicPriceComponent implements OnInit, AfterViewInit, OnDestroy {
  private manageController = inject(ManageController);
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private dynamicService = inject(DynamicService);
  private _languagesService = inject(LanguagesService);
  private _translocoService = inject(TranslocoService);

  @Input() index: number;
  @Input() fieldset: any;
  @Input() context: string;
  updateSubscription!: Subscription;

  ngOnInit(): void {
    this.initPrices(this.fieldset.onInit, this.fieldset.observe);
    this.updatePricesDataHandler();
  }

  ngAfterViewInit() {}

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
  }

  private initPrices(
    onInit = false,
    observedKey?: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ): void {
    /* data from Manage Data Source */
    if (this.fieldset.datasource) {
      this.getPriceDataFromDatasource(observedKey, observedValue, callbackData);

      /* data from API */
    } else if (this.fieldset.api) {
      if (observedKey && observedValue && !onInit) {
        this.getPriceDataFromService(observedKey, observedValue, callbackData);
      } else {
        this.getPriceDataFromService();
      }
    } else {
      this.formatPrices();

      if (observedValue !== null && callbackData) {
        this.verifyObservedCallback(observedKey, observedValue, callbackData);
      }
    }
  }

  private getPriceDataFromDatasource(
    observedKey: any,
    observedValue: string | number | boolean | undefined,
    callbackData: any
  ) {
    if (observedKey) {
      this.getPriceDataByObserver(
        this.fieldset.datasource,
        observedKey,
        observedValue,
        callbackData
      );
    } else {
      const sourcePath = this.fieldset.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setPriceData(datasource, this.fieldset.model);
    }
  }

  private async getPriceDataByObserver(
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
      this.setPriceData(datasource, this.fieldset.model, observedValue);
      this.verifyObservedCallback(observedKey, observedValue, callbackData);
    }
  }

  private async getPriceDataFromService(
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
    this.manageController.addRequest();
    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, false)
      .subscribe({
        next: (data: any) => {
          if (!data) {
            this.callBackServiceError();
          } else {
            this.setPriceData(data, model, observedValue);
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

  private updatePricesDataHandler() {
    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updatePrice.bind(this),
          payload
        );
      }
    );
  }

  private updatePrice(payload: WidgetUpdatePayload) {
    if (Array.isArray(this.fieldset?.observe)) {
      let observe = null;
      observe = this.fieldset?.observe.find(
        (o: any) => o.observeKey === payload.key
      );

      if (observe) {
        this.initPrices(
          false,
          observe.observeKey,
          payload.value,
          observe.observeCallback
        );
      }
    } else if (payload.key === this.fieldset?.observe) {
      this.initPrices(
        false,
        this.fieldset.observe,
        payload.value,
        this.fieldset.observeCallback
      );
    }
  }

  private callBackServiceError() {
    this.manageController.completedRequest();
  }

  private setPriceData(data: any, model: any, observedValue?: any) {
    if (data) {
      this.fieldset.priceList = this.templateController.interpolateOnTemplate(
        model,
        data
      );
      // Object.entries(extraConfig).forEach(([key, value]) => {
      //   this.fieldset[key] = value as any;
      // });
      this.formatPrices(observedValue);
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

  private formatPrices(observedValue?: any) {
    this.fieldset.priceList.forEach((price: Object) => {
      Object.values(price).forEach((content: any) => {
        let contentParams = content.params;
        if (contentParams)
          contentParams.formattedValue = this.currencyFormat(
            contentParams.multipleValue && observedValue
              ? contentParams.value * observedValue
              : contentParams.value,
            contentParams.currency
          );
      });
    });
    if (!observedValue) this.fieldset.priceList = [];
  }

  private currencyFormat(value: number, currency = 'EUR') {
    if (this._languagesService.currentLang)
      return Utils.CurrencyFormatUtils.format(
        value,
        this._languagesService.currentLang,
        this._translocoService,
        currency
      );

    return value.toString();
  }
}
