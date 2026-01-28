import {Injectable, inject} from '@angular/core';
import {
  BehaviorSubject,
  Subject,
  Subscription,
  debounceTime,
  switchMap
} from 'rxjs';
import {HttpBaseService} from 'shared-lib';
import {Urls} from '../urls';
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private http = inject(HttpBaseService);

  updateCart$!: Subject<any>;
  getCart$!: BehaviorSubject<any>;

  updateSubscription!: Subscription;

  initCart(controllerName: string, deploymentId?: string, guid?: string) {
    this.updateCart$ = new Subject<any>();
    this.getCart$ = new BehaviorSubject<any>(null);
    this.updateSubscription = this.updateCart$
      ?.pipe(
        debounceTime(150),
        switchMap((deploymentData) =>
          this.http.get(
            `${Urls().DEPLOYMENT_SERVICE.getOrder(
              controllerName
            )}?resource=${encodeURIComponent(
              JSON.stringify(deploymentData.values)
            )}${deploymentId ? '&id=' + deploymentId : ''}`,
            {'Order-Guid': guid},
            false
          )
        )
      )
      .subscribe((result) => {
        this.getCart$.next(result);
      });
  }
  destroyCart() {
    this.getCart$?.complete();
    this.updateSubscription?.unsubscribe();
  }
}
