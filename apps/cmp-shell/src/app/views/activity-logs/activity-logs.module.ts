import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';
import {ActivityLogsComponent} from '@/apps/cmp-shell/src/app/views/activity-logs/activity-logs.component';

const ROUTE = [{path: '', component: ActivityLogsComponent}];

@NgModule({
  declarations: [ActivityLogsComponent],
  imports: [
    CommonModule,
    TranslocoModule,
    SharedLibModule,
    RouterModule.forChild(ROUTE)
  ]
})
export class ActivityLogsModule {}
