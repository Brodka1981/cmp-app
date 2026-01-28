import {Injectable, inject} from '@angular/core';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationStart,
  Router
} from '@angular/router';

const PREV_ROUTE_KEY = 'prev-route';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  protected router = inject(Router);

  private history: string[] = [];

  public startSaveHistory(): void {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart && this.router.url !== '/')
        sessionStorage.setItem(PREV_ROUTE_KEY, this.router.url);

      if (event instanceof NavigationEnd) {
        if (event.urlAfterRedirects !== this.history[this.history.length - 1]) {
          this.history.push(event.urlAfterRedirects);
        }
      }
      if (event instanceof NavigationCancel)
        sessionStorage.setItem(PREV_ROUTE_KEY, event.url);
    });
  }

  public goBack(routeFallBack: string): void {
    if (this.history.length > 1) {
      this.router.navigateByUrl(this.history[this.history.length - 2]);
    } else {
      const prevRoute = sessionStorage.getItem(PREV_ROUTE_KEY);
      this.router.navigateByUrl(prevRoute ?? routeFallBack ?? '/');
    }
  }
}
