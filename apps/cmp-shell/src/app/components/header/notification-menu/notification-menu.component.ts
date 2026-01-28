import {SlicePipe} from '@angular/common';
import {
  Component,
  Injectable,
  Input,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {
  TourAnchorNgxBootstrapDirective,
  TourAnchorNgxBootstrapPopoverDirective
} from 'ngx-ui-tour-ngx-bootstrap';
import {
  FilterDataTable,
  NotificationPatchEnum,
  NotificationService,
  SharedLibModule,
  TableDynamicService,
  TableService
} from 'shared-lib';

@Injectable({
  providedIn: 'root'
})
@Component({
  selector: 'aru-notification-menu',
  templateUrl: 'notification-menu.component.html',
  styleUrls: ['notification-menu.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [
    TranslocoModule,
    TourAnchorNgxBootstrapDirective,
    TourAnchorNgxBootstrapPopoverDirective,
    SharedLibModule,
    SlicePipe
  ]
})
export class NotificationMenuComponent {
  private tableService = inject(TableService);
  tableDynamicService = inject(TableDynamicService);
  private router = inject(Router);
  private notificationService = inject(NotificationService);

  notificatioNumberToRead = 0;
  getNotificationsSubscribe: any;
  @Input() notifications: any[] = [];
  firstInit = true;
  loader = true;

  constructor() {
    this.initNotifications();
    this.notificationService.UpdateNotificationSubject.subscribe(
      (res: number) => {
        if (res) {
          this.loader = true;
          this.initNotifications();
        }
      }
    );

    this.notificationService.UpdateNotificationPatchSubject.subscribe(
      (res: string) => {
        if (res && res === NotificationPatchEnum.NotificationCenter) {
          this.loader = true;
          this.initNotifications();
        }
      }
    );
  }

  initNotifications() {
    const filterData = new FilterDataTable();
    const filters = this.tableService.setQueryFilters(0, 10, filterData);
    const objApi = {
      verb: 'get',
      service: 'deployment',
      endpoint:
        '/web/notifications/search?filter=read:eq(false)&sort=creationDate:desc'
    };
    this.getNotificationsSubscribe &&
      this.getNotificationsSubscribe.unsubscribe();
    this.getNotificationsSubscribe = this.tableDynamicService
      .dynamicAction(
        objApi.service,
        objApi.verb,
        objApi.endpoint,
        !this.firstInit,
        {},
        filters,
        {
          observe: 'response'
        }
      )
      .subscribe(
        async (data: any) => {
          this.loader = false;
          const {rows, rowsFormatted, totalElements} =
            this.tableService.setTableRows(data, 'x-elements-deployment');
          this.notifications = rows;
          this.notificatioNumberToRead = totalElements || 0;
          this.notificationService.setNotificatioNumberToRead(
            this.notificatioNumberToRead
          );
          this.firstInit = false;
        },
        (error: any) => {
          this.loader = false;
        }
      );
  }

  openNotifications(event: any) {
    this.router.navigate(['notifications']);
  }

  handleNotification(row: any) {
    if (!row?.readStatus) {
      this.notificationService
        .patchNotificationStatusById(row.id, true)
        .subscribe((res: any) => {
          this.initNotifications();
          this.notificationService.setUpdateNotificationPatch(
            NotificationPatchEnum.NotificationHeader
          );
        });
    }
  }

  handleActionNotification(row: any) {
    const url = row.url;
    const path = this.notificationService.getNavigatePath(url);
    this.router.navigate([path]);
  }
}
