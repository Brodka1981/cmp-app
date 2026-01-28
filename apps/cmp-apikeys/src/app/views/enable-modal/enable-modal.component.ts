import {Component, CUSTOM_ELEMENTS_SCHEMA, inject} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {
  MODAL_DATA,
  ModalButtonInterface,
  ModalRef,
  SharedLibModule,
  ToastLevelEnum,
  ToastService
} from 'shared-lib';
import {ApikeysService} from '../../service/apikeys-service/apikeys.service';

@Component({
  selector: 'cmp-enable-modal',
  templateUrl: './enable-modal.component.html',
  styleUrls: ['./enable-modal.component.scss'],
  imports: [TranslocoModule, SharedLibModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class EnableModalComponent {
  private toastService = inject(ToastService);
  private apikeysService = inject(ApikeysService);
  private _modalRef = inject(ModalRef);
  data = inject(MODAL_DATA);

  translocoService = inject(TranslocoService);
  public keyNames: string[];
  public keyIds: string[];

  constructor() {
    const data = this.data;

    this.keyIds = data.keyIds ?? [];
    this.keyNames = data.keyNames ?? [];
  }

  public enableIfValid(): any {
    const id = this.keyIds[0];
    const language = this.translocoService.getActiveLang();
    const successMessage = this.translocoService.translate(
      'APIKEYS_FILE.SHARED.MODAL.ENABLE_MODAL.SUCCESS_MESSAGE',
      {name: this.keyNames[0]},
      language
    );
    const errorMessage = this.translocoService.translate(
      'APIKEYS_FILE.SHARED.MODAL.ENABLE_MODAL.ERROR_MESSAGE',
      {name: this.keyNames[0]},
      language
    );
    this._modalRef.close();
    this.apikeysService.enableApiKey(id).subscribe({
      next: (res: any) => {
        this.toastService.showToast(successMessage, ToastLevelEnum.Success);
        this.apikeysService.refreshTable(this.keyIds[0]);
      },
      error: (err: any) => {
        this.toastService.showToast(errorMessage, ToastLevelEnum.Danger);
      }
    });
  }

  public close = (): void => {
    this._modalRef.close();
  };

  public buttons: ModalButtonInterface[] = [
    {
      id: 'enable',
      text: 'APIKEYS_FILE.SHARED.MODAL.ENABLE_MODAL.BTN_CONFIRM',
      skin: 'primary',
      hasBackground: true,
      kind: 'solid',
      callback: this.enableIfValid.bind(this)
    },
    {
      id: 'cancel',
      text: 'APIKEYS_FILE.SHARED.MODAL.ENABLE_MODAL.BTN_CANCEL',
      skin: 'primary',
      hasBackground: true,
      kind: 'ghost',
      callback: this.close.bind(this)
    }
  ];
}
