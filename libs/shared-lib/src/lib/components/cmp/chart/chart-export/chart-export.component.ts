import {CUSTOM_ELEMENTS_SCHEMA, Component, OnInit, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {TranslocoObjectPipe} from '../../../../core/pipe/transloco-object.pipe';
import {ExportType} from '../../../../models/chart/chart.models';
import {
  MODAL_DATA,
  ModalButtonGenerator,
  ModalButtonInterface,
  ModalRef
} from '../../../../models/modal.models';
import {CmpModalComponent} from '../../modal/modal.component';

@Component({
  selector: 'cmp-chart-export',
  templateUrl: './chart-export.component.html',
  styleUrls: ['./chart-export.component.scss'],
  imports: [CmpModalComponent, TranslocoModule, TranslocoObjectPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpChartExportComponent implements OnInit {
  private _modalRef = inject(ModalRef);
  data = inject(MODAL_DATA);

  public radioButtons: any[] = [];
  public buttons: ModalButtonInterface[] = [];
  private _exportType: ExportType;

  ngOnInit(): void {
    this.createButtons();
    this.createRadioButtons();
  }

  selectExportType(event: any) {
    this._exportType = event?.detail?.selectedInputs[0]?.value;
    this.createButtons();
  }

  export = (): void => {
    if (this._exportType) {
      this._modalRef.close(this._exportType);
    }
  };

  private createButtons = (): void => {
    this.buttons = new ModalButtonGenerator()
      .createPrimaryButton(
        'SHELL_FILE.COMPONENTS.CHART.EXPORT.BTN_LABEL.EXPORT',
        '1',
        this.export,
        typeof this._exportType == 'undefined'
      )
      .createUndoButton(
        'SHELL_FILE.COMPONENTS.CHART.EXPORT.BTN_LABEL.CANCEL',
        '2',
        this.close
      );
  };

  private createRadioButtons = (): void => {
    this.radioButtons = [
      this.createRadioButton(
        0,
        'SHELL_FILE.COMPONENTS.CHART.EXPORT.XLS',
        'Excel'
      ),
      this.createRadioButton(1, 'SHELL_FILE.COMPONENTS.CHART.EXPORT.CSV', 'CSV')
    ];
  };

  private createRadioButton = (
    id: number,
    text: string,
    value: ExportType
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
