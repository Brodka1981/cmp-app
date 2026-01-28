import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';

import {SharedModule} from './shared/shared.module';
import {BrowserModule, bootstrapApplication} from '@angular/platform-browser';
import {ReactiveFormsModule} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {
  withEnabledBlockingInitialNavigation,
  provideRouter
} from '@angular/router';
import {AppComponent} from './app/app.component';
import {importProvidersFrom} from '@angular/core';

bootstrapApplication(AppComponent, {
  providers: [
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
