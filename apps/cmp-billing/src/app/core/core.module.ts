import {NgModule} from '@angular/core';
import {HttpClientModule} from '@angular/common/http';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {WalletService} from './services/wallet-service/wallet.service';
import {ChargeService} from './services/charge-service/charge.service';
import {ResourceService} from './services/resource-service/resource.service';
import {ModalService} from 'shared-lib';

@NgModule({
  imports: [HttpClientModule, AngularSvgIconModule],
  providers: [WalletService, ChargeService, ResourceService, ModalService],
  exports: [HttpClientModule, AngularSvgIconModule]
})
export class CoreModule {}
