import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject
} from '@angular/core';
import {UntypedFormArray} from '@angular/forms';
import {Router} from '@angular/router';
import * as df from 'd-forest';
import {Subscription} from 'rxjs';
import {TabMenu} from 'shared-lib';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {WidgetUpdatePayload} from '../../../core/models/widgets.model';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';

@Component({
  selector: 'aru-dynamic-tabs',
  templateUrl: './dynamic-tabs.component.html',
  styleUrls: ['./dynamic-tabs.component.scss'],
  standalone: false
})
export class DynamicTabsComponent implements OnInit, AfterViewInit, OnDestroy {
  private manageController = inject(ManageController);
  private widgetController = inject(WidgetController);
  private dynamicService = inject(DynamicService);
  router = inject(Router);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() formArray: UntypedFormArray | null = null;
  @Input() context: string;
  @Output() outputEvent = new EventEmitter();
  loader = false;
  activeTab: string;
  updateSubscription!: Subscription;
  activeTabSubscription!: Subscription;
  dynamicServiceSubscription!: Subscription;
  tabs: TabMenu[] = [];

  rawTabs: TabMenu[] = [];

  ngOnInit(): void {
    this.manageTabsData(this.fieldset.onInit);

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateTabs.bind(this),
          payload
        );
      }
    );

    this.activeTabSubscription =
      this.widgetController.HandleUpdateInfo?.subscribe((info: any) => {
        if (info?.activeTab) {
          this.activeTab = info.activeTab;
          const tabs = this.tabs.map((t) => {
            if (t.body === this.activeTab) {
              return {...t, isActive: true, disabled: t.disabled};
            } else {
              return {...t, isActive: false, disabled: t.disabled};
            }
          });
          this.rawTabs = tabs;
        }
      });

    this.fieldset?.tabData?.forEach((el: any) => {
      this.widgetController.checkDisabled(el);
    });
  }

  ngAfterViewInit() {
    this.tabs = this.rawTabs;
  }
  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
    this.activeTabSubscription?.unsubscribe();
  }

  private manageTabsData(
    onInit?: boolean,
    observedValue?: string | number | boolean | undefined
  ) {
    if (this.fieldset.api) {
      if (this.fieldset.observe && observedValue && !onInit) {
        this.getTabsValueFromService(observedValue);
      } else {
        this.getTabsValueFromService();
      }
    } else if (this.fieldset.datasource) {
      const sourcePath = this.fieldset.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setTabsData(datasource, this.fieldset.model, this.fieldset.groupBy);
    } else {
      this.mappingTabData(this.fieldset.tabData);
    }
  }
  private updateTabs(payload: WidgetUpdatePayload) {
    if (Array.isArray(this.fieldset.observe)) {
      let observe = null;
      observe = this.fieldset.observe.find((o: any) => o.observeKey === payload.key);

      if (observe) {
        this.manageTabsData(false, payload.value);
      }
    } else if (payload.key === this.fieldset.observe) {
      this.manageTabsData(false, payload.value);
    }
  }
  private async getTabsValueFromService(
    observedValue?: string | number | boolean | undefined
  ) {
    delete this.fieldset.tabData;
    const {service, verb, url, model, groupBy} = this.fieldset.api;

    const urlUpdated = await this.widgetController.setUrlGetDataRequest(
      url,
      this.fieldset.observe,
      observedValue
    );
    this.loader = true;
    this.manageController.addRequest();

    if (this.dynamicServiceSubscription) {
      this.dynamicServiceSubscription.unsubscribe();
      this.callBackServiceError(service);
    }
    this.dynamicServiceSubscription = this.dynamicService
      .dynamicAction(service, verb, urlUpdated, false)
      .subscribe({
        next: (data) => {
          if (!data || data.length === 0) {
            // set formarray error where service not return data
            this.callBackServiceError(service);
          } else {
            this.setTabsData(data, model, groupBy);
          }
        },
        error: (e) => {
          // set formarray error where service not return data
          this.callBackServiceError(service);
        }
      });
  }

  private callBackServiceError(service: any) {
    this.formArray?.setErrors({service: service});
    this.loader = true;
    this.manageController.completedRequest();
  }

  private setTabsData(data: any, model: any, groupBy: string) {
    const tabs: any[] = [];
    const groupByCategory = this.groupData(data, groupBy);
    this.fieldset.tabData = this.setTabKeyAndTabTitle(
      groupByCategory,
      model,
      groupBy,
      tabs
    );

    this.fieldset?.tabData?.forEach((el: any) => {
      this.widgetController.checkDisabled(el);
    });
    this.mappingTabData(this.fieldset?.tabData);

    this.manageController.completedRequest();
    this.loader = false;
  }

  private setTabKeyAndTabTitle(
    groupByCategory: any,
    model: any,
    groupBy: string,
    tabs: any[]
  ) {
    Object.entries(groupByCategory).forEach(([key, value], index) => {
      const modelValued = JSON.parse(JSON.stringify(model));
      const path = groupBy.split('.');
      const tabKeyValue = df.findByPath(groupByCategory[key][0], path) as any;   
      modelValued.tabKey = tabKeyValue;
      modelValued.tabTitle = tabKeyValue;
      modelValued.symbol = this.setTabSymbol(value);  
        
      modelValued.widget.forEach((w: any) => {
        w.data = value;
        w.category = modelValued.tabKey;        
      });
      tabs.push(modelValued);
    });
    return tabs;
  }


  /*
    Controlla che sul template ci sia una proprieta' symbol per impostare l'icona del tab
    Se non è impostata sul primo livello del widget la cerca all'interno dei nodi figli
  */
  private setTabSymbol(value: any): string | null {
    
    let tabSymbol = null;
    if (value && Array.isArray(value)) {

      value.forEach((node: any) => {
      
        if (node.symbol == undefined){
          const nodeNames:any = Object.keys(node); 
          nodeNames.forEach((item:string) => {
            if (typeof node[item] === 'object' && node[item] !== null){
              const subNodeNames: any = Object.keys(node[item]); 
              subNodeNames.forEach((subItem:string) => {
                if (node[item][subItem].symbol !== undefined) {
                  tabSymbol = node[item][subItem].symbol;
                }
              });
            }
            else if (node[item].symbol !== undefined) {
              tabSymbol = node[item].symbol;
            }
          });
        }
        else{
          tabSymbol = node.symbol;
        }
      });
    }

    return tabSymbol;
  }

  private groupData(data: any, groupBy: string) {
    const key = groupBy.split('.');

    return data.reduce((acc: any, cur: any) => {
      let nestedValue = cur;
      for (const k of key) {
        nestedValue = nestedValue[k];
      }
      const groupKey = nestedValue;
      if (!acc[groupKey]) {
        acc[groupKey] = [];
      }

      acc[groupKey].push(cur);
      return acc;
    }, {});
  }

  handleWidgetEvent(event: any) {
    if (event.category) this.activeTab = event.category;
    this.outputEvent.emit(event);
  }

  private mappingTabData(data: any) {
    if (data && data.length > 0) {
      let tabs: TabMenu[] = [];
      data.forEach((t: any, i: number) => {
        if (t.show === false || t.hidden === true) return;
        tabs = [
          ...tabs,
          {
            id: i,
            text: t.tabTitle,
            body: t.tabKey || t.tabTitle,
            skin: 'hybrid',
            isActive: false,
            disabled: t.disabled,
            contentStart: (t.symbol) ? {symbol: t.symbol}:""
          }
        ];
      });
      this.rawTabs = tabs;
      this.tabs = tabs;
    }
  }

  updateSelectedTab(tabName: string) {
    if (this.activeTab !== tabName) {
      this.activeTab = tabName;
      this.widgetController.emitAction$.next({setActiveTab: tabName});
    }
  }

  isActiveTab(tabKey: string, tabIndex: number): boolean {
    return this.activeTab ? tabKey === this.activeTab : tabIndex === 0;
  }
}
