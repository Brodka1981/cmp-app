import 'zone.js';
import {enableProdMode, importProvidersFrom} from '@angular/core';
import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';

import {Configuration} from 'shared-lib';
import {
  LocationStrategy,
  HashLocationStrategy,
  CommonModule
} from '@angular/common';
import {BrowserModule, bootstrapApplication} from '@angular/platform-browser';
import {provideAnimations} from '@angular/platform-browser/animations';
import {withInterceptorsFromDi, provideHttpClient} from '@angular/common/http';
import {SharedModule} from './shared/shared.module';
import {TranslocoModule} from '@ngneat/transloco';
import {withRouterConfig, provideRouter} from '@angular/router';
import {AppComponent} from './app/app.component';

if (Configuration.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(
      CommonModule,
      BrowserModule,
      SharedModule,
      TranslocoModule
    ),
    {provide: LocationStrategy, useClass: HashLocationStrategy},
    provideAnimations(),
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(
      [
        {
          path: 'dashboard',
          loadChildren: () =>
            import('./app/dashboard/dashboard.module').then(
              (m) => m.DashboardModule
            )
        }
      ],
      withRouterConfig({onSameUrlNavigation: 'reload'})
    )
  ]
}).catch((err) => console.error(err));
