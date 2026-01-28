import {Routes} from '@angular/router';

import {OnBoardingGuard} from 'shared-lib';

export const APP_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./views/home/home.component').then((m) => m.HomeComponent),
    canActivateChild: [OnBoardingGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'not-available',
        loadChildren: () =>
          import('./views/not-available/not-available.module').then(
            (m) => m.NotAvailableModule
          )
      },
      {
        path: 'notifications',
        loadChildren: () =>
          import('./views/notifications/notifications.module').then(
            (m) => m.NotificationsModule
          )
      },
      // {
      //   path: 'on-boarding',
      //   loadChildren: () =>
      //     import('./views/on-boarding/on-boarding.module').then(
      //       (m) => m.OnBoardingModule
      //     )
      // },
      {
        path: 'billing-old',
        loadChildren: () =>
          import('./views/billing/billing.module').then((m) => m.BillingModule)
      },
      {
        path: 'activity-logs',
        loadChildren: () =>
          import('./views/activity-logs/activity-logs.module').then(
            (m) => m.ActivityLogsModule
          )
      }
    ]
  }
];
