import {Injectable} from '@angular/core';
import * as crypto from 'crypto-js';

const STORAGE_ENCRYPT_KEY = 'aru-cmp';

@Injectable({
  providedIn: 'root'
})
export class SecureStorageService {
  init() {
    Storage.prototype['_setItem'] = Storage.prototype.setItem;
    Storage.prototype['_getItem'] = Storage.prototype.getItem;
    Storage.prototype.setItem = function (key, value) {
      const valCrowdin = key.search('arubacloud-nuovacmp') !== -1;
      this['_setItem'](
        key,
        valCrowdin
          ? value
          : crypto.AES.encrypt(value, STORAGE_ENCRYPT_KEY).toString()
      );
    };

    Storage.prototype.getItem = function (key) {
      const value = this['_getItem'](key);
      const valCrowdin = key.search('arubacloud-nuovacmp') !== -1;
      if (value) {
        return valCrowdin
          ? value
          : crypto.AES.decrypt(value, STORAGE_ENCRYPT_KEY).toString(
              crypto.enc.Utf8
            );
      } else {
        return null;
      }
    };
  }

  public cryptData(value: any): string {
    return crypto.AES.encrypt(
      JSON.stringify(value),
      STORAGE_ENCRYPT_KEY
    ).toString();
  }

  public decriptData(value: string): any {
    return crypto.AES.decrypt(value, STORAGE_ENCRYPT_KEY).toString(
      crypto.enc.Utf8
    );
  }
}
