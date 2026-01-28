import {HttpClient} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import {TranslocoLoader} from '@ngneat/transloco';
import * as _ from 'lodash';
import {Observable, catchError, forkJoin, map, of} from 'rxjs';
import {Configuration, CustomRemoteConfig, ManifestService} from 'shared-lib';
import {Urls} from '../../../app/core/services/urls';

@Injectable({providedIn: 'root'})
export class CmpTranslocoHttpLoader implements TranslocoLoader {
  private _http = inject(HttpClient);
  private _manifestService = inject(ManifestService);

  getTranslation(language: string) {
    if (Configuration.local || true) {
      return this.getSplittedTranslations(language);
    } else {
      return this.getMonoTranslations(language);
    }
  }

  getMonoTranslations(language: string) {
    const serviceHttpCalls: Observable<any>[] = [];
    const jsonFileCalls: Observable<any>[] = [];
    const manifest = this._manifestService.getManifest();
    //Push shell on manifest
    manifest['shell'] = this.getShellManifest;

    if (language.indexOf('zu_') < 0) {
      // Service Translate assets
      serviceHttpCalls.push(this.getTranslateServiceResources(language));
    }

    // Local assets
    jsonFileCalls.push(this.httpCall(`/assets/i18n/mono_${language}.json`));

    return forkJoin([...jsonFileCalls, ...serviceHttpCalls]).pipe(
      map((result) => {
        let ret = {};
        for (let i = 0; i < result.length; i++) {
          ret = _.merge(ret, result[i]);
        }
        if (_.isEmpty(ret)) {
          // WIP
          return this.getSplittedTranslations(language, true).subscribe(
            (d: any) => {
              console.log(of(d));
              return of(d);
            }
          );
        }
        return ret;
      })
    );
  }

  getSplittedTranslations(language: string, mono: boolean = false) {
    const serviceHttpCalls: Observable<any>[] = [];
    const jsonFileCalls: Observable<any>[] = [];
    const manifest = this._manifestService.getManifest();
    //Push shell on manifest
    manifest['shell'] = this.getShellManifest;

    if (language.indexOf('zu_') < 0 && !mono) {
      // Service Translate assets
      serviceHttpCalls.push(this.getTranslateServiceResources(language));
    }

    Object.keys(manifest).forEach((f) => {
      const data = <CustomRemoteConfig>manifest[f];
      // Local assets
      jsonFileCalls.push(
        this.httpCall(
          `/assets/i18n/${
            data.remoteName ? data.remoteName + '/' : ''
          }${language}.json`
        )
      );
      if ((data.resourceFileNames || []).length > 0) {
        jsonFileCalls.push(
          ...data.resourceFileNames.map((m) =>
            this.httpCall(
              `/assets/i18n/${
                data.remoteName ? data.remoteName + '/' : ''
              }${m}/${language}.json`
            )
          )
        );
      }
    });
    return forkJoin([...jsonFileCalls, ...serviceHttpCalls]).pipe(
      map((result) => {
        let ret = {};
        for (let i = 0; i < result.length; i++) {
          ret = _.merge(ret, result[i]);
        }
        return ret;
      })
    );
  }

  private get getShellManifest() {
    const ret = {
      displayName: 'Shell',
      type: 'module'
    };
    return <CustomRemoteConfig>ret;
  }

  private httpCall = (url: string): Observable<any> => {
    return this._http.get(url).pipe(catchError((error) => of({})));
  };

  private getTranslateServiceResources = (
    language: string
  ): Observable<any> => {
    return this.httpCall(`${Urls().TRANSLATE_SERVICE}/${language}`).pipe(
      map((result: string[]) => {
        let ret = {};
        for (let i = 0; i < result.length; i++) {
          ret = _.merge(ret, result[i]);
        }
        return ret;
      })
    );
  };
}
