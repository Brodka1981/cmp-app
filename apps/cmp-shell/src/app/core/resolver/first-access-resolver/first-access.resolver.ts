import {Injectable, inject} from '@angular/core';
import {ActivatedRouteSnapshot, Resolve, Router} from '@angular/router';
import {EMPTY, Observable} from 'rxjs';

import {ProfileService} from 'shared-lib';
@Injectable({
  providedIn: 'root'
})
export class FirstAccessResolver implements Resolve<any> {
  private profileService = inject(ProfileService);
  private router = inject(Router);

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    if (!this.profileService.isOnbordingCompleted()) {
      this.router.navigate(['onboarding']);
    } else {
      this.router.navigate(['dashboard']);
    }
    return EMPTY;
  }
}
