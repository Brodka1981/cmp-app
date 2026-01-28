import { ItemsList } from "@ng-select/ng-select/lib/items-list";

export class Chart {
    // axis?: AxisInterface;
    series: AruChartSeries;
    text?: TextChart;
    style?: StyleChart;
    // xAxis?: AxisInterface | Array<AxisInterface>;
    // yAxis?: AxisInterface | Array<AxisInterface>;
    // grid?: GridInterface;
    legend?: boolean;
    tooltip?: boolean;
    // gaugeSeries?: GaugeInterface | Array<GaugeInterface>;
    // breakpoints?: ScreenBreakpointsOptionsInterface<AruChartInterface>;
    constructor(type:string, data: DataSeries | Array<number | string> | Array<DataSeries>, text: TextChart = {}, showLegend: boolean = false, showTooltip: boolean = false, donutTitle: boolean = false){

        this.series = new AruChartSeries(type, data);
        this.legend = showLegend;
        this.tooltip = showTooltip;
        if(type === "donut")
            this.text = {...text, top: "center", left: "center"}
        else 
            this.text = text;
    }
    getTitleCenter(){

    }
}

export class LegendArray{
    legend:  Array<LegendElement> = [];
    constructor(data:DataSeries[] = []) {
        if(data.length)
            data.forEach(element => {
                if(element?.itemStyle?.color)
                    element.legend = {...element.legend, color: element?.itemStyle?.color}
                if(element.legend)
                    this.legend.push(element.legend);
            });
    }
}

export interface LegendElement{
    name?:string;
    value?: string;
    color?:string;
}
export class AruChartSeries {
    type: "pie" | "bar" | "line";
    label?: LabelChart;
    data:
        DataSeries
      | Array<number | string>
      | Array<DataSeries>;
    /* Used for more rows chart */
    xAxisIndex?: number;
    /* Positioning style */
    left?: string;
    right?: string;
    top?: string;
    bottom?: string;
    center?: string;
    /* Used for Donut chart (percentage of radius)*/ 
    radius?: Array<string>;
    /* Used for more rows chart */
    yAxisIndex?: number;
    itemStyle?: ItemStyle;

    constructor(type:string, data: DataSeries | Array<number | string> | Array<DataSeries>){
        switch(type){
            case "pie":
                this.type = "pie";
                this.data = data;
                this.top = "center";
                this.center = "center";
                this.label = {show: false}
                break;

            case "donut":
                this.type = "pie";
                this.data = data;
                this.top = "center";
                this.center = "center";
                this.radius = ["60%", "100%"];
                this.label = {show: false}
                break;

            default:
                this.type = "pie";
                this.data = data;
                this.top = "top";
                this.center = "center";
                this.label = {show: false}
                break;
        }
    }
}

export interface DataSeries {
    value?: string | number;
    name?: string;
    itemStyle?: ItemStyle;
    label?: LabelChart;
    legend?:LegendElement
}


interface ItemStyle {
    color?: string;
    borderColor?: string;
    borderWidth?: number;
    borderType?: 'solid' | 'dotted' | 'dashed';
    width?: number | string;
}

interface LabelChart {
    fontSize?: number;
    fontWeight?: string;
    color?: string;
    show?:boolean;
}
export class TextChart {
    text?: string;
    subtext?: string;
    textStyle?: StyleTextChart;
    subtextStyle?: StyleTextChart;
    left?: string;
    top?: string;
    show?: boolean;
    fontSize?: number;
    
    constructor(title: string = '', subtitle: string = '', titleStyle: StyleTextChart = {}, subtitleStyle: StyleTextChart = {}){
        this.text = title;
        this.subtext = subtitle;
        this.textStyle = titleStyle;
        this.subtextStyle = subtitleStyle;
        this.show = !!this.text || !!this.subtext;
    }

}
export interface StyleTextChart {
    color?: string;
    fontSize?: number | string;
    fontWeight?: 'normal' | 'bold' | 'bolder' | 'lighter' | number;
}
interface StyleChart {
   backgroundColor?: string;
   borderColor?: string;
   textColor?: string;
   /* The height of the chart: a number (as pixels) or a string (as a percentage, pixels or em). */
   height?: number | string;
   /* The width of the chart: a number (as pixels) or a string (as a percentage, pixels or em). */
   width?: number | string;
   borderWidth?: string;
   /* Size of line chart */
   lineWidth?: number;
   /* Color of the area chart */
//    areaColor?: string;
   lineColor?: string;
   symbolSize?: number;
   /* Show the area of area chart */
//    showLineChartArea?: boolean;
   /* line chart */
   smooth?: boolean;
   focus?: 'self' | 'series' | 'none';
   focusAreaColor?: string;
   lineFocusColor?: string;
}