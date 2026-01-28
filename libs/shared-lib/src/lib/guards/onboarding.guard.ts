import {Injectable, inject} from '@angular/core';
import {CanActivateChild, Router, UrlTree} from '@angular/router';
import {Observable} from 'rxjs';
import {ProfileService} from '../services/profile/profile.service';

@Injectable()
export class OnBoardingGuard implements CanActivateChild {
  private profileService = inject(ProfileService);
  private router = inject(Router);

  canActivateChild():
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (
      this.profileService.userProfile &&
      this.profileService.isOnbordingCompleted()
    ) {
      return true;
    } else {
      this.router.navigateByUrl('onboarding');
      return false;
    }
  }
}
