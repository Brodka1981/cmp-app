import {Injectable, inject} from '@angular/core';
import {HttpBaseService} from '../http-base.service';
import {LegacyToken} from '../../models/legacyToken.model';
import {Configuration} from '../../models/configuration.models';

@Injectable({
  providedIn: 'root'
})
export class CmpLegacyService {
  private _http = inject(HttpBaseService);

  getLegacyToken() {
    return this._http.get(
      `${Configuration.DeploymentService}/web/profile/legacy-token`,
      {},
      false,
      false,
      'text'
    );
  }

  goToTechnicalPanel(url?: string) {
    this.getLegacyToken().subscribe({
      next: (resb64: string) => {
        let res = <LegacyToken>JSON.parse(atob(resb64));
        let form = document.createElement('form');
        form.name = 'cloud_form';
        form.action = url ?? `https://admin.dc1.computing.cloud.it/Login.aspx`;
        form.enctype = 'multipart/form-data';
        form.target = '_blank';
        form.method = 'POST';

        let inputName = document.createElement('input');
        inputName.type = 'hidden';
        inputName.name = 'UserName';
        inputName.value = res.Username.toUpperCase();
        form.appendChild(inputName);

        let inputToken = document.createElement('input');
        inputToken.type = 'hidden';
        inputToken.name = 'Token';
        inputToken.value = res.Token;
        form.appendChild(inputToken);

        document.body.appendChild(form);
        form.submit();
        document.body.removeChild(form);
      },
      error: (e: any) => {
        console.error(e);
      }
    });
  }

  /* To be used exclusively with url = ../SSOAccess.aspx that require ssotokens */
  goToLegacy(url?: string) {
    this.getLegacyToken().subscribe({
      next: (resb64: string) => {
        let res = <LegacyToken>JSON.parse(atob(resb64));
        let form = document.createElement('form');
        form.name = 'cloud_form';
        form.action =
          url ??
          `https://admin.services.cloud.it/SSOAccess.aspx?lang=it-IT&service=Dashboard&path=Dashboard-Dashboard.aspx`;
        form.enctype = 'multipart/form-data';
        form.target = '_blank';
        form.method = 'POST';

        let inputToken = document.createElement('input');
        inputToken.type = 'hidden';
        inputToken.name = 'ssotoken';
        inputToken.value = btoa(
          JSON.stringify({
            username: res.Username,
            token: res.Token
          })
        );
        form.appendChild(inputToken);
        document.body.appendChild(form);
        form.submit();
        document.body.removeChild(form);
      },
      error: (e: any) => {
        console.error(e);
      }
    });
  }
}
