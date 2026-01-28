import {
  ChartBackgroundColor,
  ChartBorderColor,
  chartsfilterDefault,
  CPUmetricConfigs,
  DISKmetricConfigs,
  MEMORYmetricConfigs,
  NETWORKmetricConfigs,
  timeframes
} from '@/apps/cmp-observability/src/app/models/const/const';
import {SlicePipe} from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  Input,
  OnDestroy,
  OnInit,
  ViewChild
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {ActivatedRoute} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {AngularSvgIconModule} from 'angular-svg-icon';
import * as moment from 'moment';
import {SortableComponent} from 'ngx-bootstrap/sortable';
import {map, Subject, Subscription, switchMap, tap} from 'rxjs';
import {
  AlertComponent,
  ButtonComponent,
  CalendarDates,
  ChartDataWithLabel,
  ChartDataWrapper,
  ChartFilter,
  ChipsCustomComponent,
  CmpChartConfiguration,
  CmpChartDownloadExportComponent,
  CmpInputButtonsComponent,
  CmpInputCalendarRangeComponent,
  CmpInputCalendarComponent,
  CmpInputLookupComponent,
  CmpTimePickerComponent,
  DateFrameFormatter,
  EventBusService,
  ExportDownloadType,
  Filter,
  KnowledgeBaseService,
  ListItem,
  Metric,
  MetricResponse,
  MetricSelectEventData,
  ModalService,
  ResourceType
} from 'shared-lib';
import {CardGeneratorComponent} from '../../../../components/card-generator/card-generator.component';
import {ObservabilityService} from '../../../../core/services/observability.service';
import {Datasource} from '../../../../models/observability.enum';
import {Tab} from '../enum/observability.enum';
import {downloadButton} from './model/config-buttons.model';
import {InnerElement, SectionName, VPCCard, VPCData} from './model/model';

@Component({
  selector: 'aru-observability-manage-resources',
  templateUrl: './manage-resources.component.html',
  styleUrls: ['./manage-resources.component.scss'],
  imports: [
    TranslocoModule,
    AlertComponent,
    CmpInputButtonsComponent,
    RxReactiveFormsModule,
    FormsModule,
    ButtonComponent,
    CmpInputCalendarRangeComponent,
    CmpInputCalendarComponent,
    CmpInputLookupComponent,
    CmpTimePickerComponent,
    ChipsCustomComponent,
    AngularSvgIconModule,
    SortableComponent,
    CardGeneratorComponent,
    SlicePipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ManageResourcesComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private cd = inject(ChangeDetectorRef);
  private eventBusService = inject(EventBusService);
  private modalService = inject(ModalService);
  private kbService = inject(KnowledgeBaseService);

  private observabilityService = inject(ObservabilityService);
  private activatedRoute = inject(ActivatedRoute);
  private translocoService = inject(TranslocoService);
  count = 0;
  @ViewChild(CardGeneratorComponent, {static: false})
  childRef: CardGeneratorComponent;

  @Input() observabilityTab: string;
  @Input() dataSource: SectionName = Datasource.Observability;
  @Input() fileName: string = '';
  @Input() vpcSelected!: VPCData; //aggiunta vpcSelected
  @Input() tabSelected: Tab;
  @Input() intoTab: boolean = false;
  @Input() deploymentId: string = '';

  alertDescription = '';
  buttons: any[] = [];
  datasource = Datasource;

  downloadButton: any = downloadButton;
  showSelect: boolean = true;

  subscription: Subscription[] = [];

  deploymentId$ = this.activatedRoute.paramMap.pipe(
    map((params) => params.get('deploymentId') || '')
  );

  destroyed$ = new Subject();

  metrics: Metric[] = [];

  updateDateString = '';
  selectedResourceType: ResourceType = 'C';
  #timeFrameOrPeriodFormatter: DateFrameFormatter = 'H';
  showAlert: boolean = false;
  creditManagementLink: any;
  get timeFrameOrPeriodFormatter(): DateFrameFormatter {
    return this.#timeFrameOrPeriodFormatter;
  }

  set timeFrameOrPeriodFormatter(val: string) {
    if (val === 'H' || val === 'D') {
      this.#timeFrameOrPeriodFormatter = val;
    } else {
      this.#timeFrameOrPeriodFormatter = 'WMP';
    }
  }

  firstSelectSelected: string[] = [];
  firstSelectSelectedName: string[] = [];
  secondSelectSelected: string[] = [];
  secondSelectSelectedName: string[] = [];
  showDropdown = false;

  //needed by the date picker for min & max date selection
  dateChips: boolean = false;
  showMetricOptions: boolean =
    this.dataSource == Datasource.Observability ? false : true;
  metricOptionSelected: any = {
    cpu: CPUmetricConfigs[this.dataSource][0].value,
    disk: DISKmetricConfigs[this.dataSource][0].value,
    net: NETWORKmetricConfigs[this.dataSource][0].value,
    memory: MEMORYmetricConfigs[this.dataSource][0].value
  }; // impostare model
  startDateStringChips = '';
  startDateString = '';
  startDate = '';
  endDate = '';
  startDateCalendar = '';
  endDateCalendar = '';
  endDateStringChips = '';
  endDateString = '';
  maxSelect = moment().format('DD/MM/YYYY').toLocaleString();
  minSelect = moment()
    .subtract(3, 'month')
    .format('DD/MM/YYYY')
    .toLocaleString();

  // represent the query params alternatives associated to the button group to set as a filter to get metrics from metering
  chartsfilterDefault: ChartFilter[] = structuredClone(chartsfilterDefault);
  timeframes = timeframes;
  //this one is used to apply charts filtering (cpu, memory usage...) to charts in the charts area
  chartsfilterSelected = structuredClone(this.chartsfilterDefault);
  tmpChartsfilterSelected = structuredClone(this.chartsfilterDefault);

  filteredChartsDataWrapper: ChartDataWrapper[] = [];

  queryParams: Filter[] = [
    {field: 'Interval', value: 'H'},
    {field: 'group', value: 'C'},
    {field: 'deploymentID', value: ''},
    {field: 'StartDate', value: ''},
    {field: 'EndDate', value: ''}
  ];

  firstSelectList: ListItem[] = [];
  secondSelectList: ListItem[] = [];
  firstSelectOptionList: ListItem[] = [];

  vdcList: ListItem[] = [];
  vmList: ListItem[] = [];

  allSelectedProjects: string = '';
  disableProjects: boolean = false;
  allSelectedProducts: string = '';
  disableProducts: boolean = false;
  vdcSelected: string[] = [];
  vmSelected: string[] = [];

  tmpL: boolean = false;
  tmpR: boolean = true;
  disableLeftArrow: boolean = false;
  disableRightArrow: boolean = true;
  sliderInterval: boolean = false;

  chartBorderColor = ChartBorderColor;
  chartBackgroundColor = ChartBackgroundColor;

  timezone: number;

  metrics$ = this.deploymentId$.pipe(
    switchMap((val) =>
      this.observabilityService.getMetricsByDeploymentId(
        this.dataSource,
        this.queryParams,
        this.startDate,
        this.endDate
      )
    )
  );

  firstSelectItems: VPCCard[] = [];
  allSelection: {
    firstSelection: string[];
    secondSelection: string[];
    vpcSelectedName?: string;
  } = {firstSelection: [], secondSelection: []};

  chartConfig: CmpChartConfiguration;

  showCardGenerator: boolean = true;

  ngOnInit() {
    this.subscription.push(
      this.eventBusService.legendClick.subscribe((legendItem: string) => {
        let tmp = this.firstSelectItems.find(
          (el: VPCCard) =>
            el.childs?.find((obj) => obj.vmName == legendItem.split(' ')[0])
        );
        if (tmp) {
          let tmpChild: InnerElement | any;
          if (tmp.childs) {
            tmpChild = tmp.childs.find(
              (obj) => obj.vmName == legendItem.split(' ')[0]
            );
          }
          window.open(
            `#/provisioning/deployments/category/${
              tmpChild ? tmpChild.categoryId : ''
            }/typology/kaas/deployment/${
              tmpChild ? tmpChild.id : ''
            }?typologies=Container&nameTypology=PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.K8S`
          );
        }
      })
    );
    this.vpcSelected = this.vpcSelected
      ? this.vpcSelected
      : {
          privateCloudOrganizationID: this.route.snapshot.params['id']?.replace(
            ' ',
            ''
          ),
          name:
            this.dataSource == Datasource.Vpc
              ? this.route.snapshot.params['name']?.replace(' ', '')
              : this.route.snapshot.params['position']?.replace(' ', ''),
          region: ''
        };
    this.allSelection.vpcSelectedName = this.vpcSelected.name;
    this.timezone = -(new Date().getTimezoneOffset() / 60);
    this.startDate =
      moment().minutes() % 5 == 0 || moment().minutes() % 5 == 5
        ? moment(moment()).subtract(1, 'hour').utcOffset(this.timezone).format()
        : moment(moment())
            .subtract(1, 'hour')
            .subtract(moment().minutes() % 5, 'minute')
            .utcOffset(this.timezone)
            .format();
    this.endDate =
      moment().minutes() % 5 == 0 || moment().minutes() % 5 == 5
        ? moment(moment()).utcOffset(this.timezone).format()
        : moment(moment())
            .subtract(moment().minutes() % 5, 'minute')
            .utcOffset(this.timezone)
            .format();
    let startDateParam = this.queryParams.find(
      (item: Filter) => item.field == 'StartDate'
    );
    if (startDateParam) startDateParam.value = this.startDate;
    let endDateParam = this.queryParams.find(
      (item: Filter) => item.field == 'EndDate'
    );
    if (endDateParam) endDateParam.value = this.endDate;

    if (this.dataSource) {
      switch (this.dataSource) {
        case Datasource.Vpc: {
          let net = this.chartsfilterDefault.find(
            (item) => item.value == 'net'
          );
          if (net) {
            this.chartsfilterDefault.splice(
              this.chartsfilterDefault.indexOf(net),
              1
            );
            this.tmpChartsfilterSelected = structuredClone(
              this.chartsfilterDefault
            );
          }
          break;
        }
        case Datasource.Volume: {
          let disk = this.chartsfilterDefault.filter(
            (item) => item.value == 'disk'
          );
          if (disk) {
            this.chartsfilterDefault = disk;
            this.tmpChartsfilterSelected = structuredClone(
              this.chartsfilterDefault
            );
          }
          break;
        }
        case Datasource.vpnTunnels: {
          let net = this.chartsfilterDefault.filter(
            (item) => item.value == 'net'
          );
          if (net) {
            this.chartsfilterDefault = net;
            this.tmpChartsfilterSelected = structuredClone(
              this.chartsfilterDefault
            );
          }
          break;
        }
        case Datasource.Computing: {
          if (this.vpcSelected.name && this.vpcSelected.name.length > 0) {
            this.showAlert = true;
            this.creditManagementLink = this.kbService.getKBLinkByID(
              'KB_LinkObservabilityTabCloudServer'
            );
            this.alertDescription = this.translocoService.translate(
              'OBSERVABILITY_FILE.COMPUTING.ALERT'
            );
            this.buttons = [
              {
                text: this.translocoService.translate(
                  'OBSERVABILITY_FILE.MORE_INFO'
                ),
                kind: 'ghost',
                payload: {href: this.creditManagementLink}
              }
            ];
          }
          break;
        }
        default:
          break;
      }

      switch (this.dataSource) {
        case Datasource.Vpc:
        case Datasource.Cloud:
          this.showMetricOptions = true;
          this.metricOptionSelected = {
            cpu: CPUmetricConfigs[this.dataSource][0].value,
            net: NETWORKmetricConfigs[this.dataSource][0].value,
            disk: DISKmetricConfigs[this.dataSource][0].value,
            memory: MEMORYmetricConfigs[this.dataSource][0].value
          };
          this.showSelect = true;
          break;
        case Datasource.Computing:
          this.showMetricOptions = true;
          this.metricOptionSelected = {
            cpu: CPUmetricConfigs[this.dataSource][0].value,
            net: NETWORKmetricConfigs[this.dataSource][0].value,
            disk: DISKmetricConfigs[this.dataSource][0].value,
            memory: MEMORYmetricConfigs[this.dataSource][0].value
          };
          this.showSelect = this.vpcSelected.name ? false : true;
          break;
        case Datasource.Volume:
          this.showMetricOptions = true;
          this.metricOptionSelected = {
            disk: DISKmetricConfigs[this.dataSource][0].value
          };
          this.showSelect = false;
          break;
        case Datasource.Dbaas:
          this.showMetricOptions = true;
          this.metricOptionSelected = {
            cpu: CPUmetricConfigs[this.dataSource][0].value,
            net: NETWORKmetricConfigs[this.dataSource][0].value,
            disk: DISKmetricConfigs[this.dataSource][0].value,
            memory: MEMORYmetricConfigs[this.dataSource][0].value
          };
          this.showSelect = false;
          this.showAlert = true;
          this.alertDescription = this.translocoService.translate(
            'OBSERVABILITY_FILE.DBAAS.ALERT'
          );
          this.creditManagementLink = this.kbService.getKBLinkByID(
            'KB_LinkObservabilityTabDbaas'
          );
          this.buttons = [
            {
              text: this.translocoService.translate(
                'OBSERVABILITY_FILE.MORE_INFO'
              ),
              kind: 'ghost',
              payload: {href: this.creditManagementLink}
            }
          ];
          break;
        case Datasource.vpnTunnels:
          this.showMetricOptions = false;
          this.metricOptionSelected = {
            net: NETWORKmetricConfigs[this.dataSource][0].value
          };
          this.showSelect = !this.intoTab;
          break;
        default:
          this.chartsfilterDefault = structuredClone(chartsfilterDefault);
          this.showMetricOptions = false;
          this.showSelect = true;
          break;
      }

      this.chartsfilterSelected = structuredClone(
        this.chartsfilterDefault
      ) as ChartFilter[];
      this.cd.detectChanges();
    }

    if (this.dataSource == Datasource.vpnTunnels) {
      this.setMetricsFlow();
    } else {
      this.observabilityService
        .getMetricsFiltersChart(this.dataSource, this.vpcSelected)
        .pipe(
          //aggiunta vpcSelected
          tap((resp: VPCCard[]) => {
            if (
              (this.dataSource == Datasource.Computing ||
                this.dataSource == Datasource.Dbaas) &&
              this.vpcSelected.name
            ) {
              resp = resp.filter(
                (item) =>
                  item.childs?.find((elem) => elem.id == this.vpcSelected.name)
              );
              resp[0].childs = resp[0]?.childs?.filter(
                (item: InnerElement) => item.id == this.vpcSelected.name
              );
            }
            this.firstSelectItems = resp;
            let tmpPrjList = resp.map(
              (prjItem: VPCCard) =>
                ({
                  value: prjItem.id.replace(' ', ''),
                  label: prjItem.name
                }) as ListItem
            );

            const firstSelectSelected: string[] = [];
            if (
              this.dataSource == Datasource.Cloud &&
              this.route.snapshot.params['position']
            ) {
              let tmpPosition = tmpPrjList.find(
                (item) =>
                  (item.value as string).replace(' ', '') ==
                  (this.route.snapshot.params['position'] as string).replace(
                    ' ',
                    ''
                  )
              );
              if (tmpPosition) {
                firstSelectSelected.push(tmpPosition.value as string);
                this.firstSelectSelectedName.push(tmpPosition.label);
              }
            } else {
              tmpPrjList.forEach((item) => {
                firstSelectSelected.push(item.value as string);
                this.firstSelectSelectedName.push(item.label);
              });
            }
            this.firstSelectSelected = [...firstSelectSelected];
            let tmpsecondSelectList: ListItem[] = [];
            resp.forEach((element) => {
              const tmp = element.childs?.map(
                (item: InnerElement) =>
                  ({
                    value: item.id,
                    label:
                      this.dataSource == Datasource.Vpc
                        ? item.vmName + ' (' + element.name + ')'
                        : item.vmName
                  }) as ListItem
              );
              tmp?.forEach((i) => tmpsecondSelectList.push(i));
            });

            const secondSelectSelected: string[] = [];
            if (
              this.dataSource == Datasource.Cloud &&
              this.route.snapshot.params['position']
            ) {
              let tmpCloud = tmpsecondSelectList.find(
                (item) => item.value == this.route.snapshot.params['id']
              );
              if (tmpCloud) {
                secondSelectSelected.push(tmpCloud.value as string);
                this.secondSelectSelectedName.push(tmpCloud.label);
              }
            } else {
              if (this.deploymentId) {
                tmpsecondSelectList = tmpsecondSelectList.filter(
                  (item) => item.value == this.deploymentId
                );
              }
              tmpsecondSelectList.forEach((item) => {
                secondSelectSelected.push(item.value as string);
                this.secondSelectSelectedName.push(item.label);
              });
            }
            this.firstSelectList = [...tmpPrjList];

            if (this.firstSelectList.length == 0) {
              this.allSelectedProjects = this.translocoService.translate(
                'OBSERVABILITY_FILE.' +
                  this.fileName +
                  '.FILTERS.PROJECT_NO_RESULT'
              );
              this.disableProjects = true;
            } else if (this.firstSelectList.length == 1) {
              this.allSelectedProjects =
                this.firstSelectSelectedName.toString();
            } else
              this.allSelectedProjects = this.translocoService.translate(
                'OBSERVABILITY_FILE.' +
                  this.fileName +
                  '.FILTERS.PROJECTS.SELECT_ALL_VALUE'
              );

            this.secondSelectList = [
              ...tmpsecondSelectList.sort((a, b) =>
                a.label < b.label ? -1 : a.label > b.label ? 1 : 0
              )
            ];
            this.secondSelectSelected = [...secondSelectSelected];

            if (this.secondSelectList.length == 0) {
              this.allSelectedProducts = this.translocoService.translate(
                'OBSERVABILITY_FILE.' +
                  this.fileName +
                  '.FILTERS.PRODUCT_NO_RESULT'
              );
              this.disableProducts = true;
            } else if (this.secondSelectList.length == 1) {
              this.allSelectedProducts = this.secondSelectList[0].label;
            } else
              this.allSelectedProducts = this.translocoService.translate(
                'OBSERVABILITY_FILE.' +
                  this.fileName +
                  '.FILTERS.PRODUCTS.SELECT_ALL_VALUE'
              );

            this.allSelection.firstSelection = this.firstSelectSelectedName;
            this.allSelection.secondSelection = this.secondSelectSelectedName;
            let deploymentID = this.queryParams.find(
              (item: Filter) => item.field == 'deploymentID'
            );
            if (deploymentID)
              deploymentID.value = JSON.stringify(this.secondSelectSelected);
            let interval = this.queryParams.find(
              (item: Filter) => item.field == 'Interval'
            );
            if (interval) interval.value = 'H';
            let group = this.queryParams.find(
              (item: Filter) => item.field == 'group'
            );
            if (group) group.value = 'C';
            this.queryParams = structuredClone(this.queryParams);
            //this.queryParams.push({ field: "deploymentID", value: JSON.stringify(this.secondSelectSelected) }) //{ ...this.queryParams, "deploymentID": JSON.stringify(this.secondSelectSelected) };
          })
        )
        .subscribe(() => this.setMetricsFlow());
    }

    if (this.dataSource == Datasource.Observability)
      this.chartConfig = {
        ...new CmpChartConfiguration(),
        legendClickCallback(legendItems, eventBusService) {
          eventBusService.legendClick.next(legendItems.text);
          //window.open(legendItems.text + '', '_blank')
        }
      };
  }

  setMetricsFlow(updateData = false) {
    this.showCardGenerator = false;
    this.cd.detectChanges();
    if (this.childRef) {
      this.childRef.ngOnDestroy();
    }
    if (updateData) {
      let interval = this.queryParams.find(
        (item: Filter) => item.field == 'Interval'
      );
      if (interval && interval.value && !this.sliderInterval) {
        this.changeTimeFrame(interval.value as string, true);
      }
    }
    let tmp = this.queryParams.find(
      (item: Filter) => item.field == 'deploymentID'
    );
    if (tmp) {
      if (this.deploymentId && this.dataSource == Datasource.vpnTunnels)
        this.secondSelectSelected = [this.deploymentId];

      tmp.value = JSON.stringify(this.secondSelectSelected);
      if (tmp.value != '[]') {
        this.metrics = [];
        let secondSelect: string[] = (tmp.value as string).split(',');
        this.count = secondSelect.length;
        secondSelect.forEach((element, i) => {
          if (i == 0) {
            element = element.split('[')[1].split('"')[1];
            //tmp.value = element
          } else if (i == secondSelect.length - 1) {
            element = element.split(']')[0].split('"')[1];
            //tmp.value = element
          } else {
            element = element.split('"')[1];
          }
          tmp ? (tmp.value = element) : null;
          if (this.dataSource == Datasource.Computing) {
            let resourceName = this.queryParams.find(
              (item: Filter) => item.field == 'resourceName'
            );
            if (resourceName)
              resourceName.value = this.secondSelectList.find(
                (item: ListItem) => item.value == element
              )?.label;
            else
              this.queryParams.push({
                field: 'resourceName',
                value: this.secondSelectList.find(
                  (item: ListItem) => item.value == element
                )?.label
              });
          }
          this.metrics$
            .pipe(
              tap((metrics: MetricResponse) => {
                metrics.values
                  ? metrics.values.forEach((item: Metric) =>
                      this.metrics.find(
                        (el) => JSON.stringify(el) === JSON.stringify(item)
                      )
                        ? null
                        : this.metrics.push(item)
                    )
                  : null;
              }),
              tap(() => this.setCharts())
            )
            .subscribe(() => this.handleUpdate());
        });
      } else {
        this.metrics = [];
        this.setCharts();
      }
    }
  }

  sortListsAlphabetically() {
    this.vdcList.sort((a, b) => a.label.localeCompare(b.label));
    this.vmList.sort((a, b) => a.label.localeCompare(b.label));
  }

  setNodePoolChipList() {
    const firstSelectSelected: string[] = [];
    this.firstSelectOptionList.forEach((nodePool) =>
      firstSelectSelected.push(nodePool.value as string)
    );
    this.firstSelectSelected = [...firstSelectSelected];
  }

  toggleSelection(event: any, option: string) {
    for (let i = 0; i < this.chartsfilterDefault.length; i++) {
      if (this.chartsfilterDefault[i].value === option) {
        event.target.checked
          ? (this.chartsfilterDefault[i].checked = true)
          : (this.chartsfilterDefault[i].checked = false);
        break;
      }
    }
  }

  isOptionSelected(option: string): boolean {
    return this.chartsfilterDefault.some((chartOption: ChartFilter) => {
      return chartOption.value === option ? chartOption.checked : false;
    });
  }

  changeTimeFrame(timeFrame: string, updateData = false) {
    if (timeFrame) {
      this.disableLeftArrow = false;
      this.disableRightArrow = true;
      this.sliderInterval = false;
      switch (timeFrame) {
        case 'H': {
          this.startDate =
            moment().minutes() % 5 == 0 || moment().minutes() % 5 == 5
              ? moment()
                  .subtract(1, 'hour')
                  .second(0)
                  .utcOffset(this.timezone)
                  .format()
              : moment()
                  .subtract(1, 'hour')
                  .subtract(moment().minutes() % 5, 'minute')
                  .second(0)
                  .utcOffset(this.timezone)
                  .format();
          this.endDate =
            moment().minutes() % 5 == 0 || moment().minutes() % 5 == 5
              ? moment().second(0).utcOffset(this.timezone).format()
              : moment()
                  .subtract(moment().minutes() % 5, 'minute')
                  .second(0)
                  .utcOffset(this.timezone)
                  .format();
          break;
        }
        case 'D': {
          this.startDate = moment()
            .subtract(23, 'hour')
            .minute(0)
            .second(0)
            .utcOffset(this.timezone)
            .format();
          this.endDate = moment()
            .minute(0)
            .second(0)
            .utcOffset(this.timezone)
            .format();
          break;
        }
        case 'W': {
          this.startDate = moment()
            .subtract(1, 'week')
            .utcOffset(this.timezone)
            .format();
          this.endDate = moment().utcOffset(this.timezone).format();
          break;
        }
        case 'M': {
          this.startDate = moment()
            .subtract(1, 'month')
            .utcOffset(this.timezone)
            .format();
          this.endDate = moment().utcOffset(this.timezone).format();
          // this.disableLeftArrow = true;
          // this.disableRightArrow = true;
          break;
        }
      }
      let interval = this.queryParams.find(
        (item: Filter) => item.field == 'Interval'
      );
      if (interval) interval.value = timeFrame;
      let startDate = this.queryParams.find(
        (item: Filter) => item.field == 'StartDate'
      );
      if (startDate) startDate.value = this.startDate;
      let endDate = this.queryParams.find(
        (item: Filter) => item.field == 'EndDate'
      );
      if (endDate) endDate.value = this.endDate;
      this.dateChips = false;
      this.startDateCalendar = '';
      this.endDateCalendar = '';
      this.queryParams = structuredClone(this.queryParams);
      this.timeFrameOrPeriodFormatter = timeFrame;
      if (!updateData) this.setMetricsFlow();
    }
  }

  changePeriod(calendarDates: CalendarDates) {
    const {from, to} = calendarDates;
    this.startDate = from;
    this.endDate = to;
    this.startDateCalendar = from;
    this.endDateCalendar = to;
    this.startDateStringChips = moment(from, 'DD/MM/YYYY')
      .utc(true)
      .format('DD/MM/YYYY');
    this.endDateStringChips = moment(to, 'DD/MM/YYYY')
      .utc(true)
      .format('DD/MM/YYYY');
    const endDate = moment(to, 'DD/MM/YYYY').utc(true);
    const startDate = moment(from, 'DD/MM/YYYY').utc(true);
    const days = endDate.diff(startDate, 'days');
    let interval = this.queryParams.find(
      (item: Filter) => item.field == 'Interval'
    );
    if (interval) interval.value = '';
    let startDateParam = this.queryParams.find(
      (item: Filter) => item.field == 'StartDate'
    );
    if (startDateParam)
      startDateParam.value = moment(from, 'DD/MM/YYYY')
        .utcOffset(this.timezone)
        .format();
    let endDateParam = this.queryParams.find(
      (item: Filter) => item.field == 'EndDate'
    );
    if (endDateParam)
      endDateParam.value = moment(to, 'DD/MM/YYYY')
        .hour(23)
        .minute(59)
        .second(59)
        .utcOffset(this.timezone)
        .format();
    this.timeFrameOrPeriodFormatter = days === 0 ? 'D' : 'WMP';
    this.dateChips = true;
    this.disableLeftArrow = true;
    this.disableRightArrow = true;
    this.sliderInterval = false;
    this.queryParams = structuredClone(this.queryParams);
    this.setMetricsFlow();
  }

  changeIntervalSlider(button: string) {
    this.sliderInterval = true;
    if (button == 'left') {
      let startDateParam = this.queryParams.find(
        (item: Filter) => item.field == 'StartDate'
      );
      let endDateParam = this.queryParams.find(
        (item: Filter) => item.field == 'EndDate'
      );
      if (startDateParam) {
        startDateParam.value = moment(startDateParam.value as string)
          .subtract(
            1,
            this.queryParams[0].value == 'H'
              ? 'hour'
              : this.queryParams[0].value == 'D'
                ? 'day'
                : this.queryParams[0].value == 'W'
                  ? 'week'
                  : 'month'
          )
          .utcOffset(this.timezone)
          .format();
        if (
          (this.queryParams[0].value != 'H' &&
            moment(startDateParam.value as string, 'YYYY/MM/DD').isSameOrBefore(
              moment(this.minSelect, 'DD/MM/YYYY').utcOffset(this.timezone)
            )) ||
          (this.queryParams[0].value == 'H' &&
            moment(startDateParam.value as string).isSameOrBefore(
              moment(this.minSelect, 'DD/MM/YYYY').utcOffset(this.timezone)
            ))
        ) {
          startDateParam.value = moment(this.minSelect, 'DD/MM/YYYY')
            .utcOffset(this.timezone)
            .format();
          this.disableLeftArrow = true;
        }
      }
      if (endDateParam) {
        endDateParam.value = moment(endDateParam.value as string)
          .subtract(
            1,
            this.queryParams[0].value == 'H'
              ? 'hour'
              : this.queryParams[0].value == 'D'
                ? 'day'
                : this.queryParams[0].value == 'W'
                  ? 'week'
                  : 'month'
          )
          .utcOffset(this.timezone)
          .format();
      }
      this.disableRightArrow = false;
    } else {
      let startDateParam = this.queryParams.find(
        (item: Filter) => item.field == 'StartDate'
      );
      let endDateParam = this.queryParams.find(
        (item: Filter) => item.field == 'EndDate'
      );
      if (startDateParam) {
        if (
          moment(startDateParam.value as string).isSameOrBefore(
            moment(this.minSelect, 'DD/MM/YYYY').utcOffset(this.timezone)
          )
        ) {
          if (endDateParam) {
            startDateParam.value = moment(endDateParam.value as string)
              .add(1, 'hour')
              .utcOffset(this.timezone)
              .format();
          }
        } else {
          startDateParam.value = moment(startDateParam.value as string)
            .add(
              1,
              this.queryParams[0].value == 'H'
                ? 'hour'
                : this.queryParams[0].value == 'D'
                  ? 'day'
                  : this.queryParams[0].value == 'W'
                    ? 'week'
                    : 'month'
            )
            .utcOffset(this.timezone)
            .format();
        }
      }
      if (endDateParam) {
        endDateParam.value = moment(endDateParam.value as string)
          .add(
            1,
            this.queryParams[0].value == 'H'
              ? 'hour'
              : this.queryParams[0].value == 'D'
                ? 'day'
                : this.queryParams[0].value == 'W'
                  ? 'week'
                  : 'month'
          )
          .utcOffset(this.timezone)
          .format();
        if (
          moment(endDateParam.value as string)
            .utc(true)
            .isAfter(moment().utcOffset(this.timezone).format())
        ) {
          //endDateParam.value = moment(this.maxSelect, 'DD/MM/YYYY').utcOffset(this.timezone).format();
          this.disableRightArrow = true;
        }
      }
      this.disableLeftArrow = false;
    }
    this.tmpL = this.disableLeftArrow;
    this.tmpR = this.disableRightArrow;
    this.disableLeftArrow = this.disableRightArrow = true;
    this.cd.detectChanges();
    this.setMetricsFlow();
  }

  handleUpdate() {
    this.count--;
    this.updateDateString = moment().format('DD/MM/YYYY - HH:mm:ss');
    if (this.count == 0) {
      setTimeout(() => (this.showCardGenerator = true), 1000);
      this.cd.detectChanges();
    }
  }

  removeChipFlowProject(secondSelectToUncheck: string) {
    this.firstSelectSelectedName.splice(
      this.secondSelectSelectedName.indexOf(secondSelectToUncheck),
      1
    );
    this.firstSelectSelected = [];
    this.firstSelectList.forEach((item: ListItem) => {
      if (this.firstSelectSelectedName.includes(item.label as string)) {
        this.firstSelectSelected.push(item.value as string);
      }
    });
    if (!this.disableProducts) {
      let tmp = this.firstSelectItems.filter((item) =>
        this.firstSelectSelectedName.includes(item.name)
      );
      this.secondSelectList = [];
      if (tmp) {
        tmp.forEach((elem) => {
          const child = elem.childs?.map(
            (item: InnerElement) =>
              ({
                value: item.id,
                label:
                  this.dataSource == Datasource.Vpc
                    ? item.vmName + ' (' + elem.name + ')'
                    : item.vmName
              }) as ListItem
          );
          child?.forEach((i) => this.secondSelectList.push(i));
        });
        this.secondSelectSelected = [];
        let tmpsecondSelectName: string[] = [];
        this.secondSelectList.forEach((item) => {
          tmpsecondSelectName.push(item.label);
          if (this.secondSelectSelectedName.includes(item.label)) {
            this.secondSelectSelected.push(item.value as string);
          }
        });
        this.secondSelectList.sort((a, b) =>
          a.label < b.label ? -1 : a.label > b.label ? 1 : 0
        );
        this.secondSelectSelectedName = [];
        this.secondSelectSelectedName = [...tmpsecondSelectName];
      }
      this.allSelectedProducts = this.secondSelectSelectedName.toString();
      let deploymentID = this.queryParams.find(
        (item: Filter) => item.field == 'deploymentID'
      );
      if (deploymentID)
        deploymentID.value = JSON.stringify(this.secondSelectSelected);
      this.allSelection.secondSelection = this.secondSelectSelectedName;
    }

    this.allSelectedProjects = this.firstSelectSelectedName.toString();
    this.firstSelectList = structuredClone(this.firstSelectList);
    this.allSelection.firstSelection = this.firstSelectSelectedName;
  }

  removeChipFlowProduct(secondSelectToUncheck: string) {
    this.secondSelectSelectedName.splice(
      this.secondSelectSelectedName.indexOf(secondSelectToUncheck),
      1
    );
    this.secondSelectSelected = [];
    this.secondSelectList.forEach((item: ListItem) => {
      if (this.secondSelectSelectedName.includes(item.label as string)) {
        this.secondSelectSelected.push(item.value as string);
      }
    });
    this.secondSelectList.sort((a, b) =>
      a.label < b.label ? -1 : a.label > b.label ? 1 : 0
    );
    this.allSelectedProducts = this.secondSelectSelectedName.toString();
    let deploymentID = this.queryParams.find(
      (item: Filter) => item.field == 'deploymentID'
    );
    if (deploymentID)
      deploymentID.value = JSON.stringify(this.secondSelectSelected);
    this.secondSelectList = structuredClone(this.secondSelectList);
    this.allSelection.firstSelection = this.firstSelectSelectedName;
    this.allSelection.secondSelection = this.secondSelectSelectedName;
  }

  removeChipFlowDate() {
    this.endDateString = '';
    this.startDateString = '';
    this.endDateStringChips = '';
    this.startDateStringChips = '';
    this.startDate = '';
    this.endDate = '';
    this.changeTimeFrame('H');
  }

  resetFilters() {
    const firstSelectSelected: string[] = [];
    this.secondSelectList = [];
    this.firstSelectSelectedName = [];
    this.firstSelectList.forEach((item) => {
      firstSelectSelected.push(item.value as string);
      this.firstSelectSelectedName.push(item.label);
    });
    this.firstSelectSelected = [...firstSelectSelected];

    this.firstSelectItems.forEach((element) => {
      const tmp = element.childs?.map(
        (item: InnerElement) =>
          ({
            value: item.id,
            label:
              this.dataSource == Datasource.Vpc
                ? item.vmName + ' (' + element.name + ')'
                : item.vmName
          }) as ListItem
      );
      tmp?.forEach((i) => this.secondSelectList.push(i));
    });

    const secondSelectSelected: string[] = [];
    this.secondSelectSelectedName = [];
    this.dateChips = false;
    this.startDateString = '';
    this.endDateString = '';
    this.startDateStringChips = '';
    this.endDateStringChips = '';
    this.secondSelectList.forEach((item) => {
      secondSelectSelected.push(item.value as string);
      this.secondSelectSelectedName.push(item.label);
    });
    this.secondSelectList.sort((a, b) =>
      a.label < b.label ? -1 : a.label > b.label ? 1 : 0
    );
    this.secondSelectSelected = [...secondSelectSelected];
    if (this.firstSelectList.length == 0) {
      this.allSelectedProjects = this.translocoService.translate(
        'OBSERVABILITY_FILE.' + this.fileName + '.FILTERS.PROJECT_NO_RESULT'
      );
      this.disableProjects = true;
    } else if (this.firstSelectList.length == 1) {
      this.allSelectedProjects = this.firstSelectSelectedName.toString();
    } else
      this.allSelectedProjects = this.translocoService.translate(
        'OBSERVABILITY_FILE.' +
          this.fileName +
          '.FILTERS.PROJECTS.SELECT_ALL_VALUE'
      );
    if (this.secondSelectList.length == 0) {
      this.allSelectedProducts = this.translocoService.translate(
        'OBSERVABILITY_FILE.' + this.fileName + '.FILTERS.PRODUCT_NO_RESULT'
      );
      this.disableProducts = true;
    } else if (this.secondSelectList.length == 1) {
      this.allSelectedProducts = this.secondSelectList[0].label;
    } else
      this.allSelectedProducts = this.translocoService.translate(
        'OBSERVABILITY_FILE.' +
          this.fileName +
          '.FILTERS.PRODUCTS.SELECT_ALL_VALUE'
      );
    let deploymentID = this.queryParams.find(
      (item: Filter) => item.field == 'deploymentID'
    );
    if (deploymentID)
      deploymentID.value = JSON.stringify(this.secondSelectSelected);
    this.allSelection.firstSelection = this.firstSelectSelectedName;
    this.allSelection.secondSelection = this.secondSelectSelectedName;
    this.changeTimeFrame('H');
  }
  /**
   * handleTimeButton - handle the config settled in button group for the typelapse
   */
  applyChartFiltersChanges(btnTrigger: HTMLElement) {
    this.chartsfilterSelected = structuredClone(this.chartsfilterDefault);
    this.tmpChartsfilterSelected = structuredClone(this.chartsfilterSelected);
    this.setCharts();
    btnTrigger.click();
  }

  firstSelectSelectionChange(selectedProjects: string[]) {
    const x = this.firstSelectItems.filter((item: VPCCard) =>
      selectedProjects.includes(item.id)
    );

    let tmpAddedProject = x.filter(
      (item) => this.firstSelectSelectedName.indexOf(item.name) < 0
    );
    this.firstSelectSelectedName = [];
    this.secondSelectList = [];
    let secondSelectTmp: string[] = [];
    let secondSelectTmpName: string[] = [];

    x.forEach((firstSelectItem: VPCCard) => {
      this.firstSelectSelectedName.push(firstSelectItem.name);
      if (!this.disableProducts) {
        const tmp = firstSelectItem.childs?.map(
          (item: InnerElement) =>
            ({
              value: item.id,
              label:
                this.dataSource == Datasource.Vpc
                  ? item.vmName + ' (' + firstSelectItem.name + ')'
                  : item.vmName
            }) as ListItem
        );

        tmp?.forEach((i) => {
          this.secondSelectList.push(i);
        });
        tmpAddedProject.forEach((firstSelectItemAdded: VPCCard) => {
          const tmp = firstSelectItemAdded.childs?.map(
            (item: InnerElement) =>
              ({
                value: item.id,
                label: item.vmName
              }) as ListItem
          );
          tmp?.forEach((i) => {
            this.secondSelectSelected.push(i.value as string);
            //          secondSelectTmpName.push(i.label)
          });
        });
        this.secondSelectList.sort((a, b) =>
          a.label < b.label ? -1 : a.label > b.label ? 1 : 0
        );
        this.secondSelectList.forEach((secondSelects: ListItem) => {
          if (
            this.secondSelectSelected.includes(secondSelects.value as string)
          ) {
            if (!secondSelectTmp.includes(secondSelects.value as string)) {
              secondSelectTmp.push(secondSelects.value as string);
              secondSelectTmpName.push(secondSelects.label);
            }
          }
        });
      }
    });

    if (
      selectedProjects.length == this.firstSelectList.length &&
      this.firstSelectList.length > 1
    ) {
      this.allSelectedProjects = this.translocoService.translate(
        'OBSERVABILITY_FILE.' +
          this.fileName +
          '.FILTERS.PROJECTS.SELECT_ALL_VALUE'
      );
    } else if (selectedProjects.length > 0) {
      this.allSelectedProjects = this.firstSelectSelectedName.toString();
    } else this.allSelectedProjects = '';

    if (!this.disableProducts) {
      this.secondSelectSelected = secondSelectTmp;
      this.secondSelectSelectedName = secondSelectTmpName;

      if (
        this.secondSelectSelected.length == this.secondSelectList.length &&
        this.secondSelectList.length > 1
      ) {
        this.allSelectedProducts = this.translocoService.translate(
          'OBSERVABILITY_FILE.' +
            this.fileName +
            '.FILTERS.PRODUCTS.SELECT_ALL_VALUE'
        );
      } else if (this.secondSelectList.length > 0) {
        this.allSelectedProducts = this.secondSelectSelectedName.toString();
      } else this.allSelectedProducts = '';
    }
    let deploymentID = this.queryParams.find(
      (item: Filter) => item.field == 'deploymentID'
    );
    if (deploymentID)
      deploymentID.value = JSON.stringify(this.secondSelectSelected);
    this.allSelection.firstSelection = this.firstSelectSelectedName;
    this.allSelection.secondSelection = this.secondSelectSelectedName;
    this.setMetricsFlow();
  }

  secondSelectSelectionChange(event: string[]) {
    this.secondSelectSelected = event;
    this.secondSelectSelectedName = [];
    this.secondSelectList.forEach((item: ListItem) => {
      if (this.secondSelectSelected.includes(item.value as string)) {
        this.secondSelectSelectedName.push(item.label);
      }
    });

    if (
      this.secondSelectSelected.length == this.secondSelectList.length &&
      this.secondSelectList.length > 1
    ) {
      this.allSelectedProducts = this.translocoService.translate(
        'OBSERVABILITY_FILE.' +
          this.fileName +
          '.FILTERS.PRODUCTS.SELECT_ALL_VALUE'
      );
    } else if (this.secondSelectList.length > 0) {
      this.allSelectedProducts = this.secondSelectSelectedName.toString();
    } else this.allSelectedProducts = '';

    let deploymentID = this.queryParams.find(
      (item: Filter) => item.field == 'deploymentID'
    );
    if (deploymentID)
      deploymentID.value = JSON.stringify(this.secondSelectSelected);
    this.allSelection.firstSelection = this.firstSelectSelectedName;
    this.allSelection.secondSelection = this.secondSelectSelectedName;
    this.setMetricsFlow();
  }

  applyChartFiltersReset(btnTrigger: HTMLElement) {
    this.chartsfilterDefault = structuredClone(chartsfilterDefault);
    if (this.dataSource == Datasource.Vpc) {
      let tmp = this.chartsfilterDefault.find(
        (item: ChartFilter) => item.value == 'net'
      );
      if (tmp)
        this.chartsfilterDefault.splice(
          this.chartsfilterDefault.indexOf(tmp),
          1
        );
    }

    if (this.dataSource == Datasource.Volume) {
      let disk = this.chartsfilterDefault.filter(
        (item) => item.value == 'disk'
      );
      if (disk) {
        this.chartsfilterDefault = disk;
        this.tmpChartsfilterSelected = structuredClone(
          this.chartsfilterDefault
        );
      }
    }
    if (this.dataSource == Datasource.vpnTunnels) {
      let net = this.chartsfilterDefault.filter((item) => item.value == 'net');
      if (net) {
        this.chartsfilterDefault = net;
        this.tmpChartsfilterSelected = structuredClone(
          this.chartsfilterDefault
        );
      }
    }
    this.chartsfilterSelected = structuredClone(this.chartsfilterDefault);
    this.tmpChartsfilterSelected = structuredClone(this.chartsfilterSelected);

    switch (this.dataSource) {
      case Datasource.Volume:
        this.metricOptionSelected = {
          disk: DISKmetricConfigs[this.dataSource][0].value
        };
        break;
      case Datasource.vpnTunnels:
        this.metricOptionSelected = {
          net: NETWORKmetricConfigs[this.dataSource][0].value
        };
        break;
      default:
        this.metricOptionSelected = {
          cpu: CPUmetricConfigs[this.dataSource][0].value,
          net: NETWORKmetricConfigs[this.dataSource][0].value,
          disk: DISKmetricConfigs[this.dataSource][0].value,
          memory: MEMORYmetricConfigs[this.dataSource][0].value
        };
        break;
    }

    this.filteredChartsDataWrapper.forEach((item) => (item.cardSize = ''));
    this.setCharts();
    btnTrigger.click();
  }

  //TODO improve readbility
  setCharts() {
    let DTOS: ChartDataWrapper[] = [];
    const mapMetric = (metric: Metric) => {
      return {
        label: this.getLegendLabelByGroup(metric),
        data: metric.data.map(({time, measure}) => ({
          x: time,
          y:
            measure === '-1'
              ? null
              : metric.metric.name == 'Aruba.CloudMonitoring.Memory.Average'
                ? this.dataSource == Datasource.Vpc ||
                  this.dataSource == Datasource.Cloud
                  ? ((measure as unknown as number) / 1000000).toString()
                  : ((measure as unknown as number) / 7813000).toString()
                : metric.metric.name == 'Aruba.CloudMonitoring.Memory.Size'
                  ? ((measure as unknown as number) / 1000).toString()
                  : metric.metric.name == 'Aruba.CloudMonitoring.CPU.Average'
                    ? this.dataSource == Datasource.Vpc ||
                      this.dataSource == Datasource.Cloud
                      ? ((measure as unknown as number) / 100).toString()
                      : measure
                    : metric.metric.name ==
                        'Aruba.CloudMonitoring.Memory.Percent.Average'
                      ? this.dataSource == Datasource.Vpc ||
                        this.dataSource == Datasource.Cloud
                        ? ((measure as unknown as number) / 100).toString()
                        : measure
                      : metric.metric.name == 'Aruba.CloudMonitoring.Disk.Used'
                        ? this.dataSource == Datasource.Dbaas
                          ? (
                              (measure as unknown as number) / 1000000000
                            ).toString()
                          : measure
                        : measure
        }))
      } as ChartDataWithLabel;
    };

    DTOS = this.chartsfilterSelected
      .filter((chartFilter: ChartFilter) => chartFilter.checked)
      .map((chartFilter: ChartFilter) => {
        const metricType = chartFilter.value;
        let datasets: ChartDataWithLabel[] = [];
        let yAxisUnit: string = '';
        let scale: boolean = false;
        if (this.showMetricOptions) {
          let tmp = this.metrics
            .filter((element) =>
              element.metric.name
                .toUpperCase()
                .includes(metricType.toUpperCase())
            )
            .filter(
              (item) =>
                item.metric.name.startsWith(
                  this.metricOptionSelected[metricType]
                ) ||
                (this.metricOptionSelected[metricType] ==
                  'Aruba.CloudMonitoring.Net.Incoming' &&
                  item.metric.name.startsWith(
                    'Aruba.CloudMonitoring.Net.Outgoing'
                  ))
            );
          datasets = tmp.map(mapMetric);
        } else {
          datasets = this.metrics
            .filter((element) =>
              element.metric.name
                .toUpperCase()
                .includes(metricType.toUpperCase())
            )
            .filter(
              (item) =>
                item.metric.name.startsWith(
                  this.metricOptionSelected[metricType]
                ) ||
                (this.metricOptionSelected[metricType] ==
                  'Aruba.CloudMonitoring.Net.Incoming' &&
                  item.metric.name.startsWith(
                    'Aruba.CloudMonitoring.Net.Outgoing'
                  ))
            )
            .map(mapMetric);
        }

        let maxValue: number = Math.max(
          ...datasets
            .map((item: ChartDataWithLabel) =>
              item.data.reduce((prev, curr) => {
                return prev && prev.y && curr.y && prev.y > curr.y
                  ? prev
                  : curr;
              })
            )
            .map((element: any) => element.y)
        );

        if (maxValue < 100) {
          maxValue = 100;
        } else {
          maxValue += 20 - (maxValue % 20);
        }

        switch (this.metricOptionSelected[metricType]) {
          case 'Aruba.CloudMonitoring.CPU.Average':
          case 'Aruba.CloudMonitoring.Memory.Percent.Average':
            yAxisUnit = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.USED'
            );
            scale = true;
            break;
          case 'Aruba.CloudMonitoring.CPU.Mhz.Average':
            yAxisUnit = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.USED_MHZ'
            );
            break;
          case 'Aruba.CloudMonitoring.Memory.Average':
            yAxisUnit = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.USED_GB'
            );
            break;
          case 'Aruba.CloudMonitoring.Memory.Size':
            yAxisUnit = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.ASSIGNED'
            );
            break;
          case 'Aruba.CloudMonitoring.Net.Average':
            yAxisUnit = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
            );
            break;
          case 'Aruba.CloudMonitoring.Net.Incoming':
          case 'Aruba.CloudMonitoring.Net.Outgoing':
            yAxisUnit =
              this.dataSource == Datasource.Vpc ||
              this.dataSource == Datasource.Cloud
                ? this.translocoService.translate(
                    'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_I/O'
                  )
                : this.translocoService.translate(
                    'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
                  );
            break;
          case 'Aruba.CloudMonitoring.Disk.Usage.Average':
            yAxisUnit = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
            );
            break;
          case 'Aruba.CloudMonitoring.Disk.Bytes':
          case 'Aruba.CloudMonitoring.Disk.Bytes.Read':
          case 'Aruba.CloudMonitoring.Disk.Bytes.Write':
            yAxisUnit =
              this.dataSource == Datasource.Vpc ||
              this.dataSource == Datasource.Cloud
                ? this.translocoService.translate(
                    'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_R/W'
                  )
                : this.translocoService.translate(
                    'OBSERVABILITY_FILE.CHART.METRIC.DISK_I/O'
                  );
            break;
          case 'Aruba.CloudMonitoring.Disk.Latency.Average':
            yAxisUnit = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.LATENCY'
            );
            break;
          case 'Aruba.CloudMonitoring.Disk.Request':
          case 'Aruba.CloudMonitoring.Disk.Request.Read':
          case 'Aruba.CloudMonitoring.Disk.Request.Write':
            yAxisUnit = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_R/W'
            );
            break;
          case 'Aruba.CloudMonitoring.Net.Errors':
          case 'Aruba.CloudMonitoring.Net.Errors.Incoming':
          case 'Aruba.CloudMonitoring.Net.Errors.Outgoing':
            yAxisUnit = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.ERRORS_I/O'
            );
            break;
          case 'Aruba.CloudMonitoring.Disk.Used':
            yAxisUnit = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.DISK_USED'
            );
            break;
        }
        // check if the api response contains the metric dats linked to the chart type filter selection
        // const datasets: ChartDataWithLabel[] = this.metrics.filter(metric => metric.metric.name.toUpperCase().includes(metricType.toUpperCase()))
        //   .map(mapMetric);

        return {metricType, datasets, yAxisUnit, scale, maxValue};
      });
    //}
    this.lineStyle(DTOS);
    this.filteredChartsDataWrapper = DTOS;
    // this.disableLeftArrow = this.tmpL;
    // this.disableRightArrow = this.tmpR;
  }

  metricsPair: any = [
    {first: 'INCOMING', second: 'OUTGOING'},
    {first: 'THROUGHPUT_I', second: 'THROUGHPUT_O'},
    {first: 'ERRORS_I', second: 'ERRORS_O'},
    {first: 'READ', second: 'WRITE'},
    {first: 'THROUGHPUT_RTHROUGHPUT_W', second: 'THROUGHPUT_W'}
  ];

  lineStyle(dataset: ChartDataWrapper[]) {
    this.metricsPair.forEach((metricName: {first: string; second: string}) => {
      dataset.forEach((item) => {
        let tmpIncoming = item.datasets.filter((element) =>
          element.label.includes(
            this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.' + metricName.first
            )
          )
        );
        if (tmpIncoming && tmpIncoming.length > 0) {
          tmpIncoming.forEach((elem, i) => {
            elem.borderColor = this.chartBorderColor[i % 7];
            //            elem.backgroundColor = this.chartBorderColor[i]
            elem.backgroundColor = this.chartBackgroundColor[i % 7];
          });
          let tmpOutgoing = item.datasets.filter((element) =>
            element.label.includes(
              this.translocoService.translate(
                'OBSERVABILITY_FILE.CHART.METRIC.' + metricName.second
              )
            )
          );
          if (tmpOutgoing && tmpOutgoing.length > 0) {
            tmpOutgoing.forEach((el) => {
              let tmp = tmpIncoming.find(
                (item) =>
                  item.label ==
                  el.label.replace(
                    this.translocoService.translate(
                      'OBSERVABILITY_FILE.CHART.METRIC.' + metricName.second
                    ),
                    this.translocoService.translate(
                      'OBSERVABILITY_FILE.CHART.METRIC.' + metricName.first
                    )
                  )
              );
              if (tmp) {
                el.borderColor = tmp.borderColor;
                el.backgroundColor = tmp.backgroundColor;
                el.borderDash = [5, 5];
              }
            });
          }
        }
      });
    });
  }

  getLegendLabelByGroup(metric: Metric) {
    let metricName = this.secondSelectList.find(
      (item) => item.value == metric.metric.referenceId
    );
    if (metricName) {
      if (
        metric.metric.name.toUpperCase().includes('CPU') ||
        metric.metric.name.toUpperCase().includes('MEMORY')
      ) {
        return this.dataSource == Datasource.Vpc
          ? this.secondSelectSelectedName.find(
              (item) =>
                item.split(' (')[0] == metric.metric.referenceName ||
                item.split(' (')[0] == metric.metric.referenceId
            )
          : metricName.label || metric.metric.referenceId;
      } else if (metric.metric.name.toUpperCase().includes('NET')) {
        if (
          metric.metric.name.startsWith('Aruba.CloudMonitoring.Net.Incoming')
        ) {
          return (
            (this.dataSource == Datasource.Vpc
              ? this.secondSelectSelectedName.find(
                  (item) =>
                    item.split(' (')[0] == metric.metric.referenceName ||
                    item.split(' (')[0] == metric.metric.referenceId
                )
              : metricName.label || metric.metric.referenceId) +
            ' (' +
            this.translocoService.translate(
              this.dataSource == Datasource.Observability
                ? 'OBSERVABILITY_FILE.CHART.METRIC.INCOMING'
                : 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_I'
            ) +
            ')'
          );
        } else if (
          metric.metric.name.startsWith('Aruba.CloudMonitoring.Net.Outgoing')
        ) {
          return (
            (this.dataSource == Datasource.Vpc
              ? this.secondSelectSelectedName.find(
                  (item) =>
                    item.split(' (')[0] == metric.metric.referenceName ||
                    item.split(' (')[0] == metric.metric.referenceId
                )
              : metricName.label || metric.metric.referenceId) +
            ' (' +
            this.translocoService.translate(
              this.dataSource == Datasource.Observability
                ? 'OBSERVABILITY_FILE.CHART.METRIC.OUTGOING'
                : 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_O'
            ) +
            ')'
          );
        } else if (
          metric.metric.name.startsWith(
            'Aruba.CloudMonitoring.Net.Errors.Incoming'
          )
        ) {
          return (
            (this.dataSource == Datasource.Vpc
              ? this.secondSelectSelectedName.find(
                  (item) =>
                    item.split(' (')[0] == metric.metric.referenceName ||
                    item.split(' (')[0] == metric.metric.referenceId
                )
              : metricName.label || metric.metric.referenceId) +
            ' (' +
            this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.ERRORS_I'
            ) +
            ')'
          );
        } else if (
          metric.metric.name.startsWith(
            'Aruba.CloudMonitoring.Net.Errors.Outgoing'
          )
        ) {
          return (
            (this.dataSource == Datasource.Vpc
              ? this.secondSelectSelectedName.find(
                  (item) =>
                    item.split(' (')[0] == metric.metric.referenceName ||
                    item.split(' (')[0] == metric.metric.referenceId
                )
              : metricName.label || metric.metric.referenceId) +
            ' (' +
            this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.ERRORS_O'
            ) +
            ')'
          );
        } else if (
          metric.metric.name.startsWith('Aruba.CloudMonitoring.Net.Average')
        ) {
          return this.dataSource == Datasource.Vpc
            ? this.secondSelectSelectedName.find(
                (item) =>
                  item.split(' (')[0] == metric.metric.referenceName ||
                  item.split(' (')[0] == metric.metric.referenceId
              )
            : metricName.label || metric.metric.referenceId; // + ' (' + this.translocoService.translate('OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT') + ')';
        }
      } else if (metric.metric.name.toUpperCase().includes('DISK')) {
        if (
          metric.metric.name.startsWith(
            'Aruba.CloudMonitoring.Disk.Bytes.Write'
          )
        ) {
          return (
            (this.dataSource == Datasource.Vpc
              ? this.secondSelectSelectedName.find(
                  (item) =>
                    item.split(' (')[0] == metric.metric.referenceName ||
                    item.split(' (')[0] == metric.metric.referenceId
                )
              : metricName.label || metric.metric.referenceId) +
            ' (' +
            this.translocoService.translate(
              this.dataSource == Datasource.Observability
                ? 'OBSERVABILITY_FILE.CHART.METRIC.WRITE'
                : 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_W'
            ) +
            ')'
          );
        } else if (
          metric.metric.name.startsWith('Aruba.CloudMonitoring.Disk.Bytes.Read')
        ) {
          return (
            (this.dataSource == Datasource.Vpc
              ? this.secondSelectSelectedName.find(
                  (item) =>
                    item.split(' (')[0] == metric.metric.referenceName ||
                    item.split(' (')[0] == metric.metric.referenceId
                )
              : metricName.label || metric.metric.referenceId) +
            ' (' +
            this.translocoService.translate(
              this.dataSource == Datasource.Observability
                ? 'OBSERVABILITY_FILE.CHART.METRIC.READ'
                : 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_R'
            ) +
            ')'
          );
        } else if (
          metric.metric.name.startsWith(
            'Aruba.CloudMonitoring.Disk.Request.Write'
          )
        ) {
          return (
            (this.dataSource == Datasource.Vpc
              ? this.secondSelectSelectedName.find(
                  (item) =>
                    item.split(' (')[0] == metric.metric.referenceName ||
                    item.split(' (')[0] == metric.metric.referenceId
                )
              : metricName.label || metric.metric.referenceId) +
            ' (' +
            this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_W'
            ) +
            ')'
          );
        } else if (
          metric.metric.name.startsWith(
            'Aruba.CloudMonitoring.Disk.Request.Read'
          )
        ) {
          return (
            (this.dataSource == Datasource.Vpc
              ? this.secondSelectSelectedName.find(
                  (item) =>
                    item.split(' (')[0] == metric.metric.referenceName ||
                    item.split(' (')[0] == metric.metric.referenceId
                )
              : metricName.label || metric.metric.referenceId) +
            ' (' +
            this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_R'
            ) +
            ')'
          );
        } else if (
          metric.metric.name.startsWith(
            'Aruba.CloudMonitoring.Disk.Usage.Average'
          )
        ) {
          return this.dataSource == Datasource.Vpc
            ? this.secondSelectSelectedName.find(
                (item) =>
                  item.split(' (')[0] == metric.metric.referenceName ||
                  item.split(' (')[0] == metric.metric.referenceId
              )
            : metricName.label || metric.metric.referenceId; // + ' (' + this.translocoService.translate('OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT') + ')';
        } else if (
          metric.metric.name.startsWith(
            'Aruba.CloudMonitoring.Disk.Used'
          )
        ) {
          return this.dataSource == Datasource.Vpc
            ? this.secondSelectSelectedName.find(
                (item) =>
                  item.split(' (')[0] == metric.metric.referenceName ||
                  item.split(' (')[0] == metric.metric.referenceId
              )
            : metricName.label || metric.metric.referenceId; // + ' (' + this.translocoService.translate('OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT') + ')';
        }
      }
    } else {
      //VPN chart legend
      if (this.dataSource == Datasource.vpnTunnels) {
        if (metric.metric.name.toUpperCase().includes('NET')) {
          let vpnTunnelsLabel = this.translocoService.translate(
            'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.VPNTUNNEL'
          );
          if (
            metric.metric.name.startsWith('Aruba.CloudMonitoring.Net.Incoming')
          ) {
            let throughputILabel = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_I'
            );
            return `(${throughputILabel}) ${vpnTunnelsLabel}`;
          } else if (
            metric.metric.name.startsWith('Aruba.CloudMonitoring.Net.Outgoing')
          ) {
            let throughputOLabel = this.translocoService.translate(
              'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_O'
            );
            return `(${throughputOLabel}) ${vpnTunnelsLabel}`;
          }
        }
      }
    }
    return '';
  }

  exportChart(queryParams: Filter[]) {
    this.observabilityService.getExportChartByDeploymentId(
      this.secondSelectSelectedName,
      this.secondSelectSelected,
      queryParams,
      this.dataSource,
      this.startDate,
      this.endDate
    );
  }

  downloadAllChart() {
    // this.modal
    this.modalService.open(CmpChartDownloadExportComponent, {
      callback: (result: ExportDownloadType) => {
        if (result && result.downloadType) {
          this.eventBusService.exportAllCharts.next({
            exportType: result.downloadType,
            title: '',
            subtitle: ''
          });
        }
        if (result && result.exportType) {
          this.eventBusService.exportAllDataChart.next(result.exportType);
        }
      }
    });
  }

  setBtnDropdown() {
    this.chartsfilterDefault = structuredClone(this.tmpChartsfilterSelected);
  }

  submitMetric(event: MetricSelectEventData) {
    this.metricOptionSelected[event.cardTitle] = event.metric_selected;
    let tmp = this.filteredChartsDataWrapper.find(
      (item) => item.metricType == event.cardTitle
    );
    if (tmp) {
      tmp.cardSize = event.cardSize;
    }
    this.setCharts();
  }

  ngOnDestroy(): void {
    this.destroyed$.next(null);
    this.destroyed$.complete();
    while (this.subscription.length > 0) {
      this.subscription[0].unsubscribe();
      this.subscription.splice(0, 1);
    }
  }
}
