import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ChargeDetailContainerComponent} from './charge-detail-container.component';
import {SharedModule} from '@/apps/cmp-billing/src/shared/shared.module';
import {RouterModule, Routes} from '@angular/router';
import {ChargeDetailListComponent} from './charge-detail-list/charge-detail-list.component';
import {ChargeDetailCardComponent} from './charge-detail-card/charge-detail-card.component';

const routes: Routes = [{path: '', component: ChargeDetailContainerComponent}];

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [CommonModule, SharedModule, RouterModule.forChild(routes), ChargeDetailContainerComponent,
        ChargeDetailListComponent,
        ChargeDetailCardComponent]
})
export class ChargeDetailContainerModule {}
