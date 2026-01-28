import {WidgetActionService} from '@/apps/cmp-dashboard/src/app/core/services/widgets/widget-action.service';
import {Component, OnDestroy, OnInit, inject} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import * as _ from 'lodash';
import {Subscription} from 'rxjs';
import {LanguagesService, ProfileService, SharedLibModule} from 'shared-lib';

@Component({
  selector: 'aru-dashboard-support',
  templateUrl: './support.component.html',
  styleUrls: ['./support.component.scss'],
  imports: [TranslocoModule, SharedLibModule]
})
export class SupportComponent implements OnInit, OnDestroy {
  private profileService = inject(ProfileService);
  private widgetActionService = inject(WidgetActionService);
  private translocoService = inject(TranslocoService);
  private languagesService = inject(LanguagesService);

  card: any;
  btn: any = [];
  supportLinks: any;
  supportLinksByLang: any = [];
  updateServiceDashboard: Subscription;
  languageSubscription: Subscription;
  loader = true;

  constructor() {
    this.languageSubscription =
      this.languagesService.currentLangSubject$.subscribe((lang) => {
        if (lang) this.mappingSupportLinks();
      });
    this.updateServiceDashboard =
      this.widgetActionService.updateServiceDashboard.subscribe((res) => {
        this.loader = true;
        this.getSupport();
      });
  }

  ngOnInit() {
    this.getSupport();
    this.initCard();
  }

  ngOnDestroy() {
    this.languageSubscription.unsubscribe();
    this.updateServiceDashboard.unsubscribe();
  }

  getSupport() {
    this.widgetActionService.getSupport().subscribe({
      next: (res: any) => {
        this.loader = false;
        this.supportLinks = res;
        this.mappingSupportLinks();
      },
      error: (err: any) => {
        this.loader = false;
      }
    });
  }

  mappingSupportLinks() {
    const language = this.translocoService.getActiveLang();
    this.supportLinksByLang = this.supportLinks?.supportLinks.filter(
      (link: any) => link.language?.split('-')[0] === language
    );
    if (this.supportLinks?.kbLink)
      this.supportLinksByLang.unshift({
        language: language,
        url: this.supportLinks.kbLink,
        label: 'DASHBOARD_FILE.SUPPORT.CARD.ELEMENTS.KNOW_BASE',
        order: -1
      });
    this.supportLinksByLang = _.sortBy(this.supportLinksByLang, 'order');
  }

  private initCard() {
    this.card = {
      id: 'account',
      title: 'DASHBOARD_FILE.SUPPORT.CARD.TITLE',
      description: '',
      icon: 'support',
      iconLocal: '',
      buttons: []
    };
    /*const onlineUser = this.profileService.getPermissionRole();
    if (onlineUser) {
      this.btn = [
        {
          text: 'DASHBOARD_FILE.SUPPORT.CARD.ELEMENTS.BTN_ASSISTANCE',
          kind: 'primary',
          id: 'assistance',
          path: 'https://assistenza.aruba.it/home.aspx'
        },
        {
          text: 'DASHBOARD_FILE.SUPPORT.CARD.ELEMENTS.BTN_GUIDE',
          kind: 'outline',
          id: 'guide',
          path: 'https://kb.cloud.it/home.aspx '
        }
      ];
    } else {
      this.btn = [
        {
          text: 'DASHBOARD_FILE.SUPPORT.CARD.ELEMENTS.BTN_ASSISTANCE',
          kind: 'primary',
          id: 'assistance',
          path: 'http://itsm.aruba.it/dwp/app/'
        },
        {
          text: 'DASHBOARD_FILE.SUPPORT.CARD.ELEMENTS.BTN_TEL',
          kind: 'outline',
          id: 'guide',
          path: 'Tel: +39 0575 050032'
        }
      ];
    }*/
  }
  handleSubmitButton(btn: any) {
    switch (btn.id) {
      case '':
        break;
      default:
        return;
    }
  }

  handleBtnConfig(item: any) {
    if (item?.path) window.open(item.path, '_blank');
    if (item?.url) window.open(item.url, '_blank');
  }
}
