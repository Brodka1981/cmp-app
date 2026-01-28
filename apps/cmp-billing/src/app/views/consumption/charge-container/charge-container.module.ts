import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {ChargeContainerComponent} from './charge-container.component';
import {CommonModule} from '@angular/common';

import {SharedLibModule} from 'shared-lib';
import {ChargeListComponent} from './charge-list/charge-list.component';
import {SharedModule} from '../../../../shared/shared.module';
import {ChargeChartContainerComponent} from './charge-chart-container/charge-chart-container.component';
import {ChargeChartFiltersComponent} from './charge-chart-container/charge-chart-filters/charge-chart-filters.component';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
        SharedLibModule,
        SharedModule,
        CommonModule,
        TranslocoModule,
        AngularSvgIconModule,
        FormsModule,
        ReactiveFormsModule,
        SortableModule,
        ChargeContainerComponent,
        ChargeListComponent,
        ChargeChartContainerComponent,
        ChargeChartFiltersComponent
    ],
    exports: [ChargeContainerComponent]
})
export class ChargeContainerModule {}
