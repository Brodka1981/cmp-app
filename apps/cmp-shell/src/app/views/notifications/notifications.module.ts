import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {NotificationsComponent} from '@/apps/cmp-shell/src/app/views/notifications/notifications.component';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';

const ROUTE = [{path: '', component: NotificationsComponent}];

@NgModule({
  declarations: [NotificationsComponent],
  imports: [
    CommonModule,
    TranslocoModule,
    SharedLibModule,
    RouterModule.forChild(ROUTE)
  ]
})
export class NotificationsModule {}
