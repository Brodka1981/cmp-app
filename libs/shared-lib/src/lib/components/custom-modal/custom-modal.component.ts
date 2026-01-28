import {NgTemplateOutlet} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  ElementRef,
  Input,
  ViewChild,
  inject
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {Observable, isObservable} from 'rxjs';
import {
  ModalButtonGenerator,
  ModalButtonInterface
} from '../../models/modal.models';

@Component({
  selector: 'aru-custom-modal',
  templateUrl: './custom-modal.component.html',
  styleUrls: ['./custom-modal.component.scss'],
  imports: [
    NgTemplateOutlet,
    TranslocoModule,
    FormsModule,
    RxReactiveFormsModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CustomModalComponent {
  private translocoService = inject(TranslocoService);

  @ViewChild('customModal') modalContent!: any;
  @ViewChild('deleteInput') deleteKeyword!: ElementRef;
  @ViewChild('changeDefaultSelect') changeDefaultValue!: ElementRef;

  @Input() title: string;
  @Input() btnStylePosition = '';
  @Input() btnDismissKind = 'solid';
  @Input() btnDismissSkin = 'primary';
  @Input() btnCloseKind = 'ghost';
  @Input() btnCloseSkin = 'primary';
  @Input() hasHeader = true;

  @Input() btnDismissLabel = 'Dismiss';
  @Input() btnDismissCallBack?: (data?: any) => any;

  @Input() preventDefaultModalDismiss = false;

  @Input() btnCloseLabel = 'Close';
  @Input() btnCloseCallBack?: (data?: any) => any;

  @Input() childTemplate: any;
  @Input() childTemplateBottom: any;

  private _dismissDisabled = false;

  @Input()
  set btnDismissDisabled(value: boolean) {
    this._dismissDisabled = value;
    this.buttons = this.generateButtons();
  }

  get btnDismissDisabled(): boolean {
    return this._dismissDisabled;
  }

  @Input() deleteConfirmKeyword: boolean | undefined = undefined;
  @Input() showBtnClose = true;
  @Input() showButtons = true;
  @Input() btnCloseCustom = false;
  private _hasModalInputValid = true;

  @Input() set hasModalInputValid(value: boolean) {
    this._hasModalInputValid = value;
    this.deleteConfirmKeyword
      ? this.checkDismissDisabled()
      : (this.btnDismissDisabled = !value);
    this.buttons = this.generateButtons();
  }

  get hasModalInputValid(): boolean {
    return this._hasModalInputValid;
  }
  private __captchaKey = 'PROVISIONING_FILE.SHARED.DELETE.KEYWORD';

  get confirmKeyword(): string {
    return this.__captchaKey;
  }
  @Input() set deleteConfirmKeywordValue(value: string) {
    this.__captchaKey = value ?? this.__captchaKey;
  }

  childTemplateData: any;
  isOpen = false;
  modalDimension!: string;

  buttons: ModalButtonInterface[] = [];

  open(data?: any, modalDimension = 'md') {
    this.childTemplateData = data;
    this.isOpen = true;
    this.modalContent.nativeElement.size = modalDimension;
    this.modalContent.nativeElement.show();

    this.modalContent.nativeElement.renderOptions.host.onClose =
      this.close.bind(this, this.btnCloseCallBack);

    setTimeout(() => {
      this.buttons = this.generateButtons(this.deleteConfirmKeyword);

      document.removeEventListener(
        'keyup',
        this.modalContent.nativeElement.renderOptions.host
          .handleEventListenerKeyUp
      );
    }, 0);
  }

  close(closeCallBack?: () => void) {
    if (closeCallBack) {
      closeCallBack();
    } else {
      this.hideModal();
    }
  }

  async dismiss(dismissCallBack?: (data?: any) => void | Observable<boolean>) {
    if (dismissCallBack) {
      const dismissRes = await dismissCallBack();
      if (isObservable(dismissRes)) {
        dismissRes.subscribe({
          next: (res) => {
            if (res === true) {
              this.hideModal(true);
            }
          },
          error: (e) => {
            console.error(e);
          }
        });
      } else {
        this.hideModal(true);
      }
    } else {
      this.hideModal(true);
    }
  }

  private hideModal(fromDismiss = false) {
    if (fromDismiss && this.preventDefaultModalDismiss) return;

    this.modalContent.nativeElement.hide();
    this.isOpen = false;
  }

  checkDismissDisabled() {
    if (this.deleteConfirmKeyword) {
      this.btnDismissDisabled =
        this.translocoService.translate(this.confirmKeyword).toUpperCase() !==
          this.deleteKeyword?.nativeElement?.value ||
        this.hasModalInputValid === false;
    }
  }

  private generateButtons(disableDimiss?: boolean | undefined) {
    let buttons = [];
    if (this.btnDismissLabel) {
      buttons.push(
        new ModalButtonGenerator().createButton(
          this.btnDismissLabel,
          'dismiss',
          this.btnDismissSkin as any,
          this.btnDismissKind as any,
          this.dismiss.bind(this, this.btnDismissCallBack),
          (disableDimiss === true ? true : undefined) ??
            this.btnDismissDisabled ??
            true
        )[0]
      );
    }
    if (this.btnDismissLabel && this.btnCloseLabel && this.showBtnClose) {
      buttons.push(
        new ModalButtonGenerator().createButton(
          this.btnCloseLabel,
          'close',
          this.btnCloseSkin as any,
          this.btnCloseKind as any,
          this.close.bind(this, this.btnCloseCallBack)
        )[0]
      );
    }

    if (buttons.length === 0 && this.modalContent) {
      this.modalContent.nativeElement.hasFooter = false;
    }
    return buttons;
  }
}
