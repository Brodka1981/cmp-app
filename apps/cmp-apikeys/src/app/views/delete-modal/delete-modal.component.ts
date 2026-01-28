import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  OnDestroy,
  ViewChild,
  inject
} from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {Subscription, debounceTime, distinctUntilChanged} from 'rxjs';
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
  selector: 'cmp-delete-modal',
  templateUrl: './delete-modal.component.html',
  styleUrls: ['./delete-modal.component.scss'],
  imports: [TranslocoModule, SharedLibModule, FormsModule, ReactiveFormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DeleteModalComponent implements OnDestroy {
  private _modalRef = inject(ModalRef);
  private toastService = inject(ToastService);
  private apikeysService = inject(ApikeysService);
  data = inject(MODAL_DATA);

  formBuilder = inject(FormBuilder);
  translocoService = inject(TranslocoService);
  public keyNames: string[];
  public keyIds: string[];
  readonly KEYWORD = 'keyword';

  @ViewChild('cmpModal') cmpModal!: any;

  keyConfig = this.formBuilder.group({
    keyword: ['', []]
  });

  formChangeSubscription: Subscription;

  constructor() {
    const data = this.data;

    this.keyIds = data.keyIds ?? [];
    this.keyNames = data.keyNames ?? [];

    this.formChangeSubscription = this.keyConfig.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe((value: any) => {
        const isValid = this.isKeywordValid();
        if (isValid) {
          this.setBtnDeleteDisableAttribute(false);
        } else {
          this.setBtnDeleteDisableAttribute(true);
        }
      });
  }

  setBtnDeleteDisableAttribute(bool: boolean) {
    if (!this.buttons.length) {
      return;
    }
    const indexDeleteBtn = this.cmpModal.buttons.findIndex(
      (x: any) => x.id === 'delete'
    );
    this.cmpModal.buttons[indexDeleteBtn].disabled = bool;
    const correctBtns = this.cloneObj(this.cmpModal.buttons);
    // force  onChange hook by changing in
    this.cmpModal.buttons = [...correctBtns];
  }

  cloneObj(obj: any) {
    if (!obj) return obj;
    const clone = JSON.parse(JSON.stringify(obj));
    return clone;
  }

  public isKeywordValid(): boolean {
    const keywordControl = this.keyConfig.get(this.KEYWORD);
    if (!keywordControl) {
      return false;
    }
    const correctKeyword = this.translocoService.translate(
      'APIKEYS_FILE.SHARED.MODAL.DELETE_MODAL.KEYWORD'
    );
    return keywordControl.value === correctKeyword;
  }

  public deleteIfValid(): any {
    const keywordControl = this.keyConfig.get(this.KEYWORD);
    if (!keywordControl) {
      return;
    }
    const correctKeyword = this.translocoService.translate(
      'APIKEYS_FILE.SHARED.MODAL.DELETE_MODAL.KEYWORD'
    );
    const valid = keywordControl.value === correctKeyword;

    if (valid) {
      const id = this.keyIds[0];
      const language = this.translocoService.getActiveLang();
      const successMessage = this.translocoService.translate(
        'APIKEYS_FILE.SHARED.MODAL.DELETE_MODAL.SUCCESS_MESSAGE',
        {name: this.keyNames[0]},
        language
      );
      const errorMessage = this.translocoService.translate(
        'APIKEYS_FILE.SHARED.MODAL.DELETE_MODAL.ERROR_MESSAGE',
        {name: this.keyNames[0]},
        language
      );
      this.apikeysService.deleteApiKey(id).subscribe({
        next: (res: any) => {
          this.toastService.showToast(successMessage, ToastLevelEnum.Success);
          this.apikeysService.refreshTable(this.keyIds[0]);
          this._modalRef.close();
        },
        error: (err: any) => {
          this.toastService.showToast(errorMessage, ToastLevelEnum.Danger);
          this._modalRef.close();
        }
      });
    }
  }

  public close = (): void => {
    this._modalRef.close();
  };

  ngOnDestroy() {
    if (this.formChangeSubscription) {
      this.formChangeSubscription.unsubscribe;
    }
  }

  public buttons: ModalButtonInterface[] = [
    {
      id: 'delete',
      text: 'APIKEYS_FILE.SHARED.MODAL.DELETE_MODAL.BTN_CONFIRM',
      skin: 'danger',
      disabled: true,
      hasBackground: true,
      kind: 'solid',
      callback: this.deleteIfValid.bind(this)
    },
    {
      id: 'cancel',
      text: 'APIKEYS_FILE.SHARED.MODAL.DELETE_MODAL.BTN_CANCEL',
      skin: 'primary',
      hasBackground: true,
      kind: 'ghost',
      callback: this.close.bind(this)
    }
  ];
}
