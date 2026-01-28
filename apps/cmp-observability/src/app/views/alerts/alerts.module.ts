import {CommonModule, CurrencyPipe} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {SharedModule} from 'apps/cmp-observability/src/shared/shared.module';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {ComponentsUiModule} from '../../components/components-ui.module';
import {AlertsDetailComponent} from './alerts-detail/alerts-detail.component';
import {AlertsComponent} from './alerts.component';
import {CreatedAlertsListComponent} from './created-alerts-list/created-alerts-list.component';
import {NewAlertComponent} from './new-alert/new-alert.component';
import {VpnAlertServiceStepComponent} from './new-alert/vpn-alert-service-step/vpn-alert-service-step.component';
import {ReceivedAlertsDetailComponent} from './received-alerts-list/received-alerts-detail/received-alerts-detail.component';
import {ReceivedAlertsListComponent} from './received-alerts-list/received-alerts-list.component';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
        SharedModule,
        CommonModule,
        TranslocoModule,
        HttpClientModule,
        AngularSvgIconModule,
        // RouterModule.forChild([
        //   {
        //     path: '',
        //     component: AlertsComponent
        //   }
        //   // {
        //   //   path: 'monitoring/alerts/create-new-alert',
        //   //   data: {dataSource: 'alerts'},
        //   //   component: NewAlertComponent
        //   // },
        // ]),
        ComponentsUiModule,
        FormsModule,
        ReactiveFormsModule,
        SortableModule,
        AlertsComponent,
        CreatedAlertsListComponent,
        ReceivedAlertsListComponent,
        NewAlertComponent,
        ReceivedAlertsDetailComponent,
        AlertsDetailComponent,
        VpnAlertServiceStepComponent
    ],
    providers: [CurrencyPipe],
    exports: [SharedModule, AlertsComponent]
})
export class AlertModule {}
