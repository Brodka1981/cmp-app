import {
  chartCard,
  resourceTypeOptionsDefault,
  timeframes
} from '@/apps/cmp-monitoring/src/app/core/const';
import {NgFor, NgIf} from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {
  ChartDataWrapper,
  Chip,
  CmpChartCardExtendedComponent,
  DateFrameFormatter,
  Filter,
  ListItem,
  ResourceType,
  sizeRadioOptionsSDefault,
  Utils
} from 'shared-lib';

@Component({
  selector: 'card-generator',
  templateUrl: './card-generator.component.html',
  styleUrls: ['./card-generator.component.scss'],
  imports: [TranslocoModule, NgIf, NgFor, CmpChartCardExtendedComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CardGeneratorComponent implements OnChanges {
  protected readonly chartCard = chartCard;
  #translocoService = inject(TranslocoService);

  @ViewChild('actionsChartMenuEl') actionsChartMenuEl!: ElementRef;

  @Input() optionsChart: any;
  @Input() timeFrameOrPeriodFormatter!: DateFrameFormatter;
  @Input() filteredChartsDataWrapper: ChartDataWrapper[] = [];
  @Input() sliderInterval!: boolean;
  @Input() queryParams: Filter[] = [];
  @Output() queryParamsChange = new EventEmitter<Filter[]>();

  selectedGroup?: ResourceType; // cluster, node pool, node
  timeFrameOrPeriod: string = '';
  protected readonly sizeRadioOptionsSDefault = sizeRadioOptionsSDefault;
  chips: Chip[] = [];

  chartDatasByGroupN: {
    nodepoolName?: string;
    data: ChartDataWrapper[];
  }[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['queryParams']) {
      this.timeFrameOrPeriod = changes['queryParams'].currentValue.find(
        (item: any) => item.field == 'Interval'
      ).value;
      this.selectedGroup = changes['queryParams'].currentValue.find(
        (item: any) => item.field == 'group'
      ).value as ResourceType;
      // this.timeFrameOrPeriod = changes['queryParams'].currentValue['Interval'];
      // this.selectedGroup = changes['queryParams'].currentValue['Group'] as ResourceType;
    }

    if (changes['filteredChartsDataWrapper']) {
      if (this.selectedGroup === 'N') {
        this.setFilteredChartsDataWrapperForGroupN();
      }
    }
    this.chips = this.getChips();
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
    if (!interval?.value) {
      if (
        startDate &&
        (startDate.value as string).length &&
        endDate &&
        (endDate.value as string).length
      ) {
        const chipLabel = this.#translocoService.translate(
          'MONITORING_FILE.MONITORING.CHIPS.INTERVAL'
        );
        chips.push({
          text: `${chipLabel} ${Utils.DatetimeUtils.toDate(
            startDate.value as string
          )} - ${Utils.DatetimeUtils.toDate(endDate.value as string)}`
        });
      }
    }

    let chipsTmp = this.queryParams.filter(
      (item: Filter) => (item.value as string)?.length > 0
    );
    chipsTmp.forEach((item: Filter) => {
      let chipLabel = this.#translocoService.translate(
        'MONITORING_FILE.MONITORING.CHIPS.' +
          (item.field as string).toUpperCase()
      );
      switch (item.field as string) {
        case 'Interval':
          let interval = (
            timeframes.find(
              (timeframe) => timeframe.value === (item.value as string)
            ) as ListItem
          ).label;
          interval = this.#translocoService.translate(interval);
          chips.push({text: chipLabel + interval});
          break;
        case 'group':
          let group = (
            resourceTypeOptionsDefault.find(
              (groupingOption) =>
                groupingOption.value === (item.value as string)
            ) as ListItem
          ).label;
          group = this.#translocoService.translate(group);
          chips.push({text: chipLabel + group});
          break;
        case 'NodepoolName':
          if ((item.value as string) != '[]') {
            const nodePoolArray: string[] = JSON.parse(item.value as string);
            chips.push({text: chipLabel + nodePoolArray.join(', ')});
          }
          break;
      }
    });
    // Object.entries(this.queryParams[0]).map(([k, v]) => ({
    //   queryParam: k,
    //   value: v
    // }))
    //   .filter((param) => param.value.length)
    //   .forEach(({queryParam, value}) => {
    //     let chipLabel = this.#translocoService.translate("MONITORING_FILE.MONITORING.FULLSCREEN.CHIPS." + queryParam.toUpperCase());
    //     switch (queryParam) {
    //       case 'Interval':
    //         let interval = (timeframes.find((timeframe) => timeframe.value === value) as ListItem).label;
    //         interval = this.#translocoService.translate(interval);
    //         chips.push({text: chipLabel + ': ' + interval});
    //         break;
    //       case 'Group':
    //         let group = (resourceTypeOptionsDefault.find((groupingOption) => groupingOption.value === value) as ListItem).label;
    //         group = this.#translocoService.translate(group);
    //         chips.push({text: chipLabel + ': ' + group});
    //         break;
    //       case 'NodepoolName':
    //         if (value !== "[]") {
    //           const nodePoolArray: string[] = JSON.parse(value);
    //           chips.push({text: chipLabel + ': ' + nodePoolArray.join(', ')})
    //         }
    //         break;
    //     }
    //   })
    return chips;
  }

  setFilteredChartsDataWrapperForGroupN() {
    let group = this.queryParams.find((item: Filter) => item.field == 'group');
    if (group && (group.value as ResourceType) === 'N') {
      //    if (this.queryParams[0]['Group'] as ResourceType === 'N') {
      this.chartDatasByGroupN = [];
      const uniqueNodePoolNames: string[] = [
        ...new Set(
          this.filteredChartsDataWrapper.map((item) => item.nodePoolName || '')
        )
      ];
      //if no nodepool is selected uniqueNodePoolNames' length is 1 and the first element is ""
      if (uniqueNodePoolNames.length && uniqueNodePoolNames[0].length) {
        uniqueNodePoolNames.forEach((nodePoolName) => {
          const nodePoolNodesData = this.filteredChartsDataWrapper.filter(
            (chartDataWrapper) => chartDataWrapper.nodePoolName === nodePoolName
          );
          this.chartDatasByGroupN.push({
            nodepoolName: nodePoolName,
            data: nodePoolNodesData
          });
        });
      } else {
        this.chartDatasByGroupN.push({data: this.filteredChartsDataWrapper});
      }
    }
  }

  emitQueryParams(event: any) {
    let field = this.queryParams.find((item) => item.field == 'type');
    if (field) {
      field.value = event.type;
    } else {
      this.queryParams.push({field: 'type', value: event.type});
    }
    let metricType = this.queryParams.find(
      (item) => item.field == 'metricType'
    );
    if (metricType) {
      metricType.value = event.chartDataWrapper.chartDataWrapper.metricType;
    } else {
      this.queryParams.push({
        field: 'metricType',
        value: event.chartDataWrapper.chartDataWrapper.metricType
      });
    }
    if (event.chartDataWrapper.selectedOption) {
      let resource = this.queryParams.find((item) => item.field == 'Resource');
      if (resource) {
        resource.value = event.chartDataWrapper.selectedOption;
      } else {
        this.queryParams.push({
          field: 'Resource',
          value: event.chartDataWrapper.selectedOption
        });
      }
    }
    this.queryParamsChange.emit(this.queryParams);
  }
}
