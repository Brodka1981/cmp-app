import {Component, CUSTOM_ELEMENTS_SCHEMA, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import * as moment from 'moment';
import {
  CardComponent,
  CmpModalInfoComponent,
  CurrencyFormatPipe,
  ModalService,
  ProfileService,
  TableMasterComponent,
  User
} from 'shared-lib';
import {WhitespacePipe} from '../../shared/pipe/whitespace.pipe';
import {ChargeService} from '../core/services/charge-service/charge.service';
import {Data} from '../mfeData';
import {ChargeContainerComponent} from '../views/consumption/charge-container/charge-container.component';
import {config} from '../views/consumption/charge-container/charge-list/model/configTab-table.model';

@Component({
  selector: 'aru-cmp-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.scss'],
  imports: [
    TranslocoModule,
    ChargeContainerComponent,
    TableMasterComponent,
    CardComponent,
    CurrencyFormatPipe,
    WhitespacePipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class BillingComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private chargeService = inject(ChargeService);
  private modalService = inject(ModalService);
  private profileService = inject(ProfileService);

  data: Data;
  configTable: any;
  readTransloco = 'BILLING_FILE';
  tableData: any;
  totalPriceSum: number = 0;
  numberOfCharges: number = 0;
  parameters: any = {};

  buttons: any = [
    {
      id: 1,
      text: '',
      skin: 'primary',
      hasBackground: true,
      kind: 'ghost',
      contentStart: {symbol: 'info'}
    }
  ];

  user: User;

  constructor() {
    this.user = this.profileService.userProfile;
  }

  ngOnInit() {
    const minDate = moment()
      .subtract(18, 'months')
      .startOf('day')
      .format('DD/MM/YYYY');
    const maxDate = moment().format('DD/MM/YYYY');
    this.configTable = config;
    this.tableData = {tableTemplateId: 'chargeTab'};
    let chargeDataFilter = this.configTable.filters.data.find(
      (item: any) => item.key == 'chargeData'
    );
    if (chargeDataFilter) {
      chargeDataFilter.filter_options.minDate = minDate;
      chargeDataFilter.filter_options.maxDate = maxDate;
    }
    const yesterdayMidnight = moment().subtract(1, 'day').startOf('day');
    const todayEndOfDay = moment().endOf('day');

    const formattedYesterdayMidnight = yesterdayMidnight.format(
      'YYYY-MM-DDTHH:mm:ssZ'
    );
    const formattedTodayEndOfDay = todayEndOfDay.format('YYYY-MM-DDTHH:mm:ssZ');

    this.configTable.api.parameters.filters[0].Values.From =
      formattedYesterdayMidnight;
    this.configTable.api.parameters.filters[0].Values.To =
      formattedTodayEndOfDay;
    this.parameters = {
      resourceId: this.data?.deploymentId
    };
  }

  getChargeDetail(event: any) {
    this.chargeService.selectedCharge = event.row;
    this.chargeService.dataSection = this.data.dataSection;
    this.router.navigate(
      [
        'charge/' +
          event.row.resourceId +
          '/' +
          event.row.chargeData +
          '/' +
          event.row.category
      ],
      {
        relativeTo: this.route
      }
    );
  }

  handleRow(event: any) {
    this.totalPriceSum = event.reduce(
      (sum: any, row: {totalPrice: any}) => sum + row.totalPrice,
      0
    );
    this.numberOfCharges = event.length;
  }

  toggleModal() {
    this.modalService.open(CmpModalInfoComponent, {
      data: {
        header: 'BILLING_FILE.BILLING.CHARGE_SUM_CARD.HEADER',
        title: 'BILLING_FILE.BILLING.CHARGE_SUM_CARD.TITLE',
        text: 'BILLING_FILE.BILLING.CHARGE_SUM_CARD.TEXT',
        size: 'lg'
      }
    });
  }
}
