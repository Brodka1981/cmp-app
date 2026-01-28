import {
  Component, CUSTOM_ELEMENTS_SCHEMA,
  Input,
  OnInit
} from '@angular/core';
import { AruChartSeries, Chart, DataSeries, LegendArray, StyleTextChart, TextChart } from '../../core/models/chart.model';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {NgStyle} from '@angular/common';

@Component({
  selector: 'aru-chart-custom',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [TranslocoModule, NgStyle],
  //standalone: false
})
export class ChartComponent implements OnInit {
    @Input() data:  Array<DataSeries>;
    @Input() title: string = '';
    @Input() titleStyle: StyleTextChart = {};
    @Input() subtitle: string = '';
    @Input() subtitleStyle: StyleTextChart = {};
    @Input() type: string = 'pie';
    @Input() showLegend: boolean = false;
    @Input() showTooltip: boolean = false;


    chart: Chart;
    legend: LegendArray = new LegendArray();

    constructor(private translocoService: TranslocoService){}

    ngOnInit(): void {
      const language = this.translocoService.getActiveLang();

      this.legend = new LegendArray(this.data)
      this.chart = new Chart(
        this.type,
        this.data,
        new TextChart(this.title, this.subtitle, this.titleStyle, this.subtitleStyle),
        this.showLegend,
        this.showTooltip
      );

      if(Array.isArray(this.chart.series.data)){
        this.chart.series.data.map(chartData => {
          if(typeof chartData !== "number" && typeof chartData !== "string")
            chartData.name = this.translateData(chartData.name, language);
          return chartData;

        })
      }



    }

    translateData(labelToTranslate: string | undefined, language: string){
        return !!labelToTranslate ? this.translocoService.translate(labelToTranslate, {}, language)  : "";
    }

}
