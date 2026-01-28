import {NgClass} from '@angular/common';
import {
  AfterViewInit,
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectionStrategy,
  Component,
  Input,
  OnDestroy,
  OnInit,
  TemplateRef,
  inject
} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {Chart, registerables} from 'chart.js';
import {saveAs} from 'file-saver';
import * as moment from 'moment';
import {Subscription, filter} from 'rxjs';
import {
  ChartTitle,
  CmpChartConfiguration,
  CmpChartDataLabelType,
  ExportAllChartsEventData,
  ExportChartEventData
} from '../../../models/chart/chart.models';
import {ChartService} from '../../../services/chart-service/chart.service';
import {EventBusService} from '../../../services/event-bus/event-bus.service';
import {LanguagesService} from '../../../services/languages/languages.service';
import {DatetimeUtils} from '../../../utils/datetime.utils';

Chart.register(...registerables);

@Component({
  selector: 'cmp-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss'],
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpChartComponent implements OnInit, AfterViewInit, OnDestroy {
  private _languagesService = inject(LanguagesService);
  private _chartService = inject(ChartService);
  private _translocoService = inject(TranslocoService);
  private _eventBusService = inject(EventBusService);

  @Input('headerTemplate') headerTemplate!: TemplateRef<any>;
  private _chart: Chart;
  private _config: CmpChartConfiguration;
  private _translators = new Map<
    CmpChartDataLabelType,
    (value: any) => string
  >();
  private _subscriptions: Subscription[] = [];
  public firstAccess = true;
  public exporting: boolean = false;
  @Input() chartId: string;
  @Input() currency: string;
  @Input() chartTitle: string;

  @Input()
  public get config() {
    return this._config;
  }

  public set config(value: CmpChartConfiguration) {
    this._config = value;
    this.createChart();
  }

  constructor() {
    this._translators.set('string', this.stringTranslator);
    this._translators.set('date', this.dateTranslator);
    this._translators.set('datetime', this.dateTimeTranslator);
    this._translators.set('time', this.timeTranslator);
    this._translators.set(
      'timeForDayPeriod',
      this.singleDayForPeriodTranslator
    );
    this._translators.set('translate', this.translocoTranslator);
  }

  ngOnInit(): void {
    this._languagesService.currentLangSubject$.subscribe(() => {
      //Creazione chart e creazioen chart al cambio lingua
      //Skippo la creazione se al primo accesso
      if (!this.firstAccess) {
        this.createChart();
      }
      this.firstAccess = false;
    });

    // this._subscriptions.push(this._eventBusService.exportAllCharts.subscribe(value => {
    //   this.export(value);
    // }));

    this._subscriptions.push(
      this._eventBusService.exportChart
        .pipe(filter((f: ExportChartEventData) => f.id == this.chartId))
        .subscribe((value) => {
          this.export(value);
        })
    );
  }

  private export = (value: ExportAllChartsEventData): void => {
    if (!this._chart) {
      return;
    }
    switch (value.exportType) {
      case 'JPG':
      case 'PNG':
        this.exporting = true;
        if (value.title) {
          if (!(<any>this._chart).config.options.plugins.title) {
            (<any>this._chart).config.options.plugins.title = {};
          }
          if (value.subtitle) {
            if (!(<any>this._chart).config.options.plugins.subtitle) {
              (<any>this._chart).config.options.plugins.subtitle = {};
            }
            (<any>this._chart).config.options.plugins.subtitle.text =
              this._translocoService.translateObject(value.subtitle);
            (<any>this._chart).config.options.plugins.subtitle.display = true;
          }
          (<any>this._chart).config.options.plugins.title.text =
            this._translocoService.translateObject(value.title);
          (<any>this._chart).config.options.plugins.title.display = true;
          (<any>this._chart).config.options.plugins.tooltip.enabled = false;
          this._chart.update();
        }

        let imageFileName = '';
        if (value.title) {
          imageFileName =
            this._translocoService.translate(value.title).replaceAll(' ', '_') +
            '_';
        }
        if (value.subtitle) {
          imageFileName +=
            this._translocoService
              .translate(value.subtitle)
              .replaceAll(' ', '_') + '_';
        }
        imageFileName = `${imageFileName}${moment().format(
          'YYYYMMDDHHmmss'
        )}.${value.exportType.toLowerCase()}`;
        setTimeout(() => {
          const img = this._chart.toBase64Image(
            'image/' + (value.exportType == 'JPG' ? 'jpeg' : 'png'),
            1
          );
          saveAs(img, imageFileName);
          if (value.title) {
            (<any>this._chart).config.options.plugins.title.display = false;
            if (value.subtitle) {
              (<any>this._chart).config.options.plugins.subtitle.display =
                false;
            }
            (<any>this._chart).config.options.plugins.tooltip.enabled = true;
            this._chart.update();
          }
          this.exporting = false;
        }, 600);
        break;
      default:
        break;
    }
  };

  private createChart = (): void => {
    if (!this.config) {
      return;
    }

    //Get the configuration by chart type
    const config = this._chartService.getChartConfiguration(
      this.config,
      this._languagesService.currentLangCode
    );

    //Mode
    const mode = (this.config.dataMode || 'default') == 'default';
    config.options.scales['y'].ticks.display = mode;
    config.options.scales['y'].grid.display = mode;
    config.options.scales['y'].beginAtZero = mode; //
    config.options.scales['x'].grid.display =
      mode && !(this.config.type == 'bar'); //
    config.options.plugins.legend.display = mode;

    //Dataset manipulation
    config.data.datasets = [...JSON.parse(JSON.stringify(this.config.data))];
    const translator =
      this._translators.get(this.config.xDataLabelType || 'string') ||
      this.stringTranslator;
    if (config.data.datasets.length) {
      for (let i = 0; i < config.data.datasets.length; i++) {
        let x = 0;
        let start = moment(
          config.options.scales['x'].minDate,
          'DD/MM/YYYY HH:mm'
        );
        let datasetTmp = structuredClone(config.data.datasets[i]);
        config.data.datasets[i].data = [];
        while (
          moment(config.options.scales['x'].maxDate, 'DD/MM/YYYY HH:mm').diff(
            start
          ) >= 0
        ) {
          // for (let x = 0; config.options.scales['x'].startDate.diff(config.options.scales['x'].endDate) >= 0; x++) {
          let tmp = datasetTmp.data.find(
            (item: {x: string; y: string}) =>
              translator(item.x) == translator(start)
          );
          config.data.datasets[i].data.push({
            x: translator(start),
            y: tmp ? +tmp.y : null
          });
          //config.data.datasets[i].data[x].x = translator(start);
          start.add(
            config.options.scales['x'].ticks.stepSize == 'minute' ? 5 : 1,
            config.options.scales['x'].ticks.stepSize
          );
          x++;
        }
      }
    } else {
      config.data.datasets.push({data: [], label: ''});
      let x = 0;
      let start = moment(
        config.options.scales['x'].minDate,
        'DD/MM/YYYY HH:mm'
      );
      while (
        moment(config.options.scales['x'].maxDate, 'DD/MM/YYYY HH:mm').diff(
          start
        ) >= 0
      ) {
        // for (let x = 0; config.options.scales['x'].startDate.diff(config.options.scales['x'].endDate) >= 0; x++) {
        config.data.datasets[0].data.push({x: translator(start), y: null});
        //config.data.datasets[i].data[x].x = translator(start);
        start.add(
          config.options.scales['x'].ticks.stepSize == 'minute' ? 5 : 1,
          config.options.scales['x'].ticks.stepSize
        );
        x++;
      }
    }
    // for (let i = 0; i < config.data.datasets.length; i++) {
    //   for (let x = 0; x < config.data.datasets[i].data.length; x++) {
    //     config.data.datasets[i].data[x].y = +config.data.datasets[i].data[x].y;
    //     config.data.datasets[i].data[x].x = translator(config.data.datasets[i].data[x].x);
    //   }
    // }

    //Titles translation
    config.options.scales.x.title.text = this.setTitle(
      config.options.scales.x.title.text,
      this.config.xTitle
    );
    config.options.scales.y.title.text = this.setTitle(
      config.options.scales.y.title.text,
      this.config.yTitle
    );

    //Chart creation

    const ctx: any = document.getElementById(this.chartId);
    if (ctx) {
      this.destroy();
      this._chart = new Chart(ctx, config);
    }
  };

  private setTitle = (text: string, title?: ChartTitle | string): string => {
    if (!text) {
      return '';
    }
    if (typeof title == 'string') {
      return this._translocoService.translate(text);
    } else {
      const chartTitle = <ChartTitle>title;
      return `${chartTitle?.prefix || ''} ${this._translocoService.translate(
        text
      )} ${chartTitle?.suffix || ''}`.trim();
    }
  };

  private destroy(): void {
    //Destory if already created
    if (this._chart) {
      this._chart.destroy();
    }
  }

  //Translators
  private dateTranslator = (value: any): string => {
    if (value != null) {
      return DatetimeUtils.toDate(value);
    }
    return value;
  };

  private dateTimeTranslator = (value: any): string => {
    if (value != null) {
      return DatetimeUtils.toDateTime(value);
    }
    return value;
  };

  private timeTranslator = (value: any): string => {
    if (value != null) {
      return DatetimeUtils.toShortTime(value);
    }
    return value;
  };

  private singleDayForPeriodTranslator = (value: any): string => {
    if (value != null) {
      return DatetimeUtils.toShortTime(value, true);
    }
    return value;
  };

  private stringTranslator = (value: any): string => {
    return value;
  };

  private translocoTranslator = (value: any): string => {
    if (value != null) {
      return this._translocoService.translate(value);
    }
    return value;
  };

  ngAfterViewInit(): void {
    this.createChart();
  }

  ngOnDestroy(): void {
    this.destroy();
    while (this._subscriptions.length > 0) {
      this._subscriptions[0].unsubscribe();
      this._subscriptions.splice(0, 1);
    }
  }
}
