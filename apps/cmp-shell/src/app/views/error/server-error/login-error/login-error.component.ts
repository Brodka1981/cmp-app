import {Component, inject} from '@angular/core';
import {ProfileService} from 'shared-lib';

@Component({
  selector: 'aru-login-error',
  templateUrl: './login-error.component.html',
  styleUrls: ['./login-error.component.scss'],
  standalone: false
})
export class LoginErrorComponent {
  private profileService = inject(ProfileService);

  goToLogin() {
    sessionStorage.clear();
    this.profileService.postLogoutForm();
  }
}
