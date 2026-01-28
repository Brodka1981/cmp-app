import {OverlayRef} from '@angular/cdk/overlay';
import {TemplateRef} from '@angular/core';
import {AruButtonInterface} from '@morningstar/morningstar/elements';
import {LegendItem} from 'chart.js';
import {ListItem} from '../components.models';

export type CmpChartType = 'bar' | 'line';
export type CmpChartDataLabelType =
  | 'string'
  | 'date'
  | 'datetime'
  | 'time'
  | 'translate'
  | 'timeForDayPeriod';

export class CmpChartConfiguration {
  public startOfDay?: boolean = true;
  public data: any[];
  public type: CmpChartType = 'bar';
  public xTitle?: ChartTitle | string;
  public yTitle?: ChartTitle | string;
  public xDataLabelType?: CmpChartDataLabelType = 'string';
  public yDataLabelType?: CmpChartDataLabelType = 'string';
  public showLegend?: boolean = true;
  public yFractionalDigits?: number;
  public dataMode?: DataMode = 'default';
  public legendClickCallback?: (
    legendItems: LegendItem,
    eventBusService: any
  ) => void;
  public intervalButtons?: any = 'H';
  public intervalRange?: any = {};
  public sliderInterval?: boolean = false;
  public scale?: boolean = false;
  public maxValue?: number;
}

export class ChartTitle {
  public title: string;
  public prefix?: string;
  public suffix?: string;
}

export type DataMode = 'default' | 'noData';

export type DownloadType = 'JPG' | 'PNG';
export type ExportType = 'Excel' | 'CSV';
export type ExportDownloadType = {
  downloadType?: DownloadType;
  exportType?: ExportType;
};

export interface LegendClickEventData {
  id: string;
  name: string;
  title: string;
}

export type MetricSelectEventData = {
  metric_selected: unknown;
  cardTitle: string;
  cardSize: string;
};

export interface FullscreenChartEventData {
  headerTemplate?: TemplateRef<any>;
  overlayRef: OverlayRef;
  headerTitle: string;
  headerSubTitle?: string;
  config: CmpChartConfiguration;
}

export type ModalConfig = {
  id?: string;
  hasFooter: boolean;
  header: string;
  title?: string;
  hasTitle: boolean;
  text: string;
  buttons: ButtonConfig[];
  hasRadio: boolean;
  options: Option[];
};

export type ChartCardConfig = {
  id?: number | string;
  title: string;
  modalInfoHeader: string;
  modalInfoTitle: string;
  modalInfoText: string;
  buttons: AruButtonInterface[];
  selectOptionsList?: ListItem[];
};

export type ButtonConfig = {
  id: number;
  text?: string;
  skin: string; //'primary',
  kind?: string; //'ghost',
  hasBackground?: boolean;
  contentEnd?: any; //{symbol: 'info', color: 'neutral'}
};

export type Option = {
  id: number;
  text: string;
  value: string;
  checked?: boolean;
};

export type ChartPoint = {
  time: string | null;
  measure: string | null;
};

export type ChartDataWithLabel = {
  label: string;
  borderColor?: string;
  backgroundColor?: string;
  borderDash?: number[];
  data: {x: string; y: string | null}[];
};

export type DateFrameFormatter = 'H' | 'D' | 'WMP'; //hour, day, week + month + period

export type MetricResponse = {
  kind: string;
  next: string;
  pageOf: string;
  self: string;
  values: Metric[];
};

export type Metric = {
  metric: MetricData;
  data: Array<ChartPoint>;
};

export type MetricData = {
  name: string;
  referenceId: string;
  referenceName: string;
  metadata: {
    field: string;
    value: string;
  }[];
};

export type ResourceType = 'C' | 'P' | 'N';

export type ChartFilter = {
  value: MetricType;
  name: string;
  checked: boolean;
};

export type Filter = {
  field: string;
  value: unknown;
};

export type ChartDataWrapper = {
  nodePoolName?: string;
  metricType: MetricType;
  datasets: ChartDataWithLabel[];
  yAxisUnit?: string;
  cardSize?: string;
  scale?: boolean;
  maxValue?: number;
};

export type MetricType = 'disk' | 'cpu' | 'memory' | 'net' | 'disk_device';

export interface LegendClickEventData {
  event: MouseEvent;
  legendItems: any;
}

export interface ExportAllChartsEventData {
  exportType: DownloadType;
  title: string;
  subtitle?: string;
}

export interface ExportChartEventData extends ExportAllChartsEventData {
  id: string;
}
