import {HttpResponse} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import * as moment from 'moment';
import {BehaviorSubject, Observable} from 'rxjs';
import {Urls} from '../../../../../../apps/cmp-shell/src/app/core/services/urls';
import {NotificationTypeNavigateEnum} from '../../core/enums/notification-navigate.enum';
import {HttpBaseService} from '../http-base.service';
import {NotificationStatusEnum} from '../../models/notification-navigate.models';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private http = inject(HttpBaseService);

  //Update number notification toRead
  private notificatioNumberToReadSubject!: BehaviorSubject<number>;
  get NotificatioNumberToReadSubject() {
    return this.notificatioNumberToReadSubject;
  }

  //Update by SignalR
  private updateNotificationSubject!: BehaviorSubject<any>;
  get UpdateNotificationSubject() {
    return this.updateNotificationSubject;
  }

  //Update notification after patch
  private updateNotificationPatchSubject!: BehaviorSubject<any>;
  get UpdateNotificationPatchSubject() {
    return this.updateNotificationPatchSubject;
  }

  constructor() {
    this.notificatioNumberToReadSubject = new BehaviorSubject(0);
    this.updateNotificationSubject = new BehaviorSubject(false);
    this.updateNotificationPatchSubject = new BehaviorSubject(false);
  }

  getNotifications(
    endpoint: string,
    filters: string
  ): Observable<HttpResponse<any>> {
    const url = `${Urls().NOTIFICATION_SERVICE.base}/${endpoint}?${filters}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getNotificationsStatus(): Observable<HttpResponse<any>> {
    const url = `${Urls().NOTIFICATION_SERVICE.getNotificationsStatus(
      NotificationStatusEnum.Unread
    )}`;
    return this.http.get(url, {}, false);
  }

  getDynamic(endpoint: string): Observable<HttpResponse<any>> {
    const url = `${Urls().NOTIFICATION_SERVICE.base}/${endpoint}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  patchNotificationStatusById(
    id: any,
    status: boolean
  ): Observable<HttpResponse<any>> {
    const body = {
      readStatusEntity: {
        completed: status,
        date: moment().toISOString()
      }
    };

    const url = `${Urls().NOTIFICATION_SERVICE.patchNotificationById(id)}`;
    return this.http.patch(url, body);
  }

  setReadAll(data: any): Observable<HttpResponse<any>> {
    const body = {
      readStatusEntity: {
        completed: true,
        date: moment().toISOString()
      }
    };
    const url = `${Urls().NOTIFICATION_SERVICE.base}?ids=${data}`;
    return this.http.patch(url, body);
  }

  setNotificatioNumberToRead(num: number) {
    this.notificatioNumberToReadSubject.next(num);
  }

  setUpdateNotification(value: boolean) {
    this.updateNotificationSubject.next(value);
  }

  setUpdateNotificationPatch(value: string) {
    this.updateNotificationPatchSubject.next(value);
  }

  getNavigatePath(url: any) {
    let path = '';
    switch (url.type) {
      case NotificationTypeNavigateEnum.Deployment:
        if (url.params.typologyParentId) {
          path = `provisioning/deployments/category/${url.params.categoryId}/typology/${url.params.typologyParentId}/deployment/${url.params.parentId}/typology-child/${url.params.typologyId}/deployment-child/${url.params.id}`;
        } else {
          path = `provisioning/deployments/category/${url.params.categoryId}/typology/${url.params.typologyId}/deployment/${url.params.id}`;
        }
        break;
      case NotificationTypeNavigateEnum.Alerts:
        path = `observability/monitoring/performance/alerts/received-alert-details/${url.params.eventId}`;
        break;
      case NotificationTypeNavigateEnum.ExportLog:
        path = `auditing`;
        break;
    }
    return path;
  }
}
