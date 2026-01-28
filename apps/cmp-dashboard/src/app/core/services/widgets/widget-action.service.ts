import {Injectable, inject} from '@angular/core';
import {Observable, Subject} from 'rxjs';
import {Configuration, HttpBaseService} from 'shared-lib';

@Injectable({
  providedIn: 'root'
})
export class WidgetActionService {
  private httpBase = inject(HttpBaseService);

  private baseUrl: string;
  private baseUrlDashboard: string;
  private baseUrlWallet: string;
  private baseUrlCatalogue: string;

  public updateServiceDashboard = new Subject();

  public typologies: any;

  constructor() {
    this.baseUrl = `${Configuration.DeploymentService}/web`;
    this.baseUrlDashboard = `${Configuration.DeploymentDashboard}`;
    this.baseUrlWallet = `${Configuration.BillingService}/wallet`;
    this.baseUrlCatalogue = `${Configuration.CatalogueService}/api/v1/user`;
  }

  setUpdateServiceDashboard(value: any) {
    this.updateServiceDashboard.next(value);
  }

  getWallet() {
    const url = `${this.baseUrlWallet}?api-version=1.0`;
    return this.httpBase.get(url, {}, false);
  }

  getWalletInfo() {
    const url = `${this.baseUrlDashboard}/wallet-info`;
    return this.httpBase.get(url, {}, false);
  }

  getAllTypologies(): Observable<any[]> {
    const url = `${this.baseUrlCatalogue}/typologies`;
    return this.httpBase.get(url, {}, false);
  }

  setAllTypologies(value: any) {
    this.typologies = value;
  }

  getAccountInfo() {
    const url = `${this.baseUrlDashboard}/account-info`;
    return this.httpBase.get(url, {}, false);
  }

  getAllServices() {
    const url = `${this.baseUrlDashboard}/services-counter`;
    return this.httpBase.get(url, {}, false);
  }

  getSupport() {
    const url = `${this.baseUrlDashboard}/support-links`;
    return this.httpBase.get(url, {}, false);
  }

  getStorages() {
    const url = `${this.baseUrl}/blockStorages/storages`;
    return this.httpBase.get(url);
  }
}
