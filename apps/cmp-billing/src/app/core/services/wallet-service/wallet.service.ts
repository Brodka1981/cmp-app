import {Injectable, inject} from '@angular/core';
import {Observable} from 'rxjs';
import {Urls} from '../urls';
import {Wallet} from '../../../views/consumption/wallet-container/model/wallet.model';
import {HttpBaseService} from 'shared-lib';

@Injectable({
  providedIn: 'root'
})
export class WalletService {
  private http = inject(HttpBaseService);

  getWallet(): Observable<Wallet> {
    const url = `${Urls().BILLING_SERVICE.getWallet}?api-version=1.0`;
    return this.http.get(url, {observe: 'response'}, false);
  }
}
