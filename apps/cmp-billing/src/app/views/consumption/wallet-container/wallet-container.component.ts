import {Component, OnInit, inject} from '@angular/core';
import {Wallet} from './model/wallet.model';
import {WalletService} from '../../../core/services/wallet-service/wallet.service';
import { WalletCardComponent } from './wallet-card/wallet-card.component';
import { WalletSwitchCardComponent } from './wallet-switch-card/wallet-switch-card.component';

@Component({
    selector: 'aru-billing-wallet-container',
    templateUrl: './wallet-container.component.html',
    styleUrls: ['./wallet-container.component.scss'],
    imports: [WalletCardComponent, WalletSwitchCardComponent]
})
export class WalletContainerComponent implements OnInit {
  private readonly walletService = inject(WalletService);

  wallet!: Wallet;

  ngOnInit() {
    this.getWallet();
  }

  /**
   * Makes a request to get wallet data
   */
  getWallet() {
    this.walletService.getWallet().subscribe({
      next: (wallet: Wallet) => {
        this.wallet = wallet;
      },
      error: (error) => {
        console.error(error);
      }
    });
  }
}
