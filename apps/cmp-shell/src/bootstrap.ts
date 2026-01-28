import {
  APP_INITIALIZER,
  enableProdMode,
  importProvidersFrom
} from '@angular/core';
import 'zone.js';

import {
  PROFILESERVICEURLS_TOKEN,
  ProfileServiceUrls
} from '@/libs/shared-lib/src/lib/models/token.model';
import {Overlay} from '@angular/cdk/overlay';
import {
  HashLocationStrategy,
  LocationStrategy,
  registerLocaleData
} from '@angular/common';
import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withInterceptorsFromDi
} from '@angular/common/http';
import localeIt from '@angular/common/locales/it';
import {FormsModule} from '@angular/forms';
import {BrowserModule, bootstrapApplication} from '@angular/platform-browser';
import {provideAnimations} from '@angular/platform-browser/animations';
import {
  provideRouter,
  withInMemoryScrolling,
  withRouterConfig
} from '@angular/router';
import '@morningstar/morningstar/elements/webadmin';
import {AngularSvgIconModule} from 'angular-svg-icon';
import * as moment from 'moment';
import {TourNgxBootstrapModule} from 'ngx-ui-tour-ngx-bootstrap';
import {Observable, from, tap} from 'rxjs';
import {
  ApiVersionInterceptor,
  AuthenticationGuard,
  AuthenticatorInterceptor,
  ChatBotGuard,
  Configuration,
  ConfigurationService,
  ExceptionsInterceptor,
  FirstAccessGuard,
  HttpRequestInterceptor,
  LoaderService,
  LoadingInterceptor,
  NavigationService,
  NotAvailableInterceptor,
  SecureStorageService,
  ServerErrorGuard,
  SharedLibModule,
  SignalRService,
  UnauthorizeGuard
} from 'shared-lib';
import {AppComponent} from './app/app.component';
import {Urls} from './app/core/services/urls';
import {TranslocoRootModule} from './app/transloco-root.module';

registerLocaleData(localeIt, 'it');
moment.locale('en');

fetchJson('/assets/config/config.json')
  .pipe(
    tap((response) => {
      const tempConfiguration = Object.assign(Configuration, response);
      for (let prop in tempConfiguration) {
        if (tempConfiguration[prop].toString().indexOf('{apiPrefix}') >= 0) {
          tempConfiguration[prop] = tempConfiguration[prop]
            .toString()
            .replace('{apiPrefix}', tempConfiguration.apiPrefix);
        }
      }
      Object.assign(Configuration, tempConfiguration);
    })
  )
  .subscribe(() => {
    if (Configuration.production) {
      enableProdMode();
    }

    bootstrapApplication(AppComponent, {
      providers: [
        importProvidersFrom(
          TourNgxBootstrapModule,
          FormsModule,
          BrowserModule,
          SharedLibModule,
          TranslocoRootModule,
          AngularSvgIconModule.forRoot()
        ),
        FirstAccessGuard,
        ServerErrorGuard,
        UnauthorizeGuard,
        ChatBotGuard,
        SecureStorageService,
        SignalRService,
        NavigationService,
        {
          provide: APP_INITIALIZER,
          useFactory: (ss: SecureStorageService) => () => ss.init(),
          deps: [SecureStorageService],
          multi: true
        },
        {
          provide: APP_INITIALIZER,
          useFactory: (cs: ConfigurationService) => () => cs.init(),
          deps: [ConfigurationService],
          multi: true
        },
        {
          provide: APP_INITIALIZER,
          useFactory: (cs: SignalRService) => () => cs.init(),
          deps: [SignalRService],
          multi: true
        },
        {
          provide: APP_INITIALIZER,
          useFactory: (ns: NavigationService) => () => ns.startSaveHistory(),
          deps: [NavigationService],
          multi: true
        },
        {
          provide: PROFILESERVICEURLS_TOKEN,
          useFactory: () => {
            return <ProfileServiceUrls>{
              logout: `${Configuration.host}/logout`,
              baseProfile: `${Urls().PROFILE_SERVICE.base}`,
              baseBff: `${Urls().DEPLOYMENT_SERVICE.baseBff}`
            };
          },
          deps: [],
          multi: false
        },
        Overlay,
        LoaderService,
        // {
        //   provide: ErrorHandler,
        //   useClass: GlobalErrorHandler
        // },
        {
          provide: HTTP_INTERCEPTORS,
          useClass: ApiVersionInterceptor,
          multi: true
        },
        // {
        //   provide: HTTP_INTERCEPTORS,
        //   useClass: KmsRequestInterceptor,
        //   multi: true
        // },
        // {
        //   provide: HTTP_INTERCEPTORS,
        //   useClass: DedicatedServersRequestInterceptor,
        //   multi: true
        // },
        {
          provide: HTTP_INTERCEPTORS,
          useClass: LoadingInterceptor,
          multi: true
        },
        {
          provide: HTTP_INTERCEPTORS,
          useClass: ExceptionsInterceptor,
          multi: true
        },
        {
          provide: HTTP_INTERCEPTORS,
          useClass: NotAvailableInterceptor,
          multi: true
        },
        {
          provide: HTTP_INTERCEPTORS,
          useClass: AuthenticatorInterceptor,
          multi: true
        },
        {
          provide: HTTP_INTERCEPTORS,
          useClass: HttpRequestInterceptor,
          multi: true
        },
        {provide: LocationStrategy, useClass: HashLocationStrategy},
        provideAnimations(),
        provideHttpClient(withInterceptorsFromDi()),
        provideRouter(
          [
            {
              path: 'onboarding',
              canActivate: [FirstAccessGuard],
              loadChildren: () =>
                import(
                  './app/views/on-boarding/firstAccess/first-access.module'
                ).then((m) => m.FirstAccessModule)
            },
            {
              path: 'errors',
              canActivate: [ServerErrorGuard],
              loadChildren: () =>
                import(
                  './app/views/error/server-error/server-error.module'
                ).then((m) => m.ServerErrorModule)
            },
            {
              path: 'unauthorized',
              canActivate: [UnauthorizeGuard],
              loadComponent: () =>
                import('./app/views/error/blacklist/blacklist.component').then(
                  (m) => m.BlacklistComponent
                )
            },
            {
              path: 'chat-bot',
              canActivate: [ChatBotGuard],
              loadChildren: () =>
                import('./app/views/chat-sdo/chat-sdo.module').then(
                  (m) => m.ChatSdoModule
                )
            },
            {
              path: '',
              canLoad: [AuthenticationGuard],
              data: {
                check: true
              },
              loadChildren: () =>
                import('./app/views/home/home.module').then((m) => m.HomeModule)
            }
          ],
          withInMemoryScrolling({scrollPositionRestoration: 'enabled'}),
          withRouterConfig({onSameUrlNavigation: 'reload'})
        )
      ]
    }).catch((err) => console.error(err));
  });

function fetchJson(url: string): Observable<any> {
  return from(
    fetch(url).then((response) => {
      return response.json();
    })
  );
}
