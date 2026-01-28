import {enableProdMode, importProvidersFrom} from '@angular/core';
import 'zone.js';

import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {BrowserModule, bootstrapApplication} from '@angular/platform-browser';
import {
  provideRouter,
  withEnabledBlockingInitialNavigation
} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {Configuration, ModalService} from 'shared-lib';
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
    ModalService,
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(
      [
        {
          path: '',
          loadChildren: () =>
            import('./app/apikeys/apikeys.module').then((m) => m.ApikeysModule)
        }
      ],
      withEnabledBlockingInitialNavigation()
    )
  ]
}).catch((err) => console.error(err));
