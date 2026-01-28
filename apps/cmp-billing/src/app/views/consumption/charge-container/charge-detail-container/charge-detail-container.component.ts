import {Component, OnDestroy, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import * as moment from 'moment';
import {
  BreadcrumbComponent,
  BreadcrumbItem,
  BreadcrumbService,
  ButtonComponent,
  NavigationService,
  SectionHeaderComponent
} from 'shared-lib';
import {ChargeService} from '../../../../core/services/charge-service/charge.service';
import {Data} from '../../../../mfeData';
import {Charge} from '../model/charge.model';
import {ChargeDetailCardComponent} from './charge-detail-card/charge-detail-card.component';
import {ChargeDetailListComponent} from './charge-detail-list/charge-detail-list.component';

@Component({
  selector: 'aru-billing-charge-detail-container',
  templateUrl: './charge-detail-container.component.html',
  styleUrls: ['./charge-detail-container.component.scss'],
  imports: [
    TranslocoModule,
    BreadcrumbComponent,
    ButtonComponent,
    SectionHeaderComponent,
    ChargeDetailCardComponent,
    ChargeDetailListComponent
  ]
})
export class ChargeDetailContainerComponent implements OnDestroy {
  private chargeService = inject(ChargeService);
  private breadcrumbService = inject(BreadcrumbService);
  private translocoService = inject(TranslocoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private navigationService = inject(NavigationService);

  charge!: Charge;
  data: Data = {dataSection: '', deploymentId: '', projectName: ''};
  breadcrumbItems: BreadcrumbItem[] = [];
  timezone = -(new Date().getTimezoneOffset() / 60);
  contentStart = {
    symbol: 'arrow-left'
  };
  tab: boolean = false;

  constructor() {
    if (this.chargeService.selectedCharge) {
      this.charge = this.chargeService.selectedCharge;
      this.data.dataSection = this.chargeService.dataSection;
      this.chargeService.countBillSubj.next(this.charge.quantity);
    } else {
      let id = this.route.snapshot.params['id'];
      let chargeData = encodeURI(
        moment(this.route.snapshot.params['chargeData'])
          .utcOffset(this.timezone)
          .format()
      );
      let category = this.route.snapshot.params['category'];
      this.chargeService
        .getSingleCharges(id, chargeData, category)
        .subscribe((resp) => {
          if (resp) {
            this.charge = resp?.body.find(
              (item: Charge) => item.resourceId == id
            );
            this.chargeService.selectedCharge = this.charge;
            this.chargeService.countBillSubj.next(this.charge.quantity);
          }
        });
    }
  }

  ngOnInit() {
    this.setBreadcrumb();
    /* if (!this.data?.dataSection) {
      this.breadcrumbItems = [
        {
          label: this.translocoService.translate(`BILLING_FILE.BILLING.TITLE`),
          url: '/billing/wallet/consumption',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `BILLING_FILE.BILLING.CHARGE_DETAIL.TITLE`
          ),
          url: '',
          queryParams: {},
          active: true
        }
      ];
    } else {
      this.breadcrumbItems = [
        {
          label: this.translocoService.translate(
            `BILLING_FILE.BILLING.CHARGE_DETAIL.PROJECT`
          ),
          url: '/provisioning/project',
          queryParams: {},
          active: false
        },
        {
          label: this.data?.projectName,
          url: `/provisioning/project/${this.data.deploymentId}`,
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `BILLING_FILE.BILLING.CHARGE_DETAIL.TITLE`
          ),
          url: '',
          queryParams: {},
          active: true
        }
      ];
    }

    this.breadcrumbService.setBreadcrumb(this.breadcrumbItems); */
  }

  setBreadcrumb() {
    this.tab = this.data?.dataSection ? true : false;
    if (!this.tab) {
      this.breadcrumbItems = [
        {
          label: this.translocoService.translate(`BILLING_FILE.BILLING.TITLE`),
          url: '/billing/wallet/consumption',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `BILLING_FILE.BILLING.CHARGE_DETAIL.TITLE`
          ),
          url: '',
          queryParams: {},
          active: true
        }
      ];
    }
  }

  goToBack() {
    this.navigationService.goBack('/billing/wallet/consumption');
  }

  ngOnDestroy(): void {
    this.breadcrumbService.setBreadcrumb([]);
  }
}
