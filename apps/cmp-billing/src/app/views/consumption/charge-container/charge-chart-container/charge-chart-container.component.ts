import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  Input,
  OnInit,
  inject
} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import * as moment from 'moment';
import {map, Subscription} from 'rxjs';
import {
  CardComponent,
  Chip,
  CmpChartCardComponent,
  CmpChartConfiguration,
  Filter
} from 'shared-lib';
import {ChargeService} from '../../../../core/services/charge-service/charge.service';
import {Data} from '../../../../mfeData';
import {ChargeChartFiltersComponent} from './charge-chart-filters/charge-chart-filters.component';
import {
  IntervalCharEnum,
  IntervalEnum,
  IntervalLabelEnum
} from './enum/chart.enum';
import {
  ChartData,
  ChartDataResponse,
  ChartFilterResponse,
  ChartFiltersForm,
  chartCard
} from './model/chart.model';
import * as _ from 'lodash';

@Component({
  selector: 'aru-billing-charge-chart-container',
  templateUrl: './charge-chart-container.component.html',
  styleUrls: ['./charge-chart-container.component.scss'],
  imports: [
    ChargeChartFiltersComponent,
    CmpChartCardComponent,
    CardComponent,
    TranslocoModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ChargeChartContainerComponent implements OnInit {
  private readonly chargeService = inject(ChargeService);
  private readonly translocoService = inject(TranslocoService);

  @Input() data: Data;
  chartCard = chartCard;

  timezone = -(new Date().getTimezoneOffset() / 60);
  filters: any;
  tempFilters: any;
  days: any;
  chips: Chip[] = [];

  // Chart inputs
  chartVisible: boolean = true;
  datasets: ChartData[] = [];
  timeUnit: any;
  xLabel: any;
  minDate!: Date;
  maxDate!: Date;
  currency: string = '';

  //Chart filters inputs
  filtersData!: ChartFilterResponse;

  public chartConfig: CmpChartConfiguration;

  getChartDataSubscribe: Subscription;

  loader: boolean = true;

  ngOnInit() {
    let call;
    if (this.data?.dataSection) {
      call = this.chargeService.getProjectChargesGraphFilterValues(
        this.data.deploymentId,
        this.timezone
      );
      this.chartCard.modalInfoText =
        'BILLING_FILE.BILLING.CHARGE.CHART.MODAL.INFO.TEXT_MFE';
    } else {
      call = this.chargeService.getChargesGraphFilterValues(this.timezone);
      this.chartCard.modalInfoText =
        'BILLING_FILE.BILLING.CHARGE.CHART.MODAL.INFO.TEXT';
    }
    call.subscribe({
      next: (filters: ChartFilterResponse) => {
        this.loader = false;
        this.filtersData = filters;
        this.currency = filters.metadata.graph.currency;
      },
      error: (error) => {
        this.loader = false;
        console.error(error);
      }
    });
  }

  toggleChart(event: boolean) {
    this.chartVisible = event;
  }

  getFormData(formData: ChartFiltersForm) {
    this.filters = formData;
    if (!_.isEqual(this.filters, this.tempFilters)) {
      this.loader = true;
      this.tempFilters = this.filters;
      this.chips = this.getChips();
      this.getChartData();
    }
  }

  getChartData() {
    const filters: Filter[] = this.formatFilters();
    let call = this.data?.dataSection
      ? this.chargeService.getProjectChargesGraphValues(
          this.data.deploymentId,
          filters
        )
      : this.chargeService.getChargesGraphValues(filters);

    this.getChartDataSubscribe && this.getChartDataSubscribe.unsubscribe();
    this.getChartDataSubscribe = call
      .pipe(
        map((data: ChartFilterResponse) =>
          data.graphValues.map((x: ChartDataResponse) => ({
            label: x.name,
            data: x.data
          }))
        )
      )
      .subscribe({
        next: (data: ChartData[]) => {
          this.loader = false;
          this.setChartData(data);
        },
        error: (error) => {
          this.loader = false;
          this.setChartData([]);
          console.error(error);
        }
      });
  }

  private setChartData = (data: ChartData[]) => {
    data.every(
      (element) =>
        element.data?.map((data: any) => {
          (data.x = data.time),
            (data.y = data.measure === '-1' ? '0' : data.measure);
          delete data.measure;
          delete data.time;
        })
    );
    //data.every(element => element.data?.map((data: { x: string, y: string }) => (data.y = data.y === '-1' ? '0' : data.y)))
    const allValuesAreZero = data.every((data) =>
      data.data.every((dataPoint) => dataPoint.y === '0')
    );
    this.chartConfig = {
      type: 'bar',
      dataMode: allValuesAreZero ? 'noData' : 'default',
      xTitle: {
        title: <string>this.xLabel
      },
      yTitle: {
        title: 'BILLING_FILE.BILLING.CHARGE.CHART.TOTAL_AMOUNT',
        suffix: this.currency
          ? this.currency == 'EUR'
            ? '(Euro)'
            : this.currency
          : ''
      },
      xDataLabelType: this.timeUnit == 'hour' ? 'time' : 'date',
      data: data,
      yFractionalDigits: this.timeUnit == 'hour' ? 5 : 3,
      intervalButtons: this.filters.interval
        ? this.filters.interval
        : this.filters.date,
      intervalRange: this.filters.date.from
        ? this.filters.date
        : this.filters.sliderIntervalDate,
      sliderInterval: this.filters.sliderIntervalDate.from ? true : false
    };
  };

  exportData(event: any) {
    if (event) {
      const filters = this.formatFilters(event);
      this.chargeService.downloadChart(filters);
    }
  }

  setDateInterval(date?: any) {
    if (date) {
      if (this.days == 0) {
        this.maxDate = moment(date, 'YYYY/MM/DD').startOf('day').toDate();
        this.minDate = moment(date, 'YYYY/MM/DD')
          .subtract(this.days, 'days')
          .endOf('day')
          .toDate();
      } else {
        this.maxDate = moment(date, 'YYYY/MM/DD').startOf('day').toDate();
        this.minDate = moment(date, 'YYYY/MM/DD')
          .subtract(this.days, 'days')
          .startOf('day')
          .toDate();
      }
    } else {
      this.maxDate = moment().startOf('day').toDate();
      this.minDate = moment()
        .subtract(this.days, 'days')
        .startOf('day')
        .toDate();
    }

    if (this.timeUnit === IntervalEnum.Hour) {
      if (this.days !== 0 || !date) {
        this.maxDate.setHours(moment().hours());
        this.minDate.setHours(moment().hours());
      }
    }

    if (this.timeUnit === IntervalEnum.Month) {
      this.maxDate.setDate(1);
      this.minDate.setDate(1);
    }
  }

  formatFilters(type?: any): Filter[] {
    let filters: Filter[] = [
      {field: 'projectionType', value: 'graph'},
      {field: 'projectionFilter', value: ''},
      {field: 'timezone', value: this.timezone + ''}
    ];

    if (this.filters.category && this.filters.category !== 'all') {
      filters.push({field: 'Category', value: this.filters.category}); // `Category=${this.filters.category.value}&`;
    }

    if (this.filters.typology && this.filters.typology !== 'all') {
      //filters += `Typology=${this.filters.typology.value}&`;
      filters.push({field: 'Typology', value: this.filters.typology});
    }

    if (this.filters.products) {
      const products = JSON.stringify(
        this.filters.products //.map((i: any) => i.value)
      );
      filters.push({field: 'Products', value: products});
      //filters += `Products=${products}&`
    }

    if (this.filters.date?.from.length && this.filters.date?.to.length) {
      const startDate = moment(this.filters.date.from);
      const endDate = moment(this.filters.date.to);

      const days = endDate.diff(startDate, 'days');
      this.days = days;

      if (days < 1) {
        this.timeUnit = IntervalEnum.Hour;
      } else if (days >= 1 && days <= 31) {
        this.timeUnit = IntervalEnum.Day;
      } else {
        this.timeUnit = IntervalEnum.Month;
      }
      this.xLabel = '';

      this.setDateInterval(this.filters.date.to);

      //filters.push({ field: "chargeData", value: { From: startDate.format('YYYY-MM-DDTHH:mm:ss.SSSZ'), To: endDate.format('YYYY-MM-DDTHH:mm:ss.SSSZ') } })
      filters.push({
        field: 'startDate',
        value: startDate.format('YYYY-MM-DDTHH:mm:ssZ')
      });
      filters.push({
        field: 'endDate',
        value: endDate.format('YYYY-MM-DDTHH:mm:ssZ')
      });
      //      filters += `StartDate=${startDate.utcOffset(this.timezone).format()}&EndDate=${endDate.utcOffset(this.timezone).format()}&`;
    }

    if (this.filters.interval) {
      const interval = this.filters.interval;
      switch (interval) {
        case IntervalCharEnum.Hour:
          this.timeUnit = IntervalEnum.Hour;
          this.xLabel = this.filters.sliderIntervalDate.from
            ? this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE.CHART.LABEL.HOUR'
              ) +
              ' ' +
              moment(this.filters.sliderIntervalDate.from).format(
                'DD/MM/YYYY'
              ) +
              ' - ' +
              moment(this.filters.sliderIntervalDate.to).format('DD/MM/YYYY')
            : this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE.CHART.LABEL.HOUR'
              );
          this.days = 0;
          break;
        case IntervalCharEnum.Day:
          this.timeUnit = IntervalEnum.Hour;
          this.xLabel = this.filters.sliderIntervalDate.from
            ? this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE.CHART.LABEL.DAY'
              ) +
              ' (' +
              moment(this.filters.sliderIntervalDate.from).format(
                'DD-MM-YYYY'
              ) +
              ' / ' +
              moment(this.filters.sliderIntervalDate.to).format('DD-MM-YYYY') +
              ')'
            : this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE.CHART.LABEL.DAY'
              ) +
              ' (' +
              moment().subtract(1, 'day').format('DD-MM-YYYY') +
              ' / ' +
              moment().format('DD-MM-YYYY') +
              ')';
          this.days = 1;
          break;
        case IntervalCharEnum.Week:
          this.timeUnit = IntervalEnum.Day;
          this.xLabel = this.translocoService.translate(
            'BILLING_FILE.BILLING.CHARGE.CHART.LABEL.WEEK'
          );
          this.days = 7;
          break;
        case IntervalCharEnum.Month:
          this.timeUnit = IntervalEnum.Day;
          this.xLabel = this.translocoService.translate(
            'BILLING_FILE.BILLING.CHARGE.CHART.LABEL.MONTH'
          );
          this.days = 31;
          break;
        default:
          break;
      }
      if (this.filters.sliderIntervalDate?.from) {
        const startDate = moment(this.filters.sliderIntervalDate.from)
          .minute(0)
          .second(0);
        const endDate = this.filters.sliderButtonRight
          ? moment(this.filters.sliderIntervalDate.to)
          : moment(this.filters.sliderIntervalDate.to).minute(59).second(59);
        if (this.filters.interval != 'D') {
          startDate.hour(0);
          if (!this.filters.sliderButtonRight) endDate.hour(23);
        }
        //filters.push({ field: "chargeData", value: { From: startDate.format('YYYY-MM-DDTHH:mm:ss.SSSZ'), To: endDate.format('YYYY-MM-DDTHH:mm:ss.SSSZ') } })
        filters.push({
          field: 'startDate',
          value: startDate.format('YYYY-MM-DDTHH:mm:ssZ')
        });
        filters.push({
          field: 'endDate',
          value: endDate.format('YYYY-MM-DDTHH:mm:ssZ')
        });
        //filters += `StartDate=${startDate.utcOffset(this.timezone).format()}&EndDate=${endDate.utcOffset(this.timezone).format()}&`;
      } else {
        const startDate = moment(this.filters.sliderIntervalDate.from)
          .minute(0)
          .second(0);
        const endDate = this.filters.sliderButtonRight
          ? moment(this.filters.sliderIntervalDate.to)
          : moment(this.filters.sliderIntervalDate.to).minute(59).second(59);
        if (this.filters.interval != 'D') {
          startDate.hour(0);
          if (!this.filters.sliderButtonRight) endDate.hour(23);
        }
        //filters.push({ field: "chargeData", value: { From: startDate.format('YYYY-MM-DDTHH:mm:ss.SSSZ'), To: endDate.format('YYYY-MM-DDTHH:mm:ss.SSSZ') } })
        filters.push({
          field: 'startDate',
          value: startDate.format('YYYY-MM-DDTHH:mm:ssZ')
        });
        filters.push({
          field: 'endDate',
          value: endDate
            .hour(moment().hour())
            .minute(moment().minute())
            .second(moment().second())
            .format('YYYY-MM-DDTHH:mm:ssZ')
        });
        //filters += `StartDate=${startDate.utcOffset(this.timezone).format()}&EndDate=${endDate.utcOffset(this.timezone).format()}&`;
        //filters.push({ field: "interval", value: this.filters.interval })
        //filters += `Interval=${this.filters.interval}&`;
      }

      this.setDateInterval();
    }

    // Timezone temporaneo - attesa di fix BE
    if (type) {
      filters.push({field: 'type', value: type.type});
      filters.push({field: 'currency', value: this.filters.currency});

      //filters += `timeZone=${this.timezone}&type=${type}&currency=${this.filters.currency}`;
    }
    return filters;
  }

  getChips(): Chip[] {
    let chips: Chip[] = [];
    let text = '';
    if (this.filters.interval) {
      text = 'BILLING_FILE.BILLING.CHARGE.CHART.FULLSCREEN.INTERVAL';
      const interval = this.translocoService.translate(
        this.filters.interval === 'D'
          ? 'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.LAST_DAY'
          : this.filters.interval === 'M'
            ? 'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.LAST_MONTH'
            : this.filters.interval === 'W'
              ? 'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.LAST_WEEK'
              : this.filters.interval === 'H'
                ? 'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.LAST_HOUR'
                : ''
      );
      chips.push({
        text: `${this.translocoService.translate(text)}: ${interval}`
      });
    }

    if (this.filters.date.from) {
      const text = 'BILLING_FILE.BILLING.CHARGE.CHART.FULLSCREEN.INTERVAL';
      chips.push({
        text: `${this.translocoService.translate(text)}: ${moment(
          this.filters.date.from
        ).format('DD/MM/YYYY')} - ${moment(this.filters.date.to).format(
          'DD/MM/YYYY'
        )}`
      });
    }

    if (this.filters.category.value && this.filters.category.value !== 'all') {
      const text = 'BILLING_FILE.BILLING.CHARGE.CHART.FULLSCREEN.CATEGORY';
      chips.push({
        text: `${this.translocoService.translate(text)}: ${
          this.filters.category.text
        }`
      });
    } else if (
      this.filters.category.value &&
      this.filters.category.value == 'all'
    ) {
      const text = 'BILLING_FILE.BILLING.CHARGE.CHART.FULLSCREEN.CATEGORY';
      chips.push({
        text: `${this.translocoService.translate(
          text
        )}: ${this.filtersData.metadata.graph.categories
          .map((i) => ' ' + i.name)
          .toString()}`
      });
    }

    if (this.filters.typology?.value && this.filters.typology.value !== 'all') {
      text = this.translocoService.translate(
        'BILLING_FILE.BILLING.CHARGE.CHART.FULLSCREEN.TYPOLOGY'
      );
      chips.push({
        text: `${this.translocoService.translate(text)}: ${
          this.filters.typology.text
        }`
      });
    }

    if (this.filters.products) {
      if (this.filters.products.length === 1) {
        text = 'BILLING_FILE.BILLING.CHARGE.CHART.FULLSCREEN.PRODUCT';
      } else {
        text = 'BILLING_FILE.BILLING.CHARGE.CHART.FULLSCREEN.PRODUCTS';
      }
      if (this.filters.products.length > 0) {
        chips.push({
          text: `${this.translocoService.translate(
            text
          )}: ${this.filters.products.map((i: any) => ' ' + i.name).toString()}`
        });
      }
    }

    return chips;
  }
}
