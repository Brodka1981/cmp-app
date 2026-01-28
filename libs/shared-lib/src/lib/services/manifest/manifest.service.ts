import {Injectable} from '@angular/core';
import {CustomManifest} from '../../models/manifets.models';
import {getManifest} from '@angular-architects/module-federation';

@Injectable({
  providedIn: 'root'
})
export class ManifestService {
  private _manifest?: CustomManifest;

  constructor() {}

  getManifest(): CustomManifest {
    if (!this._manifest) {
      this._manifest = getManifest<CustomManifest>();
    }
    return this._manifest;
  }
}
