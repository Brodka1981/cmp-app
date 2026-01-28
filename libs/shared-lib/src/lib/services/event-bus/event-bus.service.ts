import {Injectable} from '@angular/core';
import {Subject} from 'rxjs';
import {
  ExportAllChartsEventData,
  ExportChartEventData,
  FullscreenChartEventData,
  LegendClickEventData
} from '../../models/chart/chart.models';

@Injectable({
  providedIn: 'root'
})
export class EventBusService {
  public exportChart: Subject<ExportChartEventData> =
    new Subject<ExportChartEventData>();
  public exportAllCharts: Subject<ExportAllChartsEventData> =
    new Subject<ExportAllChartsEventData>();
  public exportAllDataChart: Subject<string> = new Subject<string>();
  public legendClick: Subject<string> = new Subject<string>();
  public fullscreenChart: Subject<FullscreenChartEventData> =
    new Subject<FullscreenChartEventData>();
}
