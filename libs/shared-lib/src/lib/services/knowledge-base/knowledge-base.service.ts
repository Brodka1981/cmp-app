import {Injectable, inject} from '@angular/core';
import {Observable, of} from 'rxjs';
import {
  kbRefLinks,
  kbReference,
  langReference
} from '../../core/models/kbReference.model';
import {HttpBaseService} from '../http-base.service';
import {LanguagesService} from '../languages/languages.service';

const KB_LINKS_KEY = 'kb-links';

@Injectable({
  providedIn: 'root'
})
export class KnowledgeBaseService {
  private _http = inject(HttpBaseService);
  private readonly _languageService = inject(LanguagesService);

  private getKBLinksStored() {
    const kbStored = sessionStorage.getItem(KB_LINKS_KEY);
    return kbStored ? JSON.parse(kbStored) : null;
  }

  getKbLinks(url: string): Observable<kbReference[] | kbRefLinks> {
    const kbStored = this.getKBLinksStored();
    if (kbStored) {
      return of(kbStored);
    } else {
      return this._http.get(url, {}, false);
    }
  }

  getKBLinkByID(id: string) {
    const kbStored = this.getKBLinksStored();
    let url: string = `https://kb.cloud.it/cmp/id=${id}`;
    if (kbStored[id]) {
      const u = kbStored[id]?.lang.find(
        (l: langReference) => l.code === this._languageService.currentLangCode
      );
      url = u?.url ? u.url : kbStored[id]?.linkKb ? kbStored[id].linkKb : url;
    }
    return url;
  }

  setKBLinks(kbRef: kbReference[] | kbRefLinks) {
    if (Array.isArray(kbRef)) {
      let kbLinks: {[key: string]: any} = {};
      kbRef.forEach(({id, linkKb, lang}: kbReference) => {
        kbLinks[id] = {linkKb, lang};
      });

      sessionStorage.setItem(KB_LINKS_KEY, JSON.stringify(kbLinks));
    }
  }
}
