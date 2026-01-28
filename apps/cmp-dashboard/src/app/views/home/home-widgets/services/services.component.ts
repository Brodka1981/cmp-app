import {DataCenterEnum} from '@/apps/cmp-dashboard/src/app/core/enums/dataCenter.enum';
import {WidgetActionService} from '@/apps/cmp-dashboard/src/app/core/services/widgets/widget-action.service';
import {
  Tabs,
  TypeTabData,
  TypeTabs
} from '@/apps/cmp-dashboard/src/app/views/home/home-widgets/services/models/config,model';
import {NgClass} from '@angular/common';
import {Component, OnDestroy, OnInit, ViewChild, inject} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import * as _ from 'lodash';
import {Subscription} from 'rxjs';
import {
  CmpLegacyService,
  CustomModalComponent,
  SharedLibModule,
  ToastLevelEnum,
  ToastService,
  Utils
} from 'shared-lib';

@Component({
  selector: 'aru-dashboard-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
  imports: [TranslocoModule, SharedLibModule, NgClass]
})
export class ServicesComponent implements OnInit, OnDestroy {
  private widgetActionService = inject(WidgetActionService);
  private translocoService = inject(TranslocoService);
  private cmpLegacyService = inject(CmpLegacyService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  card: any;
  activeTab: string;
  tabs: TypeTabs[] = [];
  tabData: TypeTabData[] = [];
  loader = true;
  error = false;
  updateServiceDashboard: Subscription;

  @ViewChild('serviceModal')
  private serviceModal!: CustomModalComponent;
  modalRadioList: any[] = [];

  constructor() {
    this.updateServiceDashboard =
      this.widgetActionService.updateServiceDashboard.subscribe((res) => {
        this.loader = true;
        this.error = false;
        this.getAllServices();
      });
  }

  ngOnInit() {
    this.getAllServices();
    this.initCard();
  }

  ngOnDestroy() {
    if (this.updateServiceDashboard) this.updateServiceDashboard.unsubscribe();
  }

  getAllServices() {
    this.widgetActionService.getAllServices().subscribe(
      (res: any) => {
        this.activeTab = 'ALL';
        this.mappingService(res?.services);
      },
      (err: any) => {
        this.loader = false;
        this.error = true;
      }
    );
  }

  mappingService(res: any[]) {
    let tabs: TypeTabs[] = Tabs;
    let tabData: TypeTabData[] = [];
    tabs.forEach((tab: TypeTabs) => {
      if (tab.id === 'ALL')
        tab.text = this.translocoService.translate(
          'DASHBOARD_FILE.SERVICES.CARD.TABS.ALL'
        );
      tabData.push({
        tabKey: tab.id,
        tabTitle: tab.id,
        data: [],
        emptyTemplate: {
          titles: [
            {
              label:
                tab.id === 'ALL'
                  ? 'DASHBOARD_FILE.SERVICES.CARD.TABS.EMPTY.TITLES.ALL'
                  : 'DASHBOARD_FILE.SERVICES.CARD.TABS.EMPTY.TITLES.ROW_1',
              classCustom: 'fw-bold'
            }
          ],
          buttons: [
            {
              label: 'DASHBOARD_FILE.SERVICES.CARD.TABS.EMPTY.BUTTONS.START_NOW'
            }
          ]
        }
      });
    });
    const resGroup: any = _.groupBy(res, 'name');
    let resMap: any = [];
    Object.keys(resGroup).forEach((key) => {
      resMap.push({
        name: key,
        counter: resGroup[key].reduce(
          (sum: number, {counter}: any) => sum + counter,
          0
        ),
        dataCenter: resGroup[key]
      });
    });

    resMap.forEach((service: any) => {
      service?.dataCenter.forEach((item: any) => {
        tabData.forEach((td: TypeTabData) => {
          if (td.tabKey === item.dataCenter) {
            const dc = service?.dataCenter?.find(
              (d: any) => d.dataCenter === item.dataCenter
            );
            td.data.push({
              title: dc?.name,
              icon: dc?.icon,
              resources: dc ? dc?.counter : '--',
              dataCenter: dc ? [dc] : []
            });
          }
          if (td.tabKey === 'ALL') {
            const check = td.data.find((t: any) => t.title === service.name);
            if (!check)
              td.data.push({
                title: service.name,
                icon: service.dataCenter[0]?.icon,
                resources: service.counter,
                dataCenter: service.dataCenter
              });
          }
        });
      });
    });

    tabData = tabData.map((td: TypeTabData) => {
      td.data = _.sortBy(td.data, 'dataCenter[0].order');
      return td;
    });

    this.tabs = tabs;
    this.tabData = tabData;
    this.loader = false;
    this.error = false;
  }

  private initCard() {
    this.card = {
      id: 'services',
      title: 'DASHBOARD_FILE.SERVICES.CARD.TITLE',
      description: 'DASHBOARD_FILE.SERVICES.CARD.DESCRIPTION',
      icon: '',
      iconLocal: '',
      buttons: []
    };
  }

  handleSubmitButton(btn: any) {
    switch (btn.id) {
      case '':
        break;
      default:
        return;
    }
  }

  updateSelectedTab(tabName: string) {
    if (this.activeTab !== tabName) {
      this.activeTab = tabName;
    }
  }

  handleBtnEmpty(btn: any) {
    let htmlNodes: any;
    htmlNodes = document.querySelector(
      `[anchor="${'dashboard-config-services'}"`
    );
    Utils.ScrollHelper.scrollToNode(htmlNodes.parentNode);
  }

  handleBtnManageCard(card: any) {
    card.dataCenter = _.sortBy(card.dataCenter, 'dataCenter');
    this.modalRadioList = card.dataCenter
      .map((item: any, index: number) => {
        item.checked = index === 0;
        if (item.dataCenter) return item;
      })
      .filter(Boolean);
    if (this.modalRadioList.length > 1) {
      this.serviceModal.open(this.modalRadioList);
    } else {
      if (_.isEmpty(this.modalRadioList)) this.modalRadioList = card.dataCenter;
      this.openService();
    }
  }

  openService() {
    const radioSel = this.modalRadioList.find((item: any) => item.checked);
    //Manage service Legacy
    if (radioSel?.path) {
      let url = _.replace(
        radioSel.path,
        '{dataCenter}',
        `dc${this.getDataCenterEnum(radioSel?.dataCenter || 'IT1')}`
      );
      url = _.replace(
        url,
        '{numberDataCenter}',
        this.getDataCenterEnum(radioSel?.dataCenter || 'IT1')
      );
      this.cmpLegacyService.goToLegacy(url);
    } else {
      //Manage service NewCmp
      const typObj = this.widgetActionService.typologies.find(
        (obj: any) => obj.id === radioSel.name
      );
      if (typObj && typObj?.categoryId) {
        let path = '';
        let toastTitle = '';
        //Manage service NewCmp with Parent
        if (!_.isEmpty(typObj?.availableParents)) {
          if (typObj?.availableParents[0] === 'blockStorage')
            this.getManageBlockStorage(typObj);
          else {
            let typologyRootParent = this.checkAvailableParents(
              typObj?.availableParents[0]
            );
            if (typologyRootParent) {
              toastTitle = this.translocoService.translate(
                'DASHBOARD_FILE.SERVICES.CARD.TOAST.TITLE',
                {
                  name: this.translocoService.translate(
                    'DASHBOARD_FILE.SERVICES.CARD.TABS.ELEMENTS.TITLE.' +
                      radioSel.name.toUpperCase()
                  )
                }
              );
              path = `provisioning/deployments/category/${typObj.categoryId}/typology/${typologyRootParent}`;
            }
          }
        } else {
          path = `provisioning/deployments/category/${typObj.categoryId}/typology/${radioSel.name}`;
        }
        if (path) {
          this.router.navigate([path], {
            queryParams: {
              typologies: typObj?.category
            }
          });
        }
        if (toastTitle)
          this.toastService.showToast(toastTitle, ToastLevelEnum.Info);
      }
    }
  }

  checkAvailableParents(typologyId: string) {
    let check = false;
    while (!check) {
      const typology = this.getTypologyParent(typologyId);
      if (typology?.id) {
        if (_.isEmpty(typology?.availableParents)) {
          check = true;
          return typology.id;
        } else {
          typologyId = typology?.availableParents[0];
          check = false;
        }
      } else {
        check = true;
        return false;
      }
    }
  }

  getTypologyParent(typologyId: string) {
    return this.widgetActionService.typologies.find(
      (obj: any) => obj.id === typologyId
    );
  }

  handleModalRadioSelected(event: any, radio: any) {
    this.modalRadioList = this.modalRadioList.map((item: any) => {
      item.checked = item.dataCenter === radio.dataCenter;
      return item;
    });
  }

  getImageModalRadio(radio: any) {
    return (
      this.tabs.find((item: any) => item.id === radio.dataCenter)?.contentStart
        ?.symbol || ''
    );
  }

  getManageBlockStorage(typObj: any) {
    this.widgetActionService.getStorages().subscribe(
      (res: any) => {
        if (res && res[0]) {
          const path = `provisioning/deployments/category/${
            typObj.categoryId
          }/typology/${typObj?.availableParents[0]}/deployment/${
            res[0].id || res[0].deploymentId
          }`;
          this.router.navigate([path], {
            queryParams: {
              typologies: 'Storage'
            }
          });
        } else this.router.navigate(['/not-available']);
      },
      (err: Error) => this.router.navigate(['/not-available'])
    );
  }

  getDataCenterEnum(value: DataCenterEnum) {
    // @ts-ignore
    return DataCenterEnum[value];
  }
}
