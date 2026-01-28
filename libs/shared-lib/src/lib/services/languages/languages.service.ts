import {Injectable, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {BehaviorSubject} from 'rxjs';
import {Lang} from '../../../../../../apps/cmp-shell/src/app/core/models/lang.model';
import * as moment from 'moment';

@Injectable({
  providedIn: 'root'
})
export class LanguagesService {
  private _translocoService = inject(TranslocoService);

  private currentLanguageSubject!: BehaviorSubject<string>;
  public currentLangCode: string;
  public currentLang?: Lang;
  private _languages: Lang[] = [];
  get currentLangSubject$() {
    return this.currentLanguageSubject;
  }

  public get languages() {
    if (this._languages.length == 0) {
      this._languages = this._translocoService.getAvailableLangs().map((m) => {
        return <Lang>{
          initial: m,
          label: (<string>m).startsWith('zu_')
            ? 'Crowdin IT'
            : `SHELL_FILE.LANGUAGES.${m}`,
          cultureCode: this.getCultureCode(m as string)
        };
      });
    }
    return this._languages;
  }

  constructor() {
    const _translocoService = this._translocoService;

    this.currentLanguageSubject = new BehaviorSubject('en');
    this.currentLangCode = _translocoService.getDefaultLang();
    this.currentLang = this.languages.find(
      (f) => f.initial == this.currentLangCode
    );
  }

  public setCurrentLanguage(language: string) {
    if (this._translocoService.getTranslation().has(language)) {
      this._translocoService.setActiveLang(language);
      this.notifyLangChanged(language);
    } else {
      this._translocoService.load(language).subscribe(() => {
        this._translocoService.setActiveLang(language);
        this.notifyLangChanged(language);
      });
    }
  }

  private notifyLangChanged = (language: string) => {
    this.currentLangCode = language.replace('zu_', '');
    this.currentLang = this.languages.find(
      (f) => f.initial == this.currentLangCode
    );
    document.documentElement.setAttribute('lang', '' + this.currentLangCode);
    moment.locale(this.currentLangCode);
    this.currentLanguageSubject.next(this.currentLangCode);
    // this.setTranslation(
    //   language,
    //   this._translocoService.getTranslation(language)
    // );
  };

  private setTranslation(language: string, i18n?: any) {
    if (language.includes('zu_')) language = language.split('zu_')[1];
    this._translocoService.setTranslation(i18n, language, {merge: true});
    const a = this._translocoService.getTranslation(language);
    this._translocoService.setActiveLang(language);
  }

  private getCultureCode(code: string): string {
    switch (code) {
      case 'en':
        return 'en-US';
      case 'it':
        return 'it-IT';
      default:
        return 'it-IT';
    }
  }
}
