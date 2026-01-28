import {Injectable, inject} from '@angular/core';
import {CanActivate, Router, UrlTree} from '@angular/router';
import {catchError, map, Observable, of} from 'rxjs';
import {ProfileService} from '../services/profile/profile.service';
import {TenantEnum, User} from '../core/models/user.model';
import {LanguagesService} from '../services/languages/languages.service';

@Injectable()
export class ChatBotGuard implements CanActivate {
  private profileService = inject(ProfileService);
  private languagesService = inject(LanguagesService);

  private router = inject(Router);

  canActivate():
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (this.profileService.userProfile) {
      if (this.checkProfile(this.profileService.userProfile)) {
        return true;
      } else {
        this.router.navigateByUrl('/');
        return false;
      }
    } else {
      return this.profileService.getProfile().pipe(
        map((user: User) => {
          this.profileService.setProfile(user);
          if (this.checkProfile(user)) {
            return true;
          } else {
            this.router.navigateByUrl('/');
            return false;
          }
        }),
        catchError((err) => {
          return of(false);
        })
      );
    }
  }

  checkProfile(user: User) {
    return (
      this.languagesService.currentLangCode == 'it' &&
      this.profileService.getCompanyFrescom(user?.company) &&
      TenantEnum[user?.tenant] > -1
    );
  }
}
