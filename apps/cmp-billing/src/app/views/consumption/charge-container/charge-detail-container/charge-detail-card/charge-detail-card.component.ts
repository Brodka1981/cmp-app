import {BillingService} from '@/apps/cmp-billing/src/app/billing.service';
import {ChargeService} from '@/apps/cmp-billing/src/app/core/services/charge-service/charge.service';
import {Data} from '@/apps/cmp-billing/src/app/mfeData';
import {NgTemplateOutlet} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectorRef,
  Component,
  Input,
  inject
} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {Subscription, tap} from 'rxjs';
import {
  CardComponent,
  CurrencyFormatPipe,
  LocalizedDatePipe,
  ProfileService,
  ModalService,
  User
} from 'shared-lib';
import {WhitespacePipe} from '../../../../../../shared/pipe/whitespace.pipe';
import {Charge} from '../../model/charge.model';
import {infoCard} from '../model/config-card.model';

@Component({
  selector: 'aru-billing-charge-detail-card',
  templateUrl: './charge-detail-card.component.html',
  styleUrls: ['./charge-detail-card.component.scss'],
  imports: [
    TranslocoModule,
    CardComponent,
    NgTemplateOutlet,
    CurrencyFormatPipe,
    LocalizedDatePipe,
    WhitespacePipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ChargeDetailCardComponent {
  private billingService = inject(BillingService);
  private chargeService = inject(ChargeService);
  private profileService = inject(ProfileService);
  private cd = inject(ChangeDetectorRef);
  private modalService = inject(ModalService);
  private translocoService = inject(TranslocoService);
  private router = inject(Router);

  @Input() cardType: string = '';
  @Input() charge!: Charge;
  @Input() data: Data;

  card: any = structuredClone(infoCard);
  isOpen: boolean = false;
  isLink: boolean = false;

  languageSubscription!: Subscription;
  currentLang: any;
  totalCount: string | null;
  noDetailTypologyResource: string[] = [
    'ElasticIp',
    'Snapshot',
    'SSHKey',
    'APIKey',
    'vpcPeeringRoute'
  ];

  user: User;

  constructor() {
    this.user = this.profileService.userProfile;
  }

  ngOnInit(): void {
    this.noDetailTypologyResource = this.noDetailTypologyResource.map(
      (item) => (item = item.toUpperCase())
    );
    this.chargeService.countBillSubj.subscribe((value) => {
      if (value) {
        this.totalCount = value;
        this.cd.detectChanges();
      }
    });

    this.chargeService
      .getNewCMPActiveServices()
      .pipe(
        tap((resp: any) => {
          this.chargeService.activeServices = resp.body;
          this.isLink = this.checkOptionalLink(
            this.charge.typologyId,
            this.charge.resourceId
          );
        })
      )
      .subscribe();

    this.isLink = this.checkOptionalLink(
      this.charge.tipologyId,
      this.charge.resourceId
    );

    switch (this.cardType) {
      case 'infoTemplate':
        this.card.title = 'BILLING.CHARGE_DETAIL.INFO.TITLE';
        break;
      case 'amountTemplate':
        this.card.title = this.data?.dataSection
          ? 'BILLING.CHARGE_DETAIL.AMOUNT.TITLE_MFE'
          : 'BILLING.CHARGE_DETAIL.AMOUNT.TITLE';
        break;
      default:
        break;
    }

    this.billingService.getCurrentLang().subscribe((lang) => {
      this.currentLang = lang;
    });
  }

  openOptionalLink(charge: Charge) {
    let u = this.chargeService.getResourcePath(charge.resourceId);
    const optionalLink = u;
    localStorage.setItem('optionalLink', optionalLink);
    this.router.navigate([optionalLink]);
  }

  checkOptionalLink(typologyRes: string, resourceId: string) {
    const selectedResource = this.chargeService.selectedCharge;
    let resourceDetailAction = null;

    if (selectedResource)
      resourceDetailAction = selectedResource.actions.find(
        (a: any) => a.key === 'resourceDetail'
      );

    if (resourceDetailAction) return !resourceDetailAction.disabled;

    return (
      !this.noDetailTypologyResource.includes(
        typologyRes.toLocaleUpperCase()
      ) &&
      this.chargeService.activeServices &&
      !!this.chargeService.activeServices.find((item) => item.id == resourceId)
    );
  }

  toggleModal() {
    if (!this.data?.dataSection) {
      this.modalService.openInfo({
        header: this.translocoService.translate(
          'BILLING_FILE.BILLING.CHARGE_DETAIL.MODAL.TITLE'
        ),
        title:
          this.cardType === 'amountTemplate'
            ? this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE_DETAIL.MODAL.AMOUNT_TITLE'
              )
            : this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE_DETAIL.MODAL.INFO_TITLE'
              ),
        text:
          this.cardType === 'amountTemplate'
            ? this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE_DETAIL.MODAL.AMOUNT_TEXT'
              )
            : this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE_DETAIL.MODAL.INFO_TEXT'
              )
      });
    } else {
      this.modalService.openInfo({
        header: this.translocoService.translate(
          'BILLING_FILE.BILLING.CHARGE_DETAIL.MODAL.TITLE'
        ),
        title:
          this.cardType === 'amountTemplate'
            ? this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE_DETAIL.MODAL.AMOUNT_TITLE_MFE'
              )
            : this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE_DETAIL.MODAL.INFO_TITLE'
              ),
        text:
          this.cardType === 'amountTemplate'
            ? this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE_DETAIL.MODAL.AMOUNT_TEXT'
              )
            : this.translocoService.translate(
                'BILLING_FILE.BILLING.CHARGE_DETAIL.MODAL.INFO_TEXT'
              )
      });
    }
  }
}
