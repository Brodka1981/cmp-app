import {NgClass} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TemplateRef,
  ViewChild,
  inject
} from '@angular/core';
import {AruMenu} from '@morningstar/morningstar/elements';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {Guid} from 'guid-typescript';
import {
  actionsChartMenu,
  sizeRadioOptionsLDefault
} from '../../../../models/chart/chart.constants';
import {
  ChartCardConfig,
  CmpChartConfiguration,
  DownloadType,
  ExportChartEventData,
  ExportType,
  ModalConfig,
  Option
} from '../../../../models/chart/chart.models';
import {ChartService} from '../../../../services/chart-service/chart.service';
import {EventBusService} from '../../../../services/event-bus/event-bus.service';
import {ModalService} from '../../../../services/modal/modal.service';
import {CmpChartDownloadComponent} from '../chart-download/chart-download.component';
import {CmpChartExportComponent} from '../chart-export/chart-export.component';
import {CmpChartComponent} from '../chart.component';

@Component({
  selector: 'cmp-chart-card',
  templateUrl: './chart-card.component.html',
  styleUrls: ['./chart-card.component.scss'],
  imports: [NgClass, CmpChartComponent, TranslocoModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpChartCardComponent implements OnInit {
  protected readonly translocoService = inject(TranslocoService);
  protected readonly chartService = inject(ChartService);
  protected readonly eventBusService = inject(EventBusService);
  protected readonly modalService = inject(ModalService);

  @ViewChild('actionsChartMenuEl') actionsChartMenuEl!: ElementRef;
  @Input() headerTemplate!: TemplateRef<any>;
  @Output() exportData = new EventEmitter();
  @Input() chartVisible: boolean = true;
  @Input() timeUnit: any = '';
  @Input() xLabel: string = '';
  @Input() yLabel: string = '';
  @Input() cardConfig: ChartCardConfig;
  @Input() chartConfig!: CmpChartConfiguration;
  @Input() sizeRadioOptions: Option[] = sizeRadioOptionsLDefault;
  @Input() infoModal?: ModalConfig;

  public chartId = Guid.create().toString();

  actionsChartMenu: any[] = actionsChartMenu;

  cardSize: string = 'col-12';

  ngOnInit(): void {
    this.sizeRadioOptions = this.sizeRadioOptions.map((radio: any) => ({
      ...radio,
      text: this.translocoService.translate(radio.text)
    }));
  }

  toggleInfoModal(event: any) {
    if (event.target.localName === 'aru-card')
      this.modalService.openInfo({
        header: this.cardConfig.modalInfoHeader,
        text: this.cardConfig.modalInfoText,
        title: this.cardConfig.modalInfoTitle
      });
  }

  toggleModal(e: any, type: string) {
    //check necessary because info modal would be triggered on every submit due to bubbling
    if (e.target.localName === 'aru-button') {
      switch (type) {
        case 'download':
          this.modalService.open(CmpChartDownloadComponent, {
            callback: (result: DownloadType) => {
              if (result) {
                const exportChartEvent: ExportChartEventData =
                  this.getExportChartEventData(result);
                this.eventBusService.exportChart.next(exportChartEvent);
              }
            }
          });
          break;
        case 'export':
          this.modalService.open(CmpChartExportComponent, {
            callback: (result: ExportType) => {
              if (result) {
                this.exportData.emit({type: result, chartDataWrapper: this});
              }
            }
          });
          break;
      }
    }
    this.toggleMenu();
  }

  protected getExportChartEventData(
    downloadType: DownloadType
  ): ExportChartEventData {
    return {
      id: <string>this.chartId,
      exportType: downloadType,
      title: this.cardConfig.title
    };
  }

  handleFullScreen() {
    this.chartService.fullscreen(
      this.translocoService.translate(this.cardConfig.title),
      this.chartConfig,
      '',
      this.headerTemplate
    );
  }

  sizeChange(event: any) {
    if (event.detail.selectedInputs.length) {
      this.cardSize = 'col-' + event.detail.selectedInputs[0]?.value;
    }
    this.toggleMenu();
  }

  toggleMenu() {
    if (this.actionsChartMenuEl?.nativeElement) {
      // checks if handleChartMenu has a native element
      const menu = this.actionsChartMenuEl.nativeElement as AruMenu; // gets the native element as an AruMenu
      // const navbar = this.navbarMenuEnd.nativeElement as AruMenu; // gets the native element as an AruMenu
      if (menu.menuItems?.length) {
        // checks if navbar has any menu item references
        [...menu.menuItems].forEach((menu: any) => {
          if (menu?.shadowRoot) {
            // checks if menu has a shadow root
            const buttonMenu = menu.shadowRoot.querySelector('aru-button-menu'); // gets the aru-button-menu element inside the shadow root
            if (buttonMenu?.isActive) {
              // checks if the button menu is active
              buttonMenu.togglePanel(); // toggles the panel of the button menu
            }
          }
        });
      }
    }
  }
}
