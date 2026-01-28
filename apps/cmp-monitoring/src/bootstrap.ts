import {enableProdMode, importProvidersFrom} from '@angular/core';
import 'zone.js';

import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {bootstrapApplication, BrowserModule} from '@angular/platform-browser';
import {provideRouter, Routes} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {Configuration} from 'shared-lib';
import {AppComponent} from './app/app.component';
import {SharedModule} from './shared/shared.module';

const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./app/monitoring/monitoring.module').then(
        (m) => m.MonitoringModule
      )
  }
];

if (Configuration.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(
      SharedModule,
      BrowserModule,
      //RouterModule.forRoot(appRoutes, {initialNavigation: 'enabledBlocking'})
      TranslocoModule
    ),
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(routes)
  ]
}).catch((err) => console.error(err));
