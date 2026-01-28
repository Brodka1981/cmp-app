import {Injectable, inject} from '@angular/core';
import {CanActivate, Router, UrlTree} from '@angular/router';
import {Observable, catchError, map, of} from 'rxjs';
import {ProfileService} from '../services/profile/profile.service';

@Injectable()
export class FirstAccessGuard implements CanActivate {
  private profileService = inject(ProfileService);
  private router = inject(Router);

  canActivate():
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (!this.profileService.userProfile) {
      return this.profileService.getProfile().pipe(
        map((p: any) => {
          this.profileService.setProfile(p);
          if (!this.profileService.isOnbordingCompleted()) {
            return true;
          } else {
            this.router.navigateByUrl('/');
            return false;
          }
        }),
        catchError((err) => {
          return of(true);
        })
      );
    } else if (
      !this.profileService.userProfile ||
      !this.profileService.isOnbordingCompleted()
    ) {
      return true;
    } else {
      this.router.navigateByUrl('/');
      return false;
    }
  }
}
