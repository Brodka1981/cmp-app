import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  HostBinding,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {ListItem} from 'libs/shared-lib/src/lib/models/components.models';
import * as moment from 'moment';
import {Subscription} from 'rxjs';
import {TranslocoObjectPipe} from '../../../../core/pipe/transloco-object.pipe';
import {
  ChartDataWrapper,
  CmpChartConfiguration,
  CmpChartDataLabelType,
  DataMode,
  DateFrameFormatter,
  DownloadType,
  ExportChartEventData,
  Filter,
  MetricSelectEventData
} from '../../../../models/chart/chart.models';
import {CmpSelectBoxComponent} from '../../forms/select-box/select-box.component';
import {CmpChartCardComponent} from '../chart-card/chart-card.component';
import {CmpChartComponent} from '../chart.component';

@Component({
  selector: 'cmp-chart-card-extended',
  templateUrl: './cmp-chart-card-extended.component.html',
  styleUrls: ['./cmp-chart-card-extended.component.scss'],
  imports: [
    CmpSelectBoxComponent,
    FormsModule,
    RxReactiveFormsModule,
    CmpChartComponent,
    TranslocoModule,
    TranslocoObjectPipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpChartCardExtendedComponent
  extends CmpChartCardComponent
  implements OnChanges, OnInit, OnDestroy
{
  //Have to change the class of the host to col-X to be effective.
  @HostBinding('class') class = 'col-4';
  //Used to override the default class on the host. this overrides the initial col-4
  @Input() defaultClass?: string;

  @Input() timeFrameOrPeriod: string = '';
  @Input() sliderInterval?: boolean = false;
  @Input() timeFrameOrPeriodFormatter!: DateFrameFormatter;
  @Input() chartDataWrapper!: ChartDataWrapper;
  @Input() index = 0;
  @Input() metricOptions: boolean = false;
  @Input() metricOptionsList?: any;
  @Input() dataSource: string = '';
  @Input() callback: boolean = false;

  @Input() queryParams: Filter[] = [];
  cardTitle = '';
  @Input() selectedOption: unknown = null;

  _subscriptions: Subscription[] = [];
  timezone = -(new Date().getTimezoneOffset() / 60);

  @Output() submitMetric = new EventEmitter<MetricSelectEventData>();

  ngOnChanges(changes: SimpleChanges) {
    if (changes['chartDataWrapper']) {
      this.class = this.chartDataWrapper.cardSize
        ? this.chartDataWrapper.cardSize
        : this.class;
      if (this.chartDataWrapper.cardSize) {
        let tmpSize = this.sizeRadioOptions.find(
          (elem) => this.chartDataWrapper.cardSize?.includes(elem.value)
        );
        if (tmpSize) {
          this.sizeRadioOptions.map((item) => (item.checked = false));
          tmpSize.checked = true;
        }
      }
      this.setChart();
    }
  }

  override ngOnInit(): void {
    if (this.defaultClass) this.class = this.defaultClass;
    this.chartDataWrapper.cardSize = this.class;
    this.cardTitle = this.translocoService.translate(
      `${
        this.cardConfig.title
      }${this.chartDataWrapper.metricType.toUpperCase()}`
    );
    this._subscriptions.push(
      this.eventBusService.exportAllCharts.subscribe((data) => {
        const exportChartEvent: ExportChartEventData =
          this.getExportChartEventData(data.exportType);
        this.eventBusService.exportChart.next(exportChartEvent);
      })
    );
    this._subscriptions.push(
      this.eventBusService.exportAllDataChart.subscribe((event) => {
        if (event)
          this.exportData.emit({
            type: event,
            chartDataWrapper: this
          });
      })
    );
    // if (this.cardConfig.selectOptionsList && this.metricOptions)
    //   this.selectedOption = this.cardConfig.selectOptionsList[0].value
  }

  override sizeChange(event: any) {
    if (event.detail.selectedInputs.length) {
      this.class = 'col-' + event.detail.selectedInputs[0]?.value;
      this.chartDataWrapper.cardSize = this.class;
    }
    this.toggleMenu();
  }

  override toggleInfoModal(event: any) {
    if (event.target.localName === 'aru-card') {
      this.modalService.openInfo({
        header: `${this.cardConfig.modalInfoHeader}`,
        text: `${
          this.cardConfig.modalInfoText
        }${this.chartDataWrapper.metricType.toUpperCase()}`,
        title: `${
          this.cardConfig.modalInfoTitle
        }${this.chartDataWrapper.metricType.toUpperCase()}_TITLE`
      });
    }
  }

  override getExportChartEventData(
    downloadType: DownloadType
  ): ExportChartEventData {
    return {
      id: <string>this.chartId,
      exportType: downloadType,
      title:
        this.cardConfig.title + this.chartDataWrapper.metricType.toUpperCase(),
      subtitle:
        this.selectedOption && this.metricOptions
          ? this.metricOptionsList[this.chartDataWrapper.metricType][
              this.dataSource
            ]?.filter((item: ListItem) => item.value == this.selectedOption)[0]
              ?.label
          : ''
    };
  }

  override handleFullScreen() {
    let subTitle =
      this.selectedOption && this.metricOptions
        ? this.metricOptionsList[this.chartDataWrapper.metricType][
            this.dataSource
          ]?.filter((item: ListItem) => item.value == this.selectedOption)[0]
            ?.label
        : '';
    this.chartService.fullscreen(
      this.translocoService.translate(
        this.cardConfig.title + this.chartDataWrapper.metricType.toUpperCase()
      ),
      this.chartConfig,
      subTitle,
      this.headerTemplate
    );
  }

  setChart() {
    let startDate = this.queryParams.find(
      (item: Filter) => item.field == 'StartDate'
    )?.value;
    let endDate = this.queryParams.find(
      (item: Filter) => item.field == 'EndDate'
    )?.value;
    const getXDataLabelType = (): CmpChartDataLabelType => {
      if (
        startDate &&
        (startDate as string).length &&
        endDate &&
        (endDate as string).length &&
        this.timeFrameOrPeriodFormatter === 'D'
      ) {
        return 'timeForDayPeriod';
      } else {
        return this.timeFrameOrPeriodFormatter === 'WMP' ? 'date' : 'time';
      }
    };

    let mode: DataMode = 'noData';
    if (
      this.chartDataWrapper.datasets.some((dataset) =>
        dataset.data.some((point) => point.y !== null)
      )
    ) {
      mode = 'default';
    }

    this.chartConfig = this.callback
      ? {
          ...this.chartConfig,
          intervalButtons: this.timeFrameOrPeriod, //startDate + '/' + endDate,
          intervalRange: {from: startDate, to: endDate}, //startDate + '/' + endDate,
          sliderInterval: this.sliderInterval,
          type: 'line',
          xTitle: this.getXAxisLabel(),
          yTitle: this.getYAxisLabel(),
          xDataLabelType: getXDataLabelType(),
          data: this.chartDataWrapper.datasets,
          dataMode: mode,
          scale: this.chartDataWrapper.scale,
          maxValue: this.chartDataWrapper.maxValue
        }
      : {
          ...new CmpChartConfiguration(),
          intervalButtons: this.timeFrameOrPeriod, //startDate + '/' + endDate,
          intervalRange: {from: startDate, to: endDate}, //startDate + '/' + endDate,
          sliderInterval: this.sliderInterval,
          type: 'line',
          xTitle: this.getXAxisLabel(),
          yTitle: this.getYAxisLabel(),
          xDataLabelType: getXDataLabelType(),
          data: this.chartDataWrapper.datasets,
          dataMode: mode,
          scale: this.chartDataWrapper.scale,
          maxValue: this.chartDataWrapper.maxValue
        };
  }

  getYAxisLabel(): string {
    if (this.chartDataWrapper.yAxisUnit) return this.chartDataWrapper.yAxisUnit;
    switch (this.chartDataWrapper.metricType) {
      case 'cpu': {
        return '%';
      }
      case 'memory': {
        return 'GB';
      }
      case 'net': {
        return 'kB/s';
      }
      case 'disk':
      default: {
        return 'kB/s';
      }
    }
  }

  getXAxisLabel(): any {
    let startDate = this.queryParams.find(
      (item: Filter) => item.field == 'StartDate'
    )?.value;
    let endDate = this.queryParams.find(
      (item: Filter) => item.field == 'EndDate'
    )?.value;
    let title: any;
    switch (this.timeFrameOrPeriod) {
      case 'H':
      default: {
        title = {
          suffix: moment(startDate as string)
            .hour(0)
            .minute(0)
            .second(0)
            .millisecond(0)
            .isSame(
              moment(endDate as string)
                .hour(0)
                .minute(0)
                .second(0)
                .millisecond(0)
            )
            ? ' (' + moment(startDate as string).format('DD-MM-YYYY') + ')'
            : '(' +
              moment(startDate as string).format('DD-MM-YYYY') +
              ' / ' +
              moment(endDate as string).format('DD-MM-YYYY') +
              ')',
          title: 'MONITORING_FILE.MONITORING.FILTERS.TIME.CHART.HOUR'
        };
        return title;
      }
      case 'D': {
        title = {
          suffix: moment(startDate as string)
            .hour(0)
            .minute(0)
            .second(0)
            .millisecond(0)
            .isSame(
              moment(endDate as string)
                .hour(0)
                .minute(0)
                .second(0)
                .millisecond(0)
            )
            ? ' (' + moment(startDate as string).format('DD-MM-YYYY') + ')'
            : '(' +
              moment(startDate as string).format('DD-MM-YYYY') +
              ' / ' +
              moment(endDate as string).format('DD-MM-YYYY') +
              ')',
          title: 'MONITORING_FILE.MONITORING.FILTERS.TIME.CHART.DAY'
        };
        return title;
      }
      case 'W': {
        return 'MONITORING_FILE.MONITORING.FILTERS.TIME.CHART.WEEK';
      }
      case 'M': {
        return 'MONITORING_FILE.MONITORING.FILTERS.TIME.CHART.MONTH';
      }
      // default: {
      //   return '';
      // }
    }
  }

  selectMetric(event: unknown) {
    this.submitMetric.emit({
      metric_selected: event,
      cardTitle: this.chartDataWrapper.metricType,
      cardSize: this.class
    });
  }

  ngOnDestroy(): void {
    while (this._subscriptions.length > 0) {
      this._subscriptions[0].unsubscribe();
      this._subscriptions.splice(0, 1);
    }
  }
}
