import {Component, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {
  AlertComponent,
  KnowledgeBaseService,
  SectionHeaderComponent
} from 'shared-lib';
import {ChargeContainerComponent} from './charge-container/charge-container.component';
import {ResourceContainerComponent} from './resource-container/resource-container.component';
import {WalletContainerComponent} from './wallet-container/wallet-container.component';

@Component({
  selector: 'aru-cmp-consumption',
  templateUrl: './consumption.component.html',
  styleUrls: ['./consumption.component.scss'],
  imports: [
    TranslocoModule,
    SectionHeaderComponent,
    AlertComponent,
    WalletContainerComponent,
    ResourceContainerComponent,
    ChargeContainerComponent
  ]
})
export class ConsumptionComponent {
  private kbService = inject(KnowledgeBaseService);

  creditManagementLink: string = '';
  constructor() {
    this.creditManagementLink = this.kbService.getKBLinkByID('KB_LinkBilling');
  }
}
