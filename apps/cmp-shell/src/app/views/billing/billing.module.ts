import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';
import {BillingComponent} from '@/apps/cmp-shell/src/app/views/billing/billing.component';

const ROUTE = [{path: '', component: BillingComponent}];

@NgModule({
  declarations: [BillingComponent],
  imports: [
    CommonModule,
    TranslocoModule,
    SharedLibModule,
    RouterModule.forChild(ROUTE)
  ]
})
export class BillingModule {}
