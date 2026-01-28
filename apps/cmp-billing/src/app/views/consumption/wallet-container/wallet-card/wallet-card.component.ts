import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  Input,
  OnDestroy,
  OnInit,
  inject
} from '@angular/core';
import {AruButtonInterface} from '@morningstar/morningstar/elements';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {
  ButtonComponent,
  CardComponent,
  CmpLegacyService,
  CurrencyFormatPipe,
  ModalService,
  ProfileService,
  WebPageInfo
} from 'shared-lib';
import {WhitespacePipe} from '../../../../../shared/pipe/whitespace.pipe';
import {BillingService} from '../../../../billing.service';
import {Wallet} from '../model/wallet.model';

@Component({
  selector: 'aru-billing-wallet-card',
  templateUrl: './wallet-card.component.html',
  styleUrls: ['./wallet-card.component.scss'],
  imports: [
    TranslocoModule,
    CardComponent,
    ButtonComponent,
    CurrencyFormatPipe,
    WhitespacePipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class WalletCardComponent implements OnInit, OnDestroy {
  private billingService = inject(BillingService);
  private modalService = inject(ModalService);
  private translocoService = inject(TranslocoService);
  private legacyService = inject(CmpLegacyService);
  private profileService = inject(ProfileService);

  @Input() wallet!: Wallet;
  languageSubscription!: Subscription;
  currentLang: any;
  card: any;

  webPageInfo: WebPageInfo;
  webPageInfoSubject: Subscription;

  constructor() {
    this.webPageInfoSubject = this.profileService.WebPageInfo.subscribe(
      (data: WebPageInfo) => {
        this.webPageInfo = data;
      }
    );
  }

  isOpen: boolean = false;
  btn: AruButtonInterface[] = [];

  ngOnInit() {
    this.btn = [
      {
        id: 'rechargeWallet',
        text: this.translocoService.translate(
          'BILLING_FILE.BILLING.WALLET.RECHARGE'
        ),
        skin: 'primary',
        hasBackground: true
      }
    ];
  }

  ngOnDestroy() {
    this.webPageInfoSubject.unsubscribe();
  }

  toggleModal() {
    this.modalService.openInfo({
      header: this.translocoService.translate(
        'BILLING_FILE.BILLING.WALLET.HEADER'
      ),
      text: this.translocoService.translate('BILLING_FILE.BILLING.WALLET.TEXT'),
      title: this.translocoService.translate(
        'BILLING_FILE.BILLING.WALLET.TITLE'
      )
    });
  }

  handleSubmitButton(btn: any) {
    switch (btn.id) {
      case 'rechargeWallet':
        this.openCart();
        return;
      case 'info':
        this.toggleModal();
        return;
      default:
        return;
    }
  }

  getCart() {
    return (
      this.profileService.getPermissionRole() && this.webPageInfo.cartCompanyUrl
    );
  }

  openCart() {
    this.profileService.openCart();
  }
}
