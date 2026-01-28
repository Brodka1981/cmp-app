import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {CommonModule, CurrencyPipe} from '@angular/common';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {ComponentsUiModule} from '../../components/components-ui.module';
import {SharedModule} from 'apps/cmp-observability/src/shared/shared.module';
import {ObservabilityComponent} from './observability.component';
import {ResourceContainerComponent} from './resource-container/resource-container.component';
import {ManageResourcesComponent} from './resource-container/manage-resources/manage-resources.component';
import {FormsModule} from '@angular/forms';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {HttpClientModule} from '@angular/common/http';
import {APP_ROUTES} from '../../observability/observability.routes';
import {AlertModule} from '../alerts/alerts.module';
import {ObservabilityListModule} from '../observability-list/observability-list.module';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    declarations: [ObservabilityComponent],
    imports: [
        SharedModule,
        CommonModule,
        TranslocoModule,
        HttpClientModule,
        AngularSvgIconModule,
        ComponentsUiModule,
        FormsModule,
        SortableModule,
        AlertModule,
        ResourceContainerComponent,
        ManageResourcesComponent
    ],
    providers: [CurrencyPipe],
    bootstrap: [ObservabilityComponent],
    exports: [SharedModule, ManageResourcesComponent]
})
export class ObservabilityModule1 {}
