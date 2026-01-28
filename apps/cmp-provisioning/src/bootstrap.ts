import {enableProdMode, importProvidersFrom} from '@angular/core';
import 'zone.js';

import {
  CommonModule,
  HashLocationStrategy,
  LocationStrategy
} from '@angular/common';
import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import {BrowserModule, bootstrapApplication} from '@angular/platform-browser';
import {
  provideRouter,
  withEnabledBlockingInitialNavigation
} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {Configuration} from 'shared-lib';
import {AppComponent} from './app/app.component';
import {SharedModule} from './shared/shared.module';

if (Configuration.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(
      CommonModule,
      SharedModule,
      BrowserModule,
      FormsModule,
      TranslocoModule
    ),
    {provide: LocationStrategy, useClass: HashLocationStrategy},
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(
      [
        {
          path: '',
          loadChildren: () =>
            import('./app/provisioning/provisioning.module').then(
              (m) => m.ProvisioningModule
            )
        }
      ],
      withEnabledBlockingInitialNavigation()
    )
  ]
}).catch((err) => console.error(err));
