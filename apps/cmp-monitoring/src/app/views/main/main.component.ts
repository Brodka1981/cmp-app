import {
  ChartBackgroundColor,
  ChartBorderColor,
  chartsfilterDefault,
  queryParams,
  resourceTypeOptionsDefault,
  timeframes
} from '@/apps/cmp-monitoring/src/app/core/const';
import {MonitoringService} from '@/apps/cmp-monitoring/src/app/core/services/monitoring.service';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  Input,
  OnDestroy,
  OnInit
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {AngularSvgIconModule} from 'angular-svg-icon';
import * as moment from 'moment';
import {SortableComponent} from 'ngx-bootstrap/sortable';
import {map, Observable, of, Subject, switchMap, takeUntil, tap} from 'rxjs';
import {
  AlertComponent,
  ButtonComponent,
  CalendarDates,
  CalendarRange,
  ChartDataWithLabel,
  ChartDataWrapper,
  ChartFilter,
  ChipsCustomComponent,
  CmpInputButtonsComponent,
  CmpInputCalendarRangeComponent,
  CmpInputCalendarComponent,
  CmpInputLookupComponent,
  CmpSelectBoxComponent,
  DateFrameFormatter,
  Filter,
  KnowledgeBaseService,
  ListItem,
  Metric,
  MetricResponse,
  ResourceType,
  TranslocoObjectPipe
} from 'shared-lib';
import {CardGeneratorComponent} from '../../components/card-generator/card-generator.component';
import {MfeData} from '../../core/monitoringType';

@Component({
  selector: 'aru-cmp-monitoring-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
  imports: [
    TranslocoModule,
    CmpInputButtonsComponent,
    RxReactiveFormsModule,
    FormsModule,
    ButtonComponent,
    CmpInputCalendarRangeComponent,
    CmpInputCalendarComponent,
    CmpSelectBoxComponent,
    CmpInputLookupComponent,
    ChipsCustomComponent,
    AngularSvgIconModule,
    SortableComponent,
    AlertComponent,
    CardGeneratorComponent,
    TranslocoObjectPipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MainComponent implements OnInit, OnDestroy {
  private kbService = inject(KnowledgeBaseService);

  private monitoringService = inject(MonitoringService);
  private translocoService = inject(TranslocoService);

  @Input() data: MfeData;
  deploymentId$?: Observable<string>;
  metrics$?: Observable<MetricResponse>;

  destroyed$ = new Subject();
  showAlert: boolean = false;

  metrics: Metric[] = [];

  updateDateString = '';
  selectedResourceType: ResourceType = 'C';
  #timeFrameOrPeriodFormatter: DateFrameFormatter = 'H';
  creditManagementLink: string = '';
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

  nodePoolsSelected: string[] = [];
  nodePoolsSelectedString: string = '';
  showDropdown = false;

  disableLeftArrow: boolean = false;
  disableRightArrow: boolean = true;
  sliderInterval: boolean = false;

  //needed by the date picker for min & max date selection
  startDateCalendar = '';
  endDateCalendar = '';
  startDate = '';
  endDate = '';
  maxSelect = moment().format('DD/MM/YYYY').toLocaleString();
  minSelect = moment()
    .subtract(3, 'month')
    .format('DD/MM/YYYY')
    .toLocaleString();

  // represent the query params alternatives associated to the button group to set as a filter to get metrics from metering
  chartsfilterDefault: ChartFilter[] = structuredClone(chartsfilterDefault);
  resourceTypeOptionsDefault = resourceTypeOptionsDefault;
  timeframes = timeframes;
  //this one is used to apply charts filtering (cpu, memory usage...) to charts in the charts area
  chartsfilterSelected = structuredClone(
    this.chartsfilterDefault
  ) as ChartFilter[];

  filteredChartsDataWrapper: ChartDataWrapper[] = [];

  queryParams: Filter[] = queryParams;

  nodePoolOptionList: ListItem[] = [];

  nodePoolOptionList$?: Observable<ListItem[]>;

  alertMessage = '';

  showPeriodChip = false;
  periodChipText = '';

  timezone: number;

  chartBorderColor = ChartBorderColor;
  chartBackgroundColor = ChartBackgroundColor;
  resourceType: any = {
    cpu: '',
    disk: '',
    net: '',
    memory: ''
  };

  constructor() {
    this.creditManagementLink =
      this.kbService.getKBLinkByID('KB_LinkMonitoring');
    let interval = this.queryParams.find(
      (item: Filter) => item.field == 'Interval'
    );
    if (interval) {
      interval.value = 'H';
    }
  }

  ngOnInit() {
    this.queryParams = structuredClone(queryParams);
    this.timezone = -(new Date().getTimezoneOffset() / 60);
    this.deploymentId$ = of(this.data?.deploymentId);
    this.startDate =
      moment().minutes() % 5 == 0 || moment().minutes() % 5 == 5
        ? moment(moment()).subtract(1, 'hour').utcOffset(this.timezone).format()
        : moment(moment())
            .subtract(1, 'hour')
            .subtract(moment().minutes() % 5, 'minute')
            .seconds(0)
            .utcOffset(this.timezone)
            .format();
    this.endDate =
      moment().minutes() % 5 == 0 || moment().minutes() % 5 == 5
        ? moment(moment()).utcOffset(this.timezone).format()
        : moment(moment())
            .subtract(moment().minutes() % 5, 'minute')
            .seconds(0)
            .utcOffset(this.timezone)
            .format();
    let nodepoolName = this.queryParams.find(
      (item: Filter) => item.field == 'NodepoolName'
    );
    if (nodepoolName) {
      nodepoolName.value =
        this.nodePoolsSelected.length === this.nodePoolOptionList.length
          ? ''
          : JSON.stringify(this.nodePoolsSelected);
    }
    let group = this.queryParams.find((item: Filter) => item.field == 'group');
    if (group) {
      group.value = 'P';
    }

    this.metrics$ = this.deploymentId$.pipe(
      switchMap((val) => {
        return this.monitoringService.getMetricsByDeploymentId(
          val,
          this.queryParams
        );
      })
    );

    this.nodePoolOptionList$ = this.deploymentId$.pipe(
      switchMap((val) =>
        this.monitoringService.getMetricsByDeploymentId(val, this.queryParams)
      ),
      map((metrics) => {
        const nodePoolNames: string[] = metrics.values
          ?.map(
            (metric) =>
              metric.metric.metadata.find(
                (item) => item.field == 'nodepool_name'
              )?.value || ''
          )
          .filter((elem, index, self) => index === self.indexOf(elem));
        if (!nodePoolNames) {
          this.setCharts();
          return [];
        }
        return nodePoolNames.map(
          (nodePoolName: string) =>
            ({
              value: nodePoolName,
              label: nodePoolName
            }) as ListItem
        );
      }),
      tap((res) => {
        this.nodePoolOptionList = res.sort((a, b) =>
          a.label < b.label ? -1 : a.label > b.label ? 1 : 0
        );
        this.nodePoolsSelectedString = this.#getNodePoolsSelectedString(
          this.nodePoolOptionList.map((item) => item.label)
        );
      })
    );
    if (this.nodePoolOptionList) {
      this.setNodePoolOptionList();
    }
    if (group) {
      group.value = 'C';
    }

    let startDate = this.queryParams.find(
      (item: Filter) => item.field == 'StartDate'
    );
    if (startDate) {
      startDate.value = this.startDate;
    }
    let endDate = this.queryParams.find(
      (item: Filter) => item.field == 'EndDate'
    );
    if (endDate) {
      endDate.value = this.endDate;
    }

    this.handleUpdate();
    // this.setMetricsFlow();
  }

  setMetricsFlow(updateData = false) {
    if (updateData) {
      let interval = this.queryParams.find(
        (item: Filter) => item.field == 'Interval'
      );
      if (interval && interval.value && !this.sliderInterval) {
        this.changeTimeFrame(interval.value as string, true);
      }
    }
    this.setAlertMessage();
    this.metrics$
      ?.pipe(
        switchMap((metrics: MetricResponse) => {
          let group = this.queryParams.find(
            (item: Filter) => item.field == 'group'
          );
          if (group && (group.value as string) !== 'C') {
            metrics.values = metrics.values.filter((item) =>
              item.metric.metadata.filter(
                (value) =>
                  value.field == 'nodepool_name' &&
                  this.nodePoolsSelected.includes(value.value)
              )
            );
            return of(metrics);
            //  from(metrics).pipe(
            //   filter((metric: Metric) =>
            //     metric.metric.metadata.some(
            //       (prop) =>
            //         prop.field === 'nodepool_name' &&
            //         this.nodePoolsSelected.includes(prop.value)
            //     )
            //   ),
            //   toArray()
            // );
          } else {
            return of(metrics);
          }
        }),
        tap((metrics: MetricResponse) => (this.metrics = metrics.values)),
        tap(() => this.setCharts())
      )
      .subscribe(() => this.handleUpdate());
  }

  setNodePoolOptionList() {
    this.nodePoolOptionList$
      ?.pipe(tap(() => this.setNodePoolChipList()))
      .subscribe();
  }

  setNodePoolChipList() {
    this.nodePoolsSelected = this.nodePoolOptionList.map(
      (nodePool) => nodePool.value as string
    );
    this.nodePoolsSelected.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    let nodepoolName = this.queryParams.find(
      (item: Filter) => item.field == 'NodepoolName'
    );
    if (nodepoolName) {
      nodepoolName.value = JSON.stringify(this.nodePoolsSelected);
    } else {
      this.queryParams.push({
        field: 'NodepoolName',
        value: JSON.stringify(this.nodePoolsSelected)
      });
    }
    //    this.queryParams = {...this.queryParams, "NodepoolName": JSON.stringify(this.nodePoolsSelected)};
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
    return this.chartsfilterDefault.some((chartOption) => {
      return chartOption.value === option ? chartOption.checked : false;
    });
  }

  setResourceType(value: unknown) {
    this.selectedResourceType = value as ResourceType;
    let group = this.queryParams.find((item: Filter) => item.field == 'group');
    if (group) {
      group.value = value as ResourceType;
    }
    this.queryParams = structuredClone(this.queryParams);
    //this.queryParams = {...this.queryParams, "Group": value as ResourceType}
    this.setMetricsFlow();
  }

  setAlertMessage() {
    switch (this.selectedResourceType) {
      case 'C':
        this.alertMessage = this.translocoService.translate(
          `MONITORING_FILE.MONITORING.CHARTS.ALERT.CLUSTER`
        );
        break;
      case 'P':
        this.alertMessage = this.translocoService.translate(
          `MONITORING_FILE.MONITORING.CHARTS.ALERT.NODEPOOLS`
        );
        break;
      case 'N':
        this.alertMessage = this.translocoService.translate(
          `MONITORING_FILE.MONITORING.CHARTS.ALERT.NODES`
        );
        break;
      default:
        this.alertMessage = this.translocoService.translate(
          `MONITORING_FILE.MONITORING.CHARTS.ALERT.CLUSTER`
        );
        break;
    }
  }

  changeTimeFrame(timeFrame: string, updateData = false) {
    if (timeFrame) {
      this.disableLeftArrow = false;
      this.disableRightArrow = true;
      this.sliderInterval = false;
      this.showPeriodChip = false;
      let interval = this.queryParams.find(
        (item: Filter) => item.field == 'Interval'
      );
      if (interval) {
        interval.value = timeFrame;
      }
      switch (timeFrame) {
        case 'H': {
          this.startDate =
            moment().minutes() % 5 == 0 || moment().minutes() % 5 == 5
              ? moment()
                  .subtract(1, 'hour')
                  .utcOffset(this.timezone)
                  .seconds(0)
                  .format()
              : moment()
                  .subtract(1, 'hour')
                  .subtract(moment().minutes() % 5, 'minute')
                  .seconds(0)
                  .utcOffset(this.timezone)
                  .format();
          this.endDate =
            moment().minutes() % 5 == 0 || moment().minutes() % 5 == 5
              ? moment().utcOffset(this.timezone).seconds(0).format()
              : moment()
                  .subtract(moment().minutes() % 5, 'minute')
                  .seconds(0)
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
      //this.queryParams = {...this.queryParams, "Interval": timeFrame, "StartDate": '', "EndDate": ''};
      // this.startDate = '';
      // this.endDate = '';
      let startDate = this.queryParams.find(
        (item: Filter) => item.field == 'StartDate'
      );
      if (startDate) {
        startDate.value = this.startDate;
      }
      let endDate = this.queryParams.find(
        (item: Filter) => item.field == 'EndDate'
      );
      if (endDate) {
        endDate.value = this.endDate;
      }
      this.startDateCalendar = '';
      this.endDateCalendar = '';
      this.timeFrameOrPeriodFormatter = timeFrame;
      this.queryParams = structuredClone(this.queryParams);
      //if(!updateData)
      this.setMetricsFlow();
    }
  }

  changePeriod(calendarDates: CalendarRange) {
    const {from, to} = calendarDates as CalendarDates;
    this.startDate = from;
    this.endDate = to;
    this.startDateCalendar = from;
    this.endDateCalendar = to;
    const endDate = moment(to, 'DD/MM/YYYY').utc(true);
    const startDate = moment(from, 'DD/MM/YYYY').utc(true);
    const days = endDate.diff(startDate, 'days');
    this.timeFrameOrPeriodFormatter = days === 0 ? 'D' : 'WMP';
    let interval = this.queryParams.find(
      (item: Filter) => item.field == 'Interval'
    );
    if (interval) {
      interval.value = '';
    }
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
        .utcOffset(this.timezone)
        .format();
    this.disableLeftArrow = true;
    this.disableRightArrow = true;
    this.sliderInterval = false;
    this.showPeriodChip = true;
    this.periodChipText =
      this.translocoService.translate(
        'MONITORING_FILE.MONITORING.CHIPS.INTERVAL'
      ) +
      moment(startDateParam?.value as string, 'YYYY-MM-DD').format(
        'DD/MM/YYYY'
      ) +
      '-' +
      moment(endDateParam?.value as string, 'YYYY-MM-DD').format('DD/MM/YYYY');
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
    this.setMetricsFlow();
  }

  handleUpdate() {
    this.updateDateString = moment().format('DD/MM/YYYY - HH:mm:ss');
  }

  #getNodePoolsSelectedString(nodePoolsSelected: string[]) {
    return nodePoolsSelected.reduce(
      (accumulator, current, index, nodePoolsList) => {
        if (index === nodePoolsList.length - 1) {
          // If it's the last element, just append it
          return accumulator + current;
        } else {
          // Otherwise, concatenate with ', '
          return accumulator + current + ', ';
        }
      },
      ''
    );
  }

  removeChipFlow(nodePoolToUncheck: string) {
    this.nodePoolsSelected.splice(
      this.nodePoolsSelected.indexOf(nodePoolToUncheck),
      1
    );
    let nodepoolName = this.queryParams.find(
      (item: Filter) => item.field == 'NodepoolName'
    );
    if (nodepoolName) {
      nodepoolName.value = JSON.stringify(this.nodePoolsSelected);
    }
    //this.queryParams = {...this.queryParams, "NodepoolName": JSON.stringify(this.nodePoolsSelected)};
    this.nodePoolOptionList = structuredClone(this.nodePoolOptionList);
    this.nodePoolsSelectedString = this.#getNodePoolsSelectedString(
      this.nodePoolsSelected
    );
  }

  /**
   * handleTimeButton - handle the config settled in button group for the typelapse
   */
  applyChartFiltersChanges(btnTrigger: HTMLElement) {
    this.chartsfilterSelected = structuredClone(this.chartsfilterDefault);
    this.setCharts();
    btnTrigger.click();
  }

  nodePoolsSelectionChange(event: string[]) {
    this.nodePoolsSelected = event;
    let nodepoolName = this.queryParams.find(
      (item: Filter) => item.field == 'NodepoolName'
    );
    if (nodepoolName) {
      nodepoolName.value = JSON.stringify(this.nodePoolsSelected);
    }
    //this.queryParams = {...this.queryParams, "NodepoolName": JSON.stringify(this.nodePoolsSelected)};
    this.nodePoolsSelectedString = this.#getNodePoolsSelectedString(
      this.nodePoolsSelected
    );
    this.setMetricsFlow();
  }

  applyChartFiltersReset(btnTrigger: HTMLElement) {
    this.chartsfilterDefault = structuredClone(chartsfilterDefault);
    this.chartsfilterSelected = structuredClone(this.chartsfilterDefault);
    this.setCharts();
    btnTrigger.click();
  }

  //TODO improve readbility
  setCharts() {
    let DTOS: ChartDataWrapper[] = [];
    const mapMetric = (metric: Metric, metricType: any) => {
      return {
        label: this.getLegendLabelByGroup(metric, metricType),
        data: metric.data.map(({time, measure}) => ({
          x: time,
          y: measure === '-1' ? null : measure
        }))
      } as ChartDataWithLabel;
    };
    let group = this.queryParams.find((item: Filter) => item.field == 'group');
    if (group && group.value === 'N') {
      let scale = false;
      this.chartsfilterSelected
        .filter((chartFilter: ChartFilter) => chartFilter.checked)
        .forEach((chartFilter: ChartFilter) => {
          const metricType = chartFilter.value;
          let yAxisUnit = this.getYaxisUnit(metricType.toUpperCase());
          // check if the api response contains the metric dats linked to the chart type filter selection
          this.nodePoolsSelected.forEach((nodePoolName) => {
            const datasets: ChartDataWithLabel[] = this.metrics
              .filter((metric) =>
                metric.metric.name.toLowerCase().includes(metricType)
              )
              .filter((metric) => {
                return metric.metric.metadata.find(
                  (item) => item.field == 'nodepool_name'
                )
                  ? metric.metric.metadata.find(
                      (item) => item.field == 'nodepool_name'
                    )?.value === nodePoolName
                  : false;
              })
              .map(mapMetric, metricType);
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
            if (metricType.toUpperCase() == 'CPU') {
              scale = true;
            }
            DTOS.push({nodePoolName, metricType, datasets, scale, yAxisUnit});
          });
          //if nodePoolsSelected = 0
          if (!DTOS.length) {
            this.chartsfilterDefault.forEach(({value}) =>
              DTOS.push({metricType: value, datasets: []})
            );
          }
        });
    } else {
      let scale = false;
      DTOS = this.chartsfilterSelected
        .filter((chartFilter: ChartFilter) => chartFilter.checked)
        .map((chartFilter: ChartFilter) => {
          const metricType = chartFilter.value;
          let yAxisUnit = this.getYaxisUnit(metricType.toUpperCase());
          // check if the api response contains the metric dats linked to the chart type filter selection
          const datasets: ChartDataWithLabel[] = this.metrics
            ? this.metrics
                .filter((metric) =>
                  metric.metric.name
                    .toLowerCase()
                    .includes(this.getMetricType(metricType).toLowerCase())
                )
                .map(
                  (metric: Metric) =>
                    ({
                      label: this.getLegendLabelByGroup(metric, metricType),
                      data: metric.data.map(({time, measure}) => ({
                        x: time,
                        y:
                          measure === '-1'
                            ? null
                            : metric.metric.name ==
                                'Aruba.CloudMonitoring.Memory.Average'
                              ? (
                                  (measure as unknown as number) / 7813000
                                ).toString()
                              : measure
                      }))
                    }) as ChartDataWithLabel
                )
            : [];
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
          if (metricType.toUpperCase() == 'CPU') {
            scale = true;
          } else {
            scale = false;
          }
          return {metricType, datasets, yAxisUnit, scale, maxValue};
        });
    }
    this.lineStyle(DTOS);
    this.filteredChartsDataWrapper = DTOS;
  }

  getYaxisUnit(metricType: string) {
    switch (metricType.toUpperCase()) {
      case 'CPU':
        return this.translocoService.translate(
          'MONITORING_FILE.MONITORING.CHART.METRIC.CPU'
        );
        break;
      case 'MEMORY':
        return this.translocoService.translate(
          'MONITORING_FILE.MONITORING.CHART.METRIC.MEMORY'
        );
        break;
      case 'NET':
        return this.translocoService.translate(
          'MONITORING_FILE.MONITORING.CHART.METRIC.NET'
        );
        break;
      case 'DISK':
        return this.translocoService.translate(
          'MONITORING_FILE.MONITORING.CHART.METRIC.DISK'
        );
        break;
      default:
        return '';
        break;
    }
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
        if (tmpIncoming) {
          tmpIncoming.forEach((elem, i) => {
            elem.borderColor = this.chartBorderColor[i % 7];
            //            elem.backgroundColor = this.chartBorderColor[i%7]
            elem.backgroundColor = this.chartBackgroundColor[i % 7];
          });
          let tmpOutgoing = item.datasets.filter((element) =>
            element.label.includes(
              this.translocoService.translate(
                'OBSERVABILITY_FILE.CHART.METRIC.' + metricName.second
              )
            )
          );
          if (tmpOutgoing) {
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

  getMetricType(value: any) {
    switch (value) {
      case 'cpu':
      case 'memory':
        return value + '.Average';
        break;
        return value + '.Average';
        break;
      case 'net':
        return value;
        break;
      case 'disk':
        return value + '.Bytes';
        break;
      default:
        return '';
    }
  }

  #getTranslated = (metric: Metric, value: string, group: string) => {
    if (group === 'C') {
      return (
        this.translocoService.translate(
          'MONITORING_FILE.MONITORING.CHART.' + value
        ) +
        ' ' +
        metric.metric.referenceName
      );
    } else if (group === 'P') {
      const nodepoolName =
        metric.metric.metadata.find((item) => item.field === 'nodepool_name')
          ?.value || 'nodepoolName';
      return (
        this.translocoService.translate(
          'MONITORING_FILE.MONITORING.CHART.' + value
        ) +
        ' ' +
        nodepoolName
      );
    } else {
      const nodeName =
        metric.metric.metadata.find((item) => item.field === 'node_name')
          ?.value || 'node_name';
      return (
        this.translocoService.translate(
          'MONITORING_FILE.MONITORING.CHART.' + value
        ) +
        ' ' +
        nodeName
      );
    }
  };

  getLegendLabelByGroup(metric: Metric, metricType: any) {
    if (!this.resourceType[metricType])
      this.resourceType[metricType] = metric.metric.name;
    // let resource = this.queryParams.find(
    //   (item: Filter) => item.field == 'Resource'
    // );
    // if (resource) {
    //   resource.value = metric.metric.name;
    // } else {
    //   this.queryParams.push({
    //     field: 'Resource',
    //     value: metric.metric.name
    //   });
    // }
    let group = this.queryParams.find((item: Filter) => item.field == 'group');
    switch (metric.metric.name) {
      case 'Aruba.CloudMonitoring.CPU.Average':
      case 'Aruba.CloudMonitoring.Memory.Average':
        if (group && group.value === 'C') {
          return metric.metric.referenceName;
        } else if (group && group.value === 'P') {
          return metric.metric.metadata.find(
            (item) => item.field === 'nodepool_name'
          )?.value;
        } else {
          return metric.metric.metadata.find(
            (item) => item.field === 'node_name'
          )?.value;
        }
      case 'Aruba.CloudMonitoring.Net.Incoming':
        return this.#getTranslated(metric, 'INCOMING', group?.value as string);
      case 'Aruba.CloudMonitoring.Net.Outgoing':
        return this.#getTranslated(metric, 'OUTGOING', group?.value as string);
      case 'Aruba.CloudMonitoring.Disk.Bytes.Read':
        return this.#getTranslated(metric, 'READ', group?.value as string);
      case 'Aruba.CloudMonitoring.Disk.Bytes.Write':
        return this.#getTranslated(metric, 'WRITE', group?.value as string);
      default:
        return '';
    }
  }

  // exportChart(queryParams: Filter[]) {
  //   // this.observabilityService.getExportChartByDeploymentId(this.secondSelectSelected, queryParams, this.dataSource, this.startDate, this.endDate)
  // }
  exportChart(queryParams: Filter[]) {
    let metricType = this.queryParams.find(
      (item: Filter) => item.field == 'metricType'
    );
    if (metricType) {
      this.queryParams.splice(this.queryParams.indexOf(metricType), 1);

      let resource = this.queryParams.find(
        (item: Filter) => item.field == 'Resource'
      );
      if (resource) {
        resource.value = this.resourceType[metricType.value as string];
      } else {
        this.queryParams.push({
          field: 'Resource',
          value: this.resourceType[metricType.value as string]
        });
      }
    }
    this.deploymentId$
      ?.pipe(
        tap((deploymentId) =>
          this.monitoringService.getExportChartByDeploymentId(
            this.nodePoolsSelectedString,
            deploymentId,
            queryParams,
            'observability',
            this.startDate,
            this.endDate
          )
        ),
        takeUntil(this.destroyed$)
      )
      .subscribe();
  }

  ngOnDestroy(): void {
    this.destroyed$.next(null);
    this.destroyed$.complete();
  }

  protected readonly JSON = JSON;
}
