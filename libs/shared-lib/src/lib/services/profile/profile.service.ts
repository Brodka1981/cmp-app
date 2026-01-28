import {Injectable, inject} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {CompanyEnum, RoleEnum, User} from '../../core/models/user.model';
import {WebPageInfo} from '../../core/models/webPage.model';
import {
  PROFILESERVICEURLS_TOKEN,
  ProfileServiceUrls
} from '../../models/token.model';
import {CookieCustomService} from '../cookie-custom/cookie-custom.service';
import {GoogleTagManagerService} from '../google-tag-manager/google-tag-manager.service';
import {HttpBaseService} from '../http-base.service';
import {LanguagesService} from '../languages/languages.service';

const XSRF_TOKEN = 'XSRF-TOKEN';

// @ts-ignore
@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private _urls = inject<ProfileServiceUrls>(PROFILESERVICEURLS_TOKEN);
  private _languagesService = inject(LanguagesService);
  private _http = inject(HttpBaseService);
  private cookieCustomService = inject(CookieCustomService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  public userProfile!: User;
  public unauthorized: boolean | undefined = undefined;

  webPageInfo: BehaviorSubject<WebPageInfo>;
  get WebPageInfo() {
    return this.webPageInfo;
  }

  constructor() {
    let firstAccess = true;
    this.webPageInfo = new BehaviorSubject<WebPageInfo>({});
    this._languagesService.currentLangSubject$.subscribe((lang) => {
      if (!firstAccess) {
        this.patchLanguage(lang);
      }
      firstAccess = false;
    });
  }

  logout(): Observable<any> {
    return this._http.get(this._urls.logout);
  }

  postLogoutForm() {
    const xsrf_token = this.cookieCustomService.getCookie(XSRF_TOKEN);
    let form = document.createElement('form');
    form.method = 'POST';
    form.enctype = 'multipart/form-data';
    form.action = `${this._urls.logout}`;
    form.style.display = 'none';
    let account_number = document.createElement('input');
    account_number.value = xsrf_token;
    account_number.name = '_csrf';
    form.appendChild(account_number);
    document.body.appendChild(form);
    form.submit();
  }

  getProfile(loader = true): Observable<User> {
    return this._http.get(this._urls.baseProfile, {}, loader);
  }

  onboarding(): Observable<any> {
    return this._http.post(
      `${this._urls.baseProfile}/onboarding`,
      {},
      {},
      {},
      false
    );
  }

  setProfile(user: any) {
    this.userProfile = this.getMappingUser(user);
    this.unauthorized = false;
  }

  updateWidgetsIds(widgetsIds: any) {
    this.userProfile.widgetsIds = widgetsIds;
  }

  resetWidgets(): Observable<User> {
    return this._http.patch(`${this._urls.baseProfile}/reset-widget`);
  }
  patchWidgets(widgetIds: string[]): Observable<any> {
    return this._http.patch(
      `${this._urls.baseProfile}/update-widget`,
      widgetIds
    );
  }

  patchProfile(body: any): Observable<any> {
    return this._http.patch(this._urls.baseProfile, body, {}, {}, false);
  }

  patchLanguage(language: string): void {
    if (this.userProfile && !language.includes('zu_')) {
      const body = [
        {
          path: '/Language',
          op: 'replace',
          value: language
        }
      ];
      this.patchProfile(body).subscribe((user: any) => {
        if (user) this.googleTagManagerService.initEventBase(user);
      });
    }
  }

  patchProfileTable(templateId: string, body: any): Observable<any> {
    body = body.map((obj: any) => obj.key).filter(Boolean);
    const url = `${this._urls.baseBff}/profile/tableView?key=${templateId}`;
    return this._http.put(url, body);
  }

  isOnbordingCompleted(): boolean {
    return this.userProfile?.status === 'Completed';
  }

  openCart() {
    window.open(this.webPageInfo.getValue()?.cartCompanyUrl);
  }

  getPermissionRole(role = RoleEnum.ONLINE_USER) {
    const roleUser = this.userProfile.role;
    return roleUser.includes(RoleEnum[role]);
  }

  setWebPageInfo(data: WebPageInfo) {
    this.webPageInfo.next(data);
  }

  getCompanyFrescom(company?: CompanyEnum) {
    return [
      CompanyEnum.ARU,
      CompanyEnum.AES,
      CompanyEnum.AFR,
      CompanyEnum.AWI
    ].includes(company || this.userProfile.company);
  }

  getCompanyForpsi(company?: CompanyEnum) {
    return [
      CompanyEnum.FHU,
      CompanyEnum.FCZ,
      CompanyEnum.FPL,
      CompanyEnum.FSK
    ].includes(company || this.userProfile.company);
  }

  getMappingUser(user: User) {
    user.widgetsIds = this.getMappingWidgetsIds(user.widgetsIds, user.company);
    return user;
  }

  getMappingWidgetsIds(widgetsIds: string[], company?: CompanyEnum) {
    return widgetsIds
      .map((w: any) => {
        if (w.id === 'account') {
          return !this.getCompanyForpsi(company || this.userProfile.company)
            ? w
            : null;
        } else return w;
      })
      .filter(Boolean);
  }
}
