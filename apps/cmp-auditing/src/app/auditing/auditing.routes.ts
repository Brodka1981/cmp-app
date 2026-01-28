/* import { Routes } from '@angular/router';
import { AuditingComponent } from './auditing.component';

export const APP_ROUTES: Routes = [
  {
    path: '',
    component: AuditingComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('../views/main.module').then(
            (m) => m.MainModule
          )
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: ''
      },
      {
        path: '**',
        redirectTo: ''
      }
    ]
  }
];
 */
