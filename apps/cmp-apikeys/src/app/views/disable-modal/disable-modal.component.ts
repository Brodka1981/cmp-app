import {
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectionStrategy,
  Component,
  inject
} from '@angular/core';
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
  selector: 'cmp-disable-modal',
  templateUrl: './disable-modal.component.html',
  styleUrls: ['./disable-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslocoModule, SharedLibModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DisableModalComponent {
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

  cloneObj(obj: any) {
    if (!obj) return obj;
    const clone = JSON.parse(JSON.stringify(obj));
    return clone;
  }

  public disableIfValid(): any {
    const id = this.keyIds[0];
    const language = this.translocoService.getActiveLang();
    const successMessage = this.translocoService.translate(
      'APIKEYS_FILE.SHARED.MODAL.DISABLE_MODAL.SUCCESS_MESSAGE',
      {name: this.keyNames[0]},
      language
    );
    const errorMessage = this.translocoService.translate(
      'APIKEYS_FILE.SHARED.MODAL.DISABLE_MODAL.ERROR_MESSAGE',
      {name: this.keyNames[0]},
      language
    );
    this._modalRef.close();
    this.apikeysService.disableApiKey(id).subscribe({
      next: (res: any) => {
        this.apikeysService.refreshTable(this.keyIds[0]);
        this.toastService.showToast(successMessage, ToastLevelEnum.Success);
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
      id: 'disable',
      text: 'APIKEYS_FILE.SHARED.MODAL.DISABLE_MODAL.BTN_CONFIRM',
      skin: 'primary',
      hasBackground: true,
      kind: 'solid',
      callback: () => this.disableIfValid()
    },
    {
      id: 'cancel',
      text: 'APIKEYS_FILE.SHARED.MODAL.DISABLE_MODAL.BTN_CANCEL',
      skin: 'primary',
      hasBackground: true,
      kind: 'ghost',
      callback: () => this.close()
    }
  ];
}
