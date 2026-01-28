import {Injectable, inject} from '@angular/core';
import {CanLoad, Route, Router, UrlTree} from '@angular/router';
import {Urls} from 'apps/cmp-shell/src/app/core/services/urls';
import {Observable, catchError, map, of} from 'rxjs';
import {LoaderService} from 'shared-lib';
import {AuthenticationService} from '../services/authentication/authentication.service';
import {GoogleTagManagerService} from '../services/google-tag-manager/google-tag-manager.service';
import {ProfileService} from '../services/profile/profile.service';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationGuard implements CanLoad {
  private authenticationService = inject(AuthenticationService);
  private profileService = inject(ProfileService);
  private googleTagManagerService = inject(GoogleTagManagerService);
  private router = inject(Router);

  private loaderService = inject(LoaderService);

  canLoad(
    route: Route
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (route.data && route.data['check']) {
      return this.authenticationService
        .getAuthentication(Urls().PROFILE_SERVICE.base)
        .pipe(
          map((user: any) => {
            if (user.role === 'ADMIN') {
              this.profileService.unauthorized = true;
              this.router.navigateByUrl('unauthorized');
              return false;
            } else {
              this.profileService.setProfile(user);
              this.authenticationService.sessionLogIn(user.id);
              this.googleTagManagerService.initEventBase(user);
              return true;
            }
          }),
          catchError((err) => {
            if (err.status === 403) {
              //Whitelist
              this.profileService.unauthorized = true;
              this.router.navigateByUrl('unauthorized');
              return of(false);
            } else {
              //firstAccess
              if (err.status !== 401) {
                this.showOnboarding();
                this.profileService
                  .onboarding()
                  .toPromise()
                  .then(() => {
                    this.router.navigateByUrl('onboarding');
                  })
                  .catch((err) => this.router.navigateByUrl('onboarding'));
              }
              return of(false);
            }
          })
        );
    } else {
      return false;
    }
  }

  public showOnboarding(): void {
    this.loaderService.show(
      'onboarding',
      'SHELL_FILE.ON_BOARDING.LOADING.TITLE',
      'SHELL_FILE.ON_BOARDING.LOADING.PARAGRAPH'
    );
  }
}
