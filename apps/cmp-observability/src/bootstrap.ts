import {enableProdMode, importProvidersFrom} from '@angular/core';
import 'zone.js';

import {CommonModule} from '@angular/common';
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
import {ComponentsUiModule} from './app/components/components-ui.module';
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
      TranslocoModule,
      ComponentsUiModule
    ),
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(
      [
        {
          path: '',
          loadChildren: () =>
            import('./app/observability/observability.module').then(
              (m) => m.ObservabilityModule
            )
        }
      ],
      withEnabledBlockingInitialNavigation()
    )
  ]
}).catch((err) => console.error(err));
