import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import * as moment from 'moment';
import {
  ChartCardConfig,
  ChartDataWrapper,
  Chip,
  CmpChartCardExtendedComponent,
  CmpChartConfiguration,
  DateFrameFormatter,
  EventBusService,
  Filter,
  MetricSelectEventData,
  ResourceType,
  sizeRadioOptionsSDefault
} from 'shared-lib';
import {
  chartCard,
  CPUmetricConfigs,
  DISKmetricConfigs,
  MEMORYmetricConfigs,
  NETWORKmetricConfigs
} from '../../models/const/const';
import {Datasource} from '../../models/observability.enum';
import {SectionName} from '../../views/observability/resource-container/manage-resources/model/model';

@Component({
  selector: 'card-generator',
  templateUrl: './card-generator.component.html',
  styleUrls: ['./card-generator.component.scss'],
  imports: [CmpChartCardExtendedComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CardGeneratorComponent implements OnChanges, OnDestroy {
  private readonly translocoService = inject(TranslocoService);
  private eventBusService = inject(EventBusService);

  protected readonly chartCard = chartCard;
  #translocoService = inject(TranslocoService);

  @ViewChild('actionsChartMenuEl') actionsChartMenuEl!: ElementRef;

  @Input() optionsChart: any;
  @Input() timeFrameOrPeriodFormatter!: DateFrameFormatter;
  @Input() sliderInterval!: boolean;
  @Input() filteredChartsDataWrapper: ChartDataWrapper[] = [];
  @Input() queryParams: Filter[] = [];
  @Input() metricOptions: boolean = false;
  @Input() callBack: boolean = false;
  @Input() metricOpsionSelected: any = null;
  @Input() chartConfig: CmpChartConfiguration;
  @Input() dataSource: SectionName;
  @Input() chipsData: {
    firstSelection: string[];
    secondSelection: string[];
    vpcSelectedName?: string;
  };
  @Input() intoTab: boolean;
  @Output() queryParamsChange = new EventEmitter<Filter[]>();
  @Output() metricChange = new EventEmitter<MetricSelectEventData>();

  selectedGroup?: ResourceType; // cluster, node pool, node
  timeFrameOrPeriod: string = '';
  protected readonly sizeRadioOptionsSDefault = sizeRadioOptionsSDefault;
  chips: Chip[] = [];
  cardSize: string;

  allMetricOptionList = {
    cpu: CPUmetricConfigs,
    net: NETWORKmetricConfigs,
    disk: DISKmetricConfigs,
    memory: MEMORYmetricConfigs
  };

  chartDatasByGroupN: {
    nodepoolName?: string;
    data: ChartDataWrapper[];
  }[] = [];

  ngOnDestroy(): void {}

  // ngOnInit(){
  //   this.eventBusService.exportAllCharts.subscribe(()=>{
  //     this.eventBusService.exportChart.next(    {id: '1',
  //       exportType: 'JPG',
  //       title: this.chartCard.title})
  //   })
  // }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['queryParams']) {
      this.timeFrameOrPeriod = changes['queryParams'].currentValue.find(
        (item: any) => item.field == 'Interval'
      ).value;
      this.selectedGroup = changes['queryParams'].currentValue.find(
        (item: any) => item.field == 'group'
      ).value as ResourceType;
      this.chips = this.getChips();
    }

    if (
      changes['filteredChartsDataWrapper'] &&
      !changes['filteredChartsDataWrapper'].firstChange
    ) {
      this.filteredChartsDataWrapper.forEach((item) => {
        item.cardSize = changes['filteredChartsDataWrapper'].previousValue.find(
          (elem: any) => elem.metricType == item.metricType
        )?.cardSize;
      });
      // if (this.selectedGroup === 'N') {
      //   this.setFilteredChartsDataWrapperForGroupN();
      // }
      this.chips = this.getChips();
    }

    if (this.dataSource == Datasource.Observability) {
      this.chartCard.modalInfoText =
        'OBSERVABILITY_FILE.OBSERVABILITY.MODAL.INFO.';
    } else {
      this.chartCard.modalInfoText =
        'OBSERVABILITY_FILE.' + this.dataSource.toUpperCase() + '.MODAL.INFO.';
    }

    if (this.filteredChartsDataWrapper) {
      this.filteredChartsDataWrapper.forEach((item) => {
        switch (item.metricType) {
          case 'cpu': {
            this.chartCard.selectOptionsList =
              CPUmetricConfigs[this.dataSource];
            break;
          }
          case 'disk': {
            this.chartCard.selectOptionsList =
              DISKmetricConfigs[this.dataSource];
            break;
          }
          case 'memory': {
            this.chartCard.selectOptionsList =
              MEMORYmetricConfigs[this.dataSource];
            break;
          }
          case 'net': {
            this.chartCard.selectOptionsList =
              NETWORKmetricConfigs[this.dataSource];
            break;
          }
        }
      });
    }
  }

  getchartCard(chartDataWrapper: ChartDataWrapper): ChartCardConfig {
    switch (chartDataWrapper.metricType) {
      case 'cpu': {
        this.chartCard.selectOptionsList = CPUmetricConfigs[this.dataSource];
        this.chartCard.selectOptionsList.map((item) => {
          item.label = this.translocoService.translate(item.label + '');
        });
        return this.chartCard;
        break;
      }
      case 'disk': {
        this.chartCard.selectOptionsList = DISKmetricConfigs[this.dataSource];
        this.chartCard.selectOptionsList.map((item) => {
          item.label = this.translocoService.translate(item.label + '');
        });
        return this.chartCard;
        break;
      }
      case 'memory': {
        this.chartCard.selectOptionsList = MEMORYmetricConfigs[this.dataSource];
        this.chartCard.selectOptionsList.map((item) => {
          item.label = this.translocoService.translate(item.label + '');
        });
        return this.chartCard;
        break;
      }
      case 'net': {
        this.chartCard.selectOptionsList =
          NETWORKmetricConfigs[this.dataSource];
        this.chartCard.selectOptionsList.map((item) => {
          item.label = this.translocoService.translate(item.label + '');
        });
        return this.chartCard;
        break;
      }
      default:
        return this.chartCard;
    }
  }

  getChips(): Chip[] {
    let chips: Chip[] = [];
    let startDate = this.queryParams.find(
      (item: Filter) => item.field == 'StartDate'
    );
    let endDate = this.queryParams.find(
      (item: Filter) => item.field == 'EndDate'
    );
    let interval = this.queryParams.find(
      (item: Filter) => item.field == 'Interval'
    );

    if (interval && (interval.value as string)?.length) {
      const chipLabel = this.#translocoService.translate(
        'OBSERVABILITY_FILE.CHIPS_INTERVAL_TITLE'
      );
      let intervalLabel = 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.TIME.BTN.';
      intervalLabel +=
        interval.value == 'H'
          ? 'HOUR'
          : interval.value == 'D'
            ? 'DAY'
            : interval.value == 'W'
              ? 'WEEK'
              : 'MONTH';
      chips.push({
        text: `${chipLabel} ${this.#translocoService.translate(intervalLabel)}`
      });
    } else if (
      startDate &&
      (startDate.value as string).length &&
      endDate &&
      (endDate.value as string).length
    ) {
      const chipLabel = this.#translocoService.translate(
        'OBSERVABILITY_FILE.CHIPS_INTERVAL_TITLE'
      );
      chips.push({
        text: `${chipLabel} ${moment(
          startDate.value as string,
          'YYYY/MM/DD'
        ).format('DD/MM/YYYY')} - ${moment(
          endDate.value as string,
          'YYYY/MM/DD'
        ).format('DD/MM/YYYY')}`
      });
    }

    if (!this.intoTab) {
      if (
        this.dataSource == Datasource.Observability ||
        this.dataSource == Datasource.Computing
      ) {
        const chipLabel = this.#translocoService.translate(
          'OBSERVABILITY_FILE.CHIPS_CATEGORY'
        );
        chips.push({
          text: `${chipLabel} ${this.#translocoService.translate(
            'OBSERVABILITY_FILE.' +
              this.dataSource.toUpperCase() +
              '.CHIPS.CATEGORY'
          )}`
        });
      }

      const chipLabel = this.#translocoService.translate(
        'OBSERVABILITY_FILE.CHIPS_TYPOLOGY'
      );
      chips.push({
        text: `${chipLabel} ${this.#translocoService.translate(
          'OBSERVABILITY_FILE.' + this.dataSource.toUpperCase() + '.TYPOLOGY'
        )}`
      });

      if (this.dataSource == Datasource.Vpc) {
        const chipLabel = this.#translocoService.translate(
          'OBSERVABILITY_FILE.' + this.dataSource.toUpperCase() + '.TYPOLOGY'
        );
        chips.push({
          text: `${chipLabel}: ${this.chipsData.vpcSelectedName || ''}`
        });
      }
    }

    if (this.chipsData && this.chipsData.firstSelection.length > 0) {
      const chipLabel = this.#translocoService.translate(
        'OBSERVABILITY_FILE.' +
          this.dataSource.toUpperCase() +
          '.CHIPS.FIRST_TITLE'
      );
      chips.push({
        text: `${chipLabel} ${this.chipsData.firstSelection
          .toString()
          .replaceAll(',', ', ')}`
      });
    }

    if (this.chipsData && this.chipsData.secondSelection.length > 0) {
      const chipLabel = this.#translocoService.translate(
        'OBSERVABILITY_FILE.' +
          this.dataSource.toUpperCase() +
          '.CHIPS.SECOND_TITLE'
      );
      chips.push({
        text: `${chipLabel} ${this.chipsData.secondSelection
          .toString()
          .replaceAll(',', ', ')}`
      });
    }

    // Object.entries(this.queryParams).map(([k, v]) => ({
    //   queryParam: k,
    //   value: v
    // }))
    //   .filter((param) => param.value.length)
    //   .forEach(({ queryParam, value }) => {
    //     let chipLabel = this.#translocoService.translate("OBSERVABILITY_FILE.FULLSCREEN.CHIPS." + queryParam.toUpperCase());
    //     switch (queryParam) {
    //       case 'Interval':
    //         let interval = (timeframes.find((timeframe) => timeframe.value === value) as ListItem).label;
    //         interval = this.#translocoService.translate(interval);
    //         chips.push({ text: chipLabel + ': ' + interval });
    //         break;
    //       case 'Group':
    //         let group = (resourceTypeOptionsDefault.find((groupingOption) => groupingOption.value === value) as ListItem).label;
    //         group = this.#translocoService.translate(group);
    //         chips.push({ text: chipLabel + ': ' + group });
    //         break;
    //       case 'NodepoolName':
    //         if (value !== "[]") {
    //           const nodePoolArray: string[] = JSON.parse(value);
    //           chips.push({ text: chipLabel + ': ' + nodePoolArray.join(', ') })
    //         }
    //         break;
    //     }
    //   })
    return chips;
  }

  // setFilteredChartsDataWrapperForGroupN() {
  //   let group = this.queryParams.find((item: Filter)=> item.field == 'Group')
  //   if (group && group.value as ResourceType === 'N') {
  //     this.chartDatasByGroupN = [];
  //     const uniqueNodePoolNames: string[] = [...new Set(this.filteredChartsDataWrapper.map(item => item.nodePoolName || ''))];
  //     uniqueNodePoolNames.forEach((nodePoolName) => {
  //       const nodePoolNodesData = this.filteredChartsDataWrapper.filter((chartDataWrapper) => chartDataWrapper.nodePoolName === nodePoolName);
  //       this.chartDatasByGroupN.push({ nodepoolName: nodePoolName, data: nodePoolNodesData });
  //     });
  //   }
  // }

  emitQueryParams(event: any) {
    let field = this.queryParams.find((item) => item.field == 'type');
    if (field) {
      field.value = event.type;
    } else {
      this.queryParams.push({field: 'type', value: event.type});
    }
    if (event.chartDataWrapper.selectedOption) {
      let resource = this.queryParams.find((item) => item.field == 'resource');
      if (resource) {
        resource.value = event.chartDataWrapper.selectedOption;
      } else {
        this.queryParams.push({
          field: 'resource',
          value: event.chartDataWrapper.selectedOption
        });
      }
    }
    this.queryParamsChange.emit(this.queryParams);
  }

  submitMetric(event: MetricSelectEventData) {
    this.metricChange.emit(event);
  }
}
