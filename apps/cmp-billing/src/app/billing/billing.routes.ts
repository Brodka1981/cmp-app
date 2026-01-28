/* import { Routes } from '@angular/router';
import { BillingComponent } from './billing.component';

export const APP_ROUTES: Routes = [
  {
    path: '',
    component: BillingComponent,
    children: [
      {
        path: 'wallet/consumption',
        loadChildren: () =>
          import('../views/consumption/consumption.module').then(
            (m) => m.ConsumptionModule
          )
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'wallet/consumption'
      },
      {
        path: '**',
        redirectTo: ''
      }
    ]
  }
];
 */
