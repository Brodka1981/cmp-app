import {Injectable, inject} from '@angular/core';
import {Configuration} from '../../models/configuration.models';
import {
  GtmEnvironment,
  GtmEvent,
  GtmPlatform
} from '../../core/enums/google-tag-manager.enum';
import {Router} from '@angular/router';
import {GoogleTagManagerEvent} from '../../models/common.models';
import {TranslocoService} from '@ngneat/transloco';

@Injectable({
  providedIn: 'root'
})
export class GoogleTagManagerService {
  private _router = inject(Router);
  private _translocoService = inject(TranslocoService);

  initEventBase(user: any) {
    let environment = GtmEnvironment.Dev;
    if (Configuration.production) {
      environment = GtmEnvironment.Prod;
    } else if (Configuration.stage) {
      environment = GtmEnvironment.Staging;
    } else if (Configuration.dev) {
      environment = GtmEnvironment.Dev;
    } else if (Configuration.local) {
      environment = GtmEnvironment.Local;
    }

    this.internalPushEvent({
      environment: environment,
      platform: GtmPlatform.Panel,
      lang: user.language
    });
  }

  pushEvent = (data: GoogleTagManagerEvent): void => {
    if (data) {
      if (data.link_text) {
        data.link_text = this._translocoService.translate(data.link_text);
      }
      if (data.name) {
        data.name = this._translocoService.translate(data.name);
      }
      if (data.description) {
        data.description = this._translocoService.translate(data.description);
      }
      this.internalPushEvent(data);
    }
  };

  private internalPushEvent = (
    data:
      | GoogleTagManagerInitEvent
      | GoogleTagManagerEvent
      | GoogleTagManagerPageViewEvent
  ): void => {
    // @ts-ignore
    window['dataLayer'] = window['dataLayer'] || [];
    // @ts-ignore
    window['dataLayer'].push(data);
  };

  pageView = (title: string): void => {
    this.internalPushEvent({
      event: GtmEvent.PageView,
      page: {
        url: window.location.href,
        title: title
      }
    });
  };
}

interface GoogleTagManagerInitEvent {
  environment: GtmEnvironment;
  platform: GtmPlatform;
  lang: string;
}

interface GoogleTagManagerPageViewEvent {
  event: GtmEvent;
  page: GoogleTagManagerPageViewEventPageData;
}

interface GoogleTagManagerPageViewEventPageData {
  url: string;
  title: string;
}
