import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BillingService {
  private billingData: any;
  private currentLangSubject: BehaviorSubject<string> =
    new BehaviorSubject<string>('');

  setBillingData(data: any) {
    this.billingData = data;
  }

  getBillingData() {
    return this.billingData;
  }

  setCurrentLang(lang: string) {
    this.currentLangSubject.next(lang);
  }

  getCurrentLang(): Observable<string> {
    return this.currentLangSubject.asObservable();
  }
}
