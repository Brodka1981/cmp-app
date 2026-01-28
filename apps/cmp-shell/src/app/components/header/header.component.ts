import {
  Component,
  Injectable,
  OnDestroy,
  Renderer2,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {
  Configuration,
  GetFeedbackService,
  LanguagesService,
  LoadScriptService,
  ProfileService,
  TenantEnum,
  User,
  WebPageInfo
} from 'shared-lib';

import {Lang} from '../../core/models/lang.model';

const SCRIPT_PATH_CROWDIN = 'https://cdn.crowdin.com/jipt/jipt.js';

import {MenuService} from '@/apps/cmp-shell/src/app/core/services/menu-services/menu.service';
import {LowerCasePipe, NgStyle, UpperCasePipe} from '@angular/common';
import {TranslocoModule} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {SharedLibModule} from 'shared-lib';
import {AccountComponent} from './account/account.component';
import {NotificationMenuComponent} from './notification-menu/notification-menu.component';

@Injectable({
  providedIn: 'root'
})
@Component({
  selector: 'aru-shell-header',
  templateUrl: 'header.component.html',
  styleUrls: ['header.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [
    TranslocoModule,
    NgStyle,
    NotificationMenuComponent,
    SharedLibModule,
    AccountComponent,
    UpperCasePipe,
    LowerCasePipe
  ]
})
export class HeaderComponent implements OnDestroy {
  private renderer = inject(Renderer2);
  private languagesService = inject(LanguagesService);
  private profileService = inject(ProfileService);
  private getFeedbackService = inject(GetFeedbackService);
  private loadScriptService = inject(LoadScriptService);
  private menuService = inject(MenuService);

  languages: Lang[] = [];
  listUser: Array<any> = [];
  currentLang!: string;
  user: User;
  notifications: any;
  webPageInfo: WebPageInfo;
  webPageInfoSubject: Subscription;
  constructor() {
    this.webPageInfoSubject = this.profileService.WebPageInfo.subscribe(
      (data: WebPageInfo) => {
        this.webPageInfo = data;
      }
    );
    this.languages = this.languagesService.languages.filter(
      (f) => !f.initial.startsWith('zu_')
    );
    this.currentLang = this.languagesService.currentLangCode;

    this.user = this.profileService.userProfile;
    if (this.user) {
      if (this.user.crowdInContext) this.loadScriptCrowdin();
      this.setLanguage();
      this.getFeedbackService.loadGetFeedback(this.user.language);
      this.languages = this.languagesService.languages.filter(
        (f) => this.user.crowdInContext || !f.initial.startsWith('zu_')
      );
    }
  }

  ngOnDestroy() {
    this.webPageInfoSubject.unsubscribe();
  }

  setLanguage() {
    const lang = this.languages.find((l) => l.initial == this.user.language);
    const langKey = lang?.initial || 'en';
    this.currentLang = langKey;
    this.languagesService.setCurrentLanguage(langKey);
  }

  changeLanguage(language: string) {
    this.currentLang =
      this.languages.find((l) => l.initial == language)?.initial ?? language;
    this.languagesService.setCurrentLanguage(language);
  }

  getStyleBrand() {
    return {
      backgroundColor: `#${this.webPageInfo.headerColor}`
    };
  }

  //----------------------------SCRIPT------------------------------------------

  loadScriptCrowdin() {
    console.log('LOAD SCRIPT CROWDIN');
    const scriptElement = this.loadScriptService.loadJsScript(
      this.renderer,
      SCRIPT_PATH_CROWDIN
    );
    scriptElement.onload = () => {
      console.log('Script crowdin loaded');
    };
    scriptElement.onerror = () => {
      console.log('Could not load the Crowdin Script!');
    };
  }

  //----------------------------------------------------------------------------
}
