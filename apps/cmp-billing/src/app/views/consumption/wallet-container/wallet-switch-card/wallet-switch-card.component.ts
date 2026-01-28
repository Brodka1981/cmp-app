import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  Input,
  OnInit,
  inject
} from '@angular/core';
import {AruButtonInterface} from '@morningstar/morningstar/elements';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {CardComponent, CurrencyFormatPipe, ModalService} from 'shared-lib';
import {WhitespacePipe} from '../../../../../shared/pipe/whitespace.pipe';
import {BillingService} from '../../../../billing.service';
import {UserType} from '../model/userType.enum';
import {Wallet} from '../model/wallet.model';

@Component({
  selector: 'aru-billing-wallet-switch-card',
  templateUrl: './wallet-switch-card.component.html',
  styleUrls: ['./wallet-switch-card.component.scss'],
  imports: [TranslocoModule, CardComponent, CurrencyFormatPipe, WhitespacePipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class WalletSwitchCardComponent implements OnInit {
  private billingService = inject(BillingService);
  private modalService = inject(ModalService);
  private translocoService = inject(TranslocoService);

  @Input() wallet!: Wallet;
  languageSubscription!: Subscription;
  currentLang: any;

  isOpen: boolean = false;
  header: string = '';
  buttons: AruButtonInterface[] = [
    {
      id: '1',
      text: '',
      skin: 'primary',
      hasBackground: true,
      kind: 'ghost',
      contentStart: {symbol: 'info'}
    }
  ];

  ngOnInit() {
    this.header =
      this.wallet?.userType === UserType.Online
        ? this.translocoService.translate(
            'BILLING_FILE.BILLING.WALLET.FIDO_TITLE'
          )
        : this.translocoService.translate(
            'BILLING_FILE.BILLING.WALLET.PLAFOND_TITLE'
          );
  }

  toggleModal() {
    this.modalService.openInfo({
      header: this.translocoService.translate(
        'BILLING_FILE.BILLING.WALLET.HEADER'
      ),
      title:
        this.wallet?.userType === UserType.Online
          ? this.translocoService.translate(
              'BILLING_FILE.BILLING.WALLET.FIDO_TITLE'
            )
          : this.translocoService.translate(
              'BILLING_FILE.BILLING.WALLET.PLAFOND_TITLE'
            ),
      text:
        this.wallet?.userType === UserType.Online
          ? this.translocoService.translate(
              'BILLING_FILE.BILLING.WALLET.FIDO_TEXT'
            )
          : this.translocoService.translate(
              'BILLING_FILE.BILLING.WALLET.PLAFOND_TEXT'
            )
    });
  }
}
