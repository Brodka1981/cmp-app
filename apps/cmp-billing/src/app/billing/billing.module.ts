import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {BillingComponent} from './billing.component';
import {ConsumptionModule} from '../views/consumption/consumption.module';
import {ModalService} from 'shared-lib';
@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [ConsumptionModule, BillingComponent],
    providers: [ModalService]
})
export class BillingModule {}
