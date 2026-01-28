import {inject, Injectable} from '@angular/core';
import {map, Observable} from 'rxjs';
import {HttpBaseService} from 'shared-lib';
import {
  MaintenanceListMsg,
  MaintenanceMessagesDTO,
  MessagesTranslationDTO
} from '../../models/maintenance.model';
import {Urls} from '../urls';

@Injectable({
  providedIn: 'root'
})
export class ManintenanceService {
  private _http = inject(HttpBaseService);

  getMaintenanceMessages(): Observable<MaintenanceListMsg[]> {
    return this._http
      .get(Urls().DASHBOARD_SERVICE.maintenanceMessages, {}, false)
      .pipe(map((res) => this.mapMessagesDTO(res)));
  }

  private mapMessagesDTO(messages: MaintenanceMessagesDTO[]) {
    let messageList: MaintenanceListMsg[] = [];

    if (messages && messages.length > 0) {
      messages.sort((a, b) => a.order - b.order);
      messages.forEach((msgDTO: MaintenanceMessagesDTO) => {
        let msg: MaintenanceListMsg = {};
        const msgTranslations = msgDTO.translations;
        msgTranslations.forEach((translation: MessagesTranslationDTO) => {
          let languages = translation.language.split('-')[1];

          msg[languages] = {
            title: translation.title,
            description: translation.value
          };
        });
        messageList.push(msg);
      });
    }
    return messageList;
  }
}
