import {Injectable, TemplateRef, inject} from '@angular/core';
import {ActiveElement, Chart, ChartConfiguration, LegendItem} from 'chart.js';
import {
  ChartTitle,
  CmpChartConfiguration,
  CmpChartDataLabelType
} from '../../models/chart/chart.models';
import {formatNumber} from '@angular/common';
import {TranslocoService} from '@ngneat/transloco';
import {DatetimeUtils} from '../../utils/datetime.utils';
import {Overlay} from '@angular/cdk/overlay';
import {ComponentPortal} from '@angular/cdk/portal';
import {CmpChartFullscreenComponent} from '../../components/cmp/chart/chart-fullscreen/chart-fullscreen.component';
import {EventBusService} from '../event-bus/event-bus.service';
import {ChartEvent} from 'chart.js/dist/core/core.plugins';
import * as moment from 'moment';
import {Legend} from 'chart.js/dist';

@Injectable({
  providedIn: 'root'
})
export class ChartService {
  private _translocoService = inject(TranslocoService);
  private _overlay = inject(Overlay);
  private _eventBusService = inject(EventBusService);

  private _translators = new Map<
    CmpChartDataLabelType,
    (value: any) => string
  >();
  startDate: any;
  endDate: any;
  interval: string | null;

  constructor() {
    this._translators.set('string', this.stringTranslator);
    this._translators.set('date', this.dateTranslator);
    this._translators.set('datetime', this.dateTimeTranslator);
    this._translators.set('time', this.timeTranslator);
    this._translators.set('translate', this.translocoTranslator);
  }

  public fullscreen = (
    title: string,
    config: CmpChartConfiguration,
    subtitle: string = '',
    headerTemplate?: TemplateRef<any>
  ): void => {
    const overlayRef = this._overlay.create({
      scrollStrategy: this._overlay.scrollStrategies.block(),
      positionStrategy: this._overlay
        .position()
        .global()
        .centerHorizontally()
        .centerVertically(),
      hasBackdrop: true
    });
    const componentRef = overlayRef.attach(
      new ComponentPortal(CmpChartFullscreenComponent)
    );
    componentRef.instance.data = {
      config: config,
      headerTemplate: headerTemplate,
      headerTitle: title,
      headerSubTitle: subtitle,
      overlayRef: overlayRef
    };
  };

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
      return DatetimeUtils.toTime(value);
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

  public getChartConfiguration = (
    configuration: CmpChartConfiguration,
    culture: string
  ): ChartConfiguration<any, any, any> => {
    let ret: ChartConfiguration<any, any, any>;
    let dateStart = moment(configuration.intervalRange?.from);
    let dateEnd = moment(configuration.intervalRange?.to);
    switch (configuration.intervalButtons) {
      case 'H':
        this.startDate =
          dateStart.minutes() % 5 == 0 || dateStart.minutes() % 5 == 5
            ? configuration.sliderInterval
              ? dateStart.format('DD/MM/YYYY HH:mm')
              : dateStart.format('DD/MM/YYYY HH:mm')
            : configuration.sliderInterval
            ? dateStart
                .subtract(dateStart.minutes() % 5, 'minutes')
                .format('DD/MM/YYYY HH:mm')
            : dateStart
                .subtract(dateStart.minutes() % 5, 'minutes')
                .format('DD/MM/YYYY HH:mm');
        this.endDate =
          dateEnd.minutes() % 5 == 0 || dateEnd.minutes() % 5 == 5
            ? dateEnd.format('DD/MM/YYYY HH:mm')
            : dateEnd
                .subtract(dateEnd.minutes() % 5, 'minutes')
                .format('DD/MM/YYYY HH:mm');
        this.interval = 'minute';
        break;
      case 'D':
        // if (configuration.type == 'bar') {
        this.startDate = configuration.sliderInterval
          ? dateStart.minute(0).utc(true).format('DD/MM/YYYY HH:mm')
          : dateStart.minute(0).utc(true).format('DD/MM/YYYY HH:mm');
        this.endDate = dateEnd.minute(0).utc(true).format('DD/MM/YYYY HH:mm');
        this.interval = 'hour';
        break;
      case 'W':
        this.startDate = configuration.sliderInterval
          ? dateStart.format('DD/MM/YYYY')
          : dateStart.format('DD/MM/YYYY');
        this.endDate = dateEnd.format('DD/MM/YYYY');
        this.interval = 'day';
        break;
      case 'M':
        this.startDate = configuration.sliderInterval
          ? dateStart.format('DD/MM/YYYY')
          : dateStart.format('DD/MM/YYYY');
        this.endDate = dateEnd.format('DD/MM/YYYY');
        this.interval = 'day';
        break;
      default:
        if (
          moment(configuration.intervalRange?.to, 'YYYY-MM-DD').diff(
            moment(configuration.intervalRange?.from, 'YYYY-MM-DD'),
            'day'
          ) < 1
        ) {
          this.startDate = configuration.startOfDay
            ? moment(configuration.intervalRange?.from, 'YYYY-MM-DD')
                .startOf('day')
                .format('DD/MM/YYYY HH:mm')
            : moment(
                configuration.intervalRange?.from,
                'YYYY-MM-DD HH:mm'
              ).format('DD/MM/YYYY HH:mm');
          this.endDate = configuration.startOfDay
            ? moment(configuration.intervalRange?.to, 'YYYY-MM-DD')
                .endOf('day')
                .format('DD/MM/YYYY HH:mm')
            : moment(
                configuration.intervalRange?.to,
                'YYYY-MM-DD HH:mm'
              ).format('DD/MM/YYYY HH:mm');
          this.interval = 'hour';
        } else if (
          moment(configuration.intervalRange?.to, 'YYYY-MM-DD').diff(
            moment(configuration.intervalRange?.from, 'YYYY-MM-DD'),
            'day'
          ) < 32
        ) {
          this.startDate = moment(
            configuration.intervalRange?.from,
            'YYYY-MM-DD'
          )
            .startOf('day')
            .format('DD/MM/YYYY');
          this.endDate = moment(configuration.intervalRange?.to, 'YYYY-MM-DD')
            .endOf('day')
            .format('DD/MM/YYYY');
          this.interval = 'day';
        } else {
          if (configuration.type == 'line') {
            this.startDate = moment(
              configuration.intervalRange?.from,
              'YYYY-MM-DD'
            )
              .startOf('day')
              .format('DD/MM/YYYY');
            this.endDate = moment(configuration.intervalRange?.to, 'YYYY-MM-DD')
              .endOf('day')
              .format('DD/MM/YYYY');
            this.interval = 'day';
          } else {
            this.startDate = moment(
              configuration.intervalRange?.from,
              'YYYY-MM-DD'
            )
              .startOf('day')
              .startOf('month')
              .format('DD/MM/YYYY');
            this.endDate = moment(configuration.intervalRange?.to, 'YYYY-MM-DD')
              .endOf('day')
              .startOf('month')
              .format('DD/MM/YYYY');
            this.interval = 'month';
          }
        }
        break;
    }
    switch (configuration.type) {
      case 'bar':
        ret = this.getBarConfig(configuration, culture);
        break;
      case 'line':
      default:
        ret = this.getConfigByType(configuration);
        break;
    }
    ret.options.scales.x.title = this.getTitle(configuration.xTitle);
    ret.options.scales.y.title = this.getTitle(configuration.yTitle);
    ret.options.scales.x.minDate = this.startDate;
    ret.options.scales.x.maxDate = this.endDate;
    if (configuration.scale) {
      ret.options.scales.y.max = configuration.maxValue;
    }
    if (this.interval)
      ret.options.scales.x.ticks = {
        stepSize: this.interval
      };
    ret.options.plugins.legend.display = configuration.showLegend;
    return ret;
  };

  private getTitle = (title: ChartTitle | string | undefined): any => {
    let newTitle =
      typeof title == 'string' ? title : (<ChartTitle>title)?.title;
    return {
      display: newTitle != null && newTitle != '',
      text: newTitle
    };
  };

  private getBarConfig = (
    configuration: CmpChartConfiguration,
    culture: string
  ): ChartConfiguration<any, any, any> => {
    const plugin = {
      id: 'customCanvasBackgroundColor',
      beforeDraw: (chart: any, args: any, options: any) => {
        const {ctx} = chart;
        ctx.save();
        ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = options.color || '#ffffff';
        ctx.fillRect(0, 0, chart.width, chart.height);
        ctx.restore();
      }
    };
    var baseConfig = this.getBaseConfig(configuration, culture);
    baseConfig.type = 'bar';
    baseConfig.plugins = [plugin];
    return baseConfig;
  };

  private getConfigByType = (
    configuration: CmpChartConfiguration
  ): ChartConfiguration<any, any, any> => {
    const plugin = {
      id: 'customCanvasBackgroundColor',
      beforeDraw: (chart: any, args: any, options: any) => {
        const {ctx} = chart;
        ctx.save();
        ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = options.color || '#ffffff';
        ctx.fillRect(0, 0, chart.width, chart.height);
        ctx.restore();
      }
    };
    let baseConfig = this.#getLineConfig(configuration);
    // switch (configuration.type) {
    //   case "line":
    //   default:
    // }
    baseConfig.type = configuration.type;
    baseConfig.plugins = [plugin];
    return baseConfig;
  };

  #getLineConfig(configuration: CmpChartConfiguration) {
    return <ChartConfiguration<any, any, any>>{
      type: '',
      data: {
        datasets: []
      },
      options: {
        maintainAspectRatio: false,
        scales: {
          x: {
            // min: this.minDate,
            // max: this.maxDate,
            title: {
              display: true,
              text: ''
            },
            grid: {
              display: false
            }
          },
          y: {
            beginAtZero: true,
            //hides scale on axis
            ticks: {
              display: false
            },
            grid: {
              display: false
            },
            title: {
              display: true,
              text: ''
            }
          }
        },
        plugins: {
          customCanvasBackgroundColor: {
            color: '#ffffff'
          },
          legend: {
            labels: configuration.legendClickCallback
              ? {
                  color: '#1e76c1',
                  font: {
                    weight: 'bold'
                  }
                }
              : {
                  color: 'black',
                  font: {
                    weight: 'normal'
                  }
                },
            display: false,
            onHover: configuration.legendClickCallback
              ? (
                  event: ChartEvent,
                  elements: ActiveElement[],
                  chart: Chart
                ) => {
                  document.body.style.cursor = 'pointer';
                }
              : null,
            onLeave: configuration.legendClickCallback
              ? (event: any, legendItems: LegendItem) => {
                  document.body.style.cursor = 'default';
                }
              : null,
            onClick: (event: ChartEvent, legendItems: LegendItem) => {
              if (configuration.legendClickCallback) {
                configuration.legendClickCallback(
                  legendItems,
                  this._eventBusService
                );
              }
            }
          },
          subtitle: {
            display: false,
            text: '',
            align: 'start',
            font: {
              size: 14,
              weight: 'bold'
            },
            padding: 10
          },
          title: {
            display: false,
            align: 'start',
            font: {
              size: 20,
              weight: 'bold'
            },
            padding: 5,
            text: ''
          },
          tooltip: {
            enabled: true
          }
        }
      },
      plugins: []
    };
  }

  private getBaseConfig = (
    configuration: CmpChartConfiguration,
    culture: string
  ): ChartConfiguration<any, any, any> => {
    return <ChartConfiguration<any, any, any>>{
      type: '',
      data: {
        datasets: []
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            title: {
              display: true,
              text: '' //this.xLabel
            },
            grid: {
              display: false
            },
            ticks: {
              display: true // this.datasets.length
            }
          },
          y: {
            stacked: true,
            beginAtZero: true,
            title: {
              display: true,
              text: '' //this.currency ? 'Importo totale ' + (this.currency === 'EUR' ? '(Euro)' : '(' + this.currency + ')') : 'Importo totale'
            },
            grid: {
              display: true
            },
            ticks: {
              display: true,
              //callback: (value: string | number) => this.currencyPipe.transform(value, this.currency)
              callback: (value: string | number) => {
                const newValue = +value;
                let format = '1.0-99';
                if (configuration.yFractionalDigits != null) {
                  format = `1.${configuration.yFractionalDigits}-${configuration.yFractionalDigits}`;
                }
                return formatNumber(newValue, culture, format);
              }
            }
          }
        },
        plugins: {
          customCanvasBackgroundColor: {
            color: '#ffffff'
          },
          legend: {
            display: false,
            labels: configuration.legendClickCallback
              ? {
                  color: '#1e76c1',
                  font: {
                    weight: 'bold'
                  }
                }
              : {
                  color: 'black',
                  font: {
                    weight: 'normal'
                  }
                },
            onHover: configuration.legendClickCallback
              ? (
                  event: ChartEvent,
                  elements: ActiveElement[],
                  chart: Chart
                ) => {
                  document.body.style.cursor = 'pointer';
                }
              : null,
            onLeave: configuration.legendClickCallback
              ? (event: any, legendItems: LegendItem) => {
                  document.body.style.cursor = 'default';
                }
              : null,
            onClick: (event: ChartEvent, legendItems: LegendItem) => {
              if (configuration.legendClickCallback) {
                //                this._eventBusService.legendClick.next(legendItems.text)
                configuration.legendClickCallback(
                  legendItems,
                  this._eventBusService
                );
              }
            }
          },
          subtitle: {
            display: true,
            text: '',
            align: 'start',
            font: {
              size: 14,
              weight: 'bold'
            },
            padding: 10
          },
          title: {
            display: true,
            align: 'start',
            font: {
              size: 20,
              weight: 'bold'
            },
            padding: 5,
            text: ''
          },
          tooltip: {
            enabled: true
          }
        }
      },
      plugins: []
    };
  };
}
