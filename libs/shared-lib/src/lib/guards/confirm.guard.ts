import {Injectable} from '@angular/core';
import {CanDeactivate, UrlTree} from '@angular/router';
import {Observable} from 'rxjs';

@Injectable()
export class ConfirmGuard implements CanDeactivate<any> {
  canDeactivate(
    component: any
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (component.changes === true) {
      component.openConfirmCancelModal();
      return component.confirmDismiss.asObservable();
    } else {
      return !component.changes;
    }
  }
}
