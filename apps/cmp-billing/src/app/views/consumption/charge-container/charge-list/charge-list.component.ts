import {CUSTOM_ELEMENTS_SCHEMA, Component, Input, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {
  CardComponent,
  CmpModalInfoComponent,
  Configuration,
  CurrencyFormatPipe,
  ModalService,
  PageModel,
  ProfileService,
  TableMasterComponent,
  User
} from 'shared-lib';
import {WhitespacePipe} from '../../../../../shared/pipe/whitespace.pipe';
import {ChargeService} from '../../../../core/services/charge-service/charge.service';
import {config} from './model/config-table.model';

@Component({
  selector: 'aru-billing-charge-list',
  templateUrl: './charge-list.component.html',
  styleUrls: ['./charge-list.component.scss'],
  imports: [
    TranslocoModule,
    TableMasterComponent,
    CardComponent,
    CurrencyFormatPipe,
    WhitespacePipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ChargeListComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private chargeService = inject(ChargeService);
  private modalService = inject(ModalService);
  private profileService = inject(ProfileService);

  @Input() data: any = {};
  page = new PageModel();
  pageLimitOptions = [
    {value: 8, name: 8},
    {value: 15, name: 15},
    {value: 25, name: 25},
    {value: 50, name: 50}
  ];

  configTable: any;
  readTransloco = 'BILLING_FILE';
  isOpen: boolean = false;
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

  totalPriceSum: number = 0;
  numberOfCharges: number = 0;
  tableData: any;

  showFilter: boolean = true;
  timezone = -(new Date().getTimezoneOffset() / 60);
  parameters: any = {};

  user: User;

  constructor() {
    this.user = this.profileService.userProfile;
    this.configTable = config;
    this.tableData = {tableTemplateId: 'charge'};
  }

  getChargeDetail(event: any) {
    this.chargeService.selectedCharge = event.row;
    this.chargeService.dataSection = this.data;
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

  handleTableColumnActions(event: any) {
    if (
      event.more.key === 'name' &&
      event.row.actions.find((item: any) => item.key == 'resourceDetail')
    ) {
      const parentcategoryId = event.row.categoryId;
      const parentId = event.row.parentId;
      const parentTypology = event.row.parentTypology == 'vpcs'? 'vpc': event.row.parentTypology;
      const parentName = event.row.parentName;
      const categoryId = event.row.categoryId;
      const typology =
        event.row.category && event.row.category == 'Storage'
          ? 'blockStorage'
          : event.row.category;
      const typologyId = event.row.tipologyId;
      const category = event.row.category;
      const deploymentId = event.row.resourceId;
      const location = event.row.dataCenter;
      let nameTypology = event.row.title
        ? '&nameTypology=PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.' +
          event.row.title.split('.')[event.row.title.split('.').length - 1]
        : '';

         let u;
      if(parentId && parentcategoryId){
        nameTypology = 'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.' + parentTypology.toUpperCase();
        if (category == 'Storage')
          u = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/blockStorage/deployment/${location}/typology-child/${typologyId}/deployment-child/${deploymentId}?typologies=Storage&deploymentName=PROVISIONING_FILE.PROVISIONING.MANAGE.STORAGE.BLOCK_STORAGE.DETAIL.TITLE&typologyParent=blockStorage&deploymentParentId=${location}`;
        else
          u = `${Configuration.host}/#/provisioning/deployments/category/${parentcategoryId}/typology/${parentTypology}/deployment/${parentId}/typology-child/${typologyId}/deployment-child/${deploymentId}?typologies=${category}&nameTypology=${nameTypology}&deploymentName=${parentName}&deploymentRootId=${parentcategoryId}&typologyParent=${parentTypology}&deploymentParentId=${parentId}`
      }else if (category == 'Storage')
        u = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/blockStorage/deployment/${location}/typology-child/${typologyId}/deployment-child/${deploymentId}?typologies=Storage&deploymentName=PROVISIONING_FILE.PROVISIONING.MANAGE.STORAGE.BLOCK_STORAGE.DETAIL.TITLE&typologyParent=blockStorage&deploymentParentId=${location}`;
      else
        u = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/${typologyId}/deployment/${deploymentId}?typologies=${category}${nameTypology}`;
      event.row.optionalLink = u;
      window.location.href = event.row.optionalLink;
    }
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
