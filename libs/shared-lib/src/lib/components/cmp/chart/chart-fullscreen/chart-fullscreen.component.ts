import {NgTemplateOutlet} from '@angular/common';
import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {FullscreenChartEventData as FullscreenChartData} from '../../../../models/chart/chart.models';
import {CmpChartComponent} from '../chart.component';
@Component({
  selector: 'cmp-chart-fullscreen',
  templateUrl: './chart-fullscreen.component.html',
  styleUrls: ['./chart-fullscreen.component.scss'],
  imports: [NgTemplateOutlet, CmpChartComponent, TranslocoModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpChartFullscreenComponent {
  @Input() data: FullscreenChartData;

  public get showHeader(): boolean {
    return this.data.headerTemplate != null;
  }

  public close() {
    this.data.overlayRef.detach();
  }
}
