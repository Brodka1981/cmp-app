import {enableProdMode, importProvidersFrom} from '@angular/core';
import 'zone.js';

import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {bootstrapApplication, BrowserModule} from '@angular/platform-browser';
import {
  provideRouter,
  withEnabledBlockingInitialNavigation
} from '@angular/router';
import {SharedModule} from '@coreui/angular';
import {TranslocoModule} from '@ngneat/transloco';
import {Configuration} from 'shared-lib';
import {AppComponent} from './app/app.component';

if (Configuration.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(SharedModule, BrowserModule, TranslocoModule),
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(
      [
        {
          path: '',
          loadChildren: () =>
            import('./app/auditing/auditing.module').then(
              (m) => m.AuditingModule
            )
        }
      ],
      withEnabledBlockingInitialNavigation()
    )
  ]
}).catch((err) => console.error(err));
