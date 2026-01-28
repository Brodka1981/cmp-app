import {Injectable, inject} from '@angular/core';
import {Router} from '@angular/router';
import {Configuration} from '../../models/configuration.models';
import {HttpBaseService} from '../http-base.service';

const AUTH_ID_PROFILE_KEY = 'auth_token';
const SKIP_TOUR_KEY = 'skip-tour';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private http = inject(HttpBaseService);
  private router = inject(Router);

  private currentSesssionProfile: string | null;

  constructor() {
    this.currentSesssionProfile = localStorage.getItem(AUTH_ID_PROFILE_KEY);

    window.onstorage = () => {
      const newCurrentProfile = localStorage.getItem(AUTH_ID_PROFILE_KEY);

      if (
        newCurrentProfile &&
        newCurrentProfile !== this.currentSesssionProfile
      ) {
        localStorage.removeItem(SKIP_TOUR_KEY);
        this.sessionLogIn(newCurrentProfile);
        location.reload();
      }
    };
  }

  public startLogin() {
    window.location.href = Configuration.production
      ? Configuration.host + '/oauth2/authorization/custom'
      : Configuration.host.split('/api')[0] + '/oauth2/authorization/custom';
  }

  public getAuthentication(url: string) {
    return this.http.get(
      url,
      {
        observe: 'response'
      },
      false
    );
  }

  public sessionLogIn(id: string) {
    localStorage.setItem(AUTH_ID_PROFILE_KEY, id);
    this.currentSesssionProfile = id;
  }
}
