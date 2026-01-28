import {enableProdMode, importProvidersFrom} from '@angular/core';
import 'zone.js';

import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {BrowserModule, bootstrapApplication} from '@angular/platform-browser';
import {
  provideRouter,
  withEnabledBlockingInitialNavigation
} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {Configuration} from 'shared-lib';
import {AppComponent} from './app/app.component';
import {CoreModule} from './app/core/core.module';
import {SharedModule} from './shared/shared.module';
if (Configuration.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(
      CoreModule,
      SharedModule,
      BrowserModule,
      TranslocoModule
    ),
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(
      [
        {
          path: '',
          loadChildren: () =>
            import('./app/billing/billing.module').then((m) => m.BillingModule)
        }
      ],
      withEnabledBlockingInitialNavigation()
    )
  ]
}).catch((err) => console.error(err));
