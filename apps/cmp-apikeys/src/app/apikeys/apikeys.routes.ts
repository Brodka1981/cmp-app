import {Routes} from '@angular/router';
import {ApikeysComponent} from './apikeys.component';

export const APP_ROUTES: Routes = [
  {
    path: '',
    component: ApikeysComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('../views/card/card.module').then((m) => m.CardModule)
      },
      {
        path: 'list',
        pathMatch: 'full' /**path match full */,
        loadChildren: () =>
          import('../views/list/list.module').then((m) => m.ListModule)
      },
      {
        path: 'create-apikey',
        pathMatch: 'full' /**path match full */,
        loadChildren: () =>
          import('../views/create-apikey/create-apikey.module').then(
            (m) => m.CreateApikeyModule
          )
      },
      {
        path: '**',
        redirectTo: '' /**redirect to communication */
      }
    ]
  }
];
