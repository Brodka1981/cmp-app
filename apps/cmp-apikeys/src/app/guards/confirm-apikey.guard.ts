import {Injectable} from '@angular/core';
import {CanDeactivate, UrlTree} from '@angular/router';
import {Observable, Subscription} from 'rxjs';

@Injectable()
export class ConfirmApikeyGuard implements CanDeactivate<any> {
  subscription: Subscription;

  canDeactivate(
    component: any
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (component.changes === true) {
      component.openConfirmCancelModal();
      const obs = component.confirmDismiss.asObservable();

      if (component.createdApikey) {
        this.subscription = obs.subscribe(async (result: any) => {
          if (result) {
            await this.deleteApikey(component);
          } else {
            this.unsubscribe();
          }
        });
      }

      return obs;
    } else {
      return !component.changes;
    }
  }

  async deleteApikey(component: any) {
    try {
      await component.apikeysService
        .deleteApiKey(component.createdApikey.id || '')
        .subscribe({
          next: (res: any) => {
            console.log('result ok deleteApikey', res);
            this.unsubscribe();
          },
          error: (err: any) => {
            console.log('result err deleteApikey', err);
            this.unsubscribe();
          }
        });
    } catch (e) {
      console.log('Error delete apikey in ConfirmApikeyGuard. error:', e);
      this.unsubscribe();
    }
  }

  unsubscribe() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
