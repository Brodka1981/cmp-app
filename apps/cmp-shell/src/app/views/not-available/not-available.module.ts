import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';
import {NotAvailableComponent} from '@/apps/cmp-shell/src/app/views/not-available/not-available.component';

const ROUTE = [{path: '', component: NotAvailableComponent}];

@NgModule({
  declarations: [NotAvailableComponent],
  imports: [
    CommonModule,
    TranslocoModule,
    SharedLibModule,
    RouterModule.forChild(ROUTE)
  ]
})
export class NotAvailableModule {}
