import {CommonModule, CurrencyPipe} from '@angular/common';
import {NgModule, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ConsumptionComponent} from './consumption.component';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';

import {SharedModule} from '@/apps/cmp-billing/src/shared/shared.module';
import {ResourceContainerComponent} from './resource-container/resource-container.component';
import {WalletContainerComponent} from './wallet-container/wallet-container.component';
import {WalletCardComponent} from './wallet-container/wallet-card/wallet-card.component';
import {WalletSwitchCardComponent} from './wallet-container/wallet-switch-card/wallet-switch-card.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ChargeContainerModule} from './charge-container/charge-container.module';
import {CoreModule} from '../../core/core.module';
import {RouterModule} from '@angular/router';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
        SharedModule,
        CommonModule,
        TranslocoModule,
        AngularSvgIconModule,
        FormsModule,
        ReactiveFormsModule,
        ChargeContainerModule,
        CoreModule,
        RouterModule.forChild([
            {
                path: '',
                children: [
                    {
                        path: 'wallet/consumption',
                        component: ConsumptionComponent
                    },
                    {
                        path: 'wallet/consumption/charge/:id/:chargeData/:category',
                        loadChildren: () => import('./charge-container/charge-detail-container/charge-detail-container.module').then((m) => m.ChargeDetailContainerModule)
                    }
                ]
            }
        ]),
        ConsumptionComponent,
        ResourceContainerComponent,
        WalletContainerComponent,
        WalletCardComponent,
        WalletSwitchCardComponent
    ],
    providers: [CurrencyPipe],
    exports: [SharedModule, ChargeContainerModule]
})
export class ConsumptionModule {}
