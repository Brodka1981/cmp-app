import {CUSTOM_ELEMENTS_SCHEMA, Component, OnInit, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {TranslocoObjectPipe} from '../../../../core/pipe/transloco-object.pipe';
import {DownloadType} from '../../../../models/chart/chart.models';
import {
  MODAL_DATA,
  ModalButtonGenerator,
  ModalButtonInterface,
  ModalRef
} from '../../../../models/modal.models';
import {CmpModalComponent} from '../../modal/modal.component';

@Component({
  selector: 'cmp-chart-download',
  templateUrl: './chart-download.component.html',
  styleUrls: ['./chart-download.component.scss'],
  imports: [CmpModalComponent, TranslocoModule, TranslocoObjectPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpChartDownloadComponent implements OnInit {
  private _modalRef = inject(ModalRef);
  data = inject(MODAL_DATA);

  public radioButtons: any[] = [];
  public buttons: ModalButtonInterface[] = [];

  private _downloadType: DownloadType;

  ngOnInit(): void {
    this.createButtons();
    this.createRadioButtons();
  }

  selectExportType(event: any) {
    this._downloadType = event?.detail?.selectedInputs[0]?.value;
    this.createButtons();
  }

  download = (): void => {
    this._modalRef.close(this._downloadType);
  };

  private createButtons = (): void => {
    this.buttons = new ModalButtonGenerator()
      .createPrimaryButton(
        'SHELL_FILE.COMPONENTS.CHART.DOWNLOAD.BTN_LABEL.EXPORT',
        '1',
        this.download,
        typeof this._downloadType == 'undefined'
      )
      .createUndoButton(
        'SHELL_FILE.COMPONENTS.CHART.DOWNLOAD.BTN_LABEL.CANCEL',
        '2',
        this.close
      );
  };

  private createRadioButtons = (): void => {
    this.radioButtons = [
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
  };

  private createRadioButton = (
    id: number,
    text: string,
    value: DownloadType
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
