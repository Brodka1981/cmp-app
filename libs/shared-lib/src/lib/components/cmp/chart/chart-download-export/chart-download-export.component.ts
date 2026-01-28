import {CUSTOM_ELEMENTS_SCHEMA, Component, OnInit, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {TranslocoObjectPipe} from '../../../../core/pipe/transloco-object.pipe';
import {DownloadType, ExportType} from '../../../../models/chart/chart.models';
import {
  MODAL_DATA,
  ModalButtonGenerator,
  ModalButtonInterface,
  ModalRef
} from '../../../../models/modal.models';
import {CmpModalComponent} from '../../modal/modal.component';

@Component({
  selector: 'cmp-chart-download-export',
  templateUrl: './chart-download-export.component.html',
  styleUrls: ['./chart-download-export.component.scss'],
  imports: [CmpModalComponent, TranslocoModule, TranslocoObjectPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpChartDownloadExportComponent implements OnInit {
  private _modalRef = inject(ModalRef);
  data = inject(MODAL_DATA);

  public radioButtons1: any[] = [];
  public radioButtons2: any[] = [];
  public buttons: ModalButtonInterface[] = [];

  private _downloadType: DownloadType;
  private _exportType: ExportType;

  ngOnInit(): void {
    this.createButtons();
    this.createRadioButtons();
  }

  selectDownloadType(event: any) {
    this._downloadType = event?.detail?.selectedInputs[0]?.value;
  }

  selectExportType(event: any) {
    this._exportType = event?.detail?.selectedInputs[0]?.value;
    this.createButtons();
  }

  download = (): void => {
    if (this._downloadType || this._exportType)
      this._modalRef.close({
        downloadType: this._downloadType,
        exportType: this._exportType
      });
  };

  private createButtons = (): void => {
    this.buttons = new ModalButtonGenerator()
      .createPrimaryButton(
        'SHELL_FILE.COMPONENTS.CHART.DOWNLOAD.BTN_LABEL.EXPORT',
        '1',
        this.download,
        typeof this._exportType == 'undefined'
      )
      .createUndoButton(
        'SHELL_FILE.COMPONENTS.CHART.DOWNLOAD.BTN_LABEL.CANCEL',
        '2',
        this.close
      );
  };

  private createRadioButtons = (): void => {
    this.radioButtons1 = [
      this.createRadioButton(
        0,
        'SHELL_FILE.COMPONENTS.CHART.DOWNLOAD.JPG',
        'JPG'
      ),
      this.createRadioButton(
        1,
        'SHELL_FILE.COMPONENTS.CHART.DOWNLOAD.PNG',
        'PNG'
      )
    ];
    this.radioButtons2 = [
      this.createRadioButton(
        2,
        'SHELL_FILE.COMPONENTS.CHART.EXPORT.XLS',
        'Excel'
      ),
      this.createRadioButton(3, 'SHELL_FILE.COMPONENTS.CHART.EXPORT.CSV', 'CSV')
    ];
  };

  private createRadioButton = (
    id: number,
    text: string,
    value: DownloadType | ExportType
  ): any => {
    return {
      id: id,
      text: text,
      value: value
    };
  };

  close = (): void => {
    this._modalRef.close();
  };
}
