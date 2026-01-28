import {Injectable, inject} from '@angular/core';
import {CanActivate, Router, UrlTree} from '@angular/router';
import {Observable} from 'rxjs';
import {ProfileService} from '../services/profile/profile.service';

@Injectable()
export class UnauthorizeGuard implements CanActivate {
  private profileService = inject(ProfileService);
  private router = inject(Router);

  canActivate():
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (this.profileService.unauthorized) {
      return true;
    } else {
      this.router.navigateByUrl('/');
      return false;
    }
  }
}
