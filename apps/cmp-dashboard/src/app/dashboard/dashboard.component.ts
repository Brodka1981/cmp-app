import {Component, inject} from '@angular/core';
import {GoogleTagManagerService, GtmView} from 'shared-lib';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'aru-dashboard-entry',
    template: `<div class="remote-entry">
    <router-outlet></router-outlet>
  </div>`,
    imports: [RouterOutlet]
})
export class DashboardComponent {
  private googleTagManagerService = inject(GoogleTagManagerService);

  constructor() {
    this.googleTagManagerService.pageView(GtmView.Dashboard);
  }
}