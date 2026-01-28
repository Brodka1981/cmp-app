import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {MainComponent} from './main.component';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';

import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {SharedModule} from '../../shared/shared.module';
import {ResourceContainerComponent} from './resource-container/resource-container/resource-container.component';
import {ResourceListModule} from './resource-container/resource-container/resource-list/resource-list.module';
import {ExportLogComponent} from './resource-container/resource-container/export-log/export-log.component';
import {NewExportComponent} from './resource-container/resource-container/export-log/new-export/new-export.component';
import {ConfirmGuard} from 'shared-lib';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
        SharedModule,
        CommonModule,
        TranslocoModule,
        AngularSvgIconModule,
        ReactiveFormsModule,
        ResourceListModule,
        RouterModule.forChild([
            {
                path: '',
                component: MainComponent
            },
            {
                path: 'resource/:id',
                loadChildren: () => import('./resource-container/resource-container/resource-detail-container/resource-detail-container.module').then((m) => m.ResourceDetailContainerModule)
            },
            {
                path: 'new-data-export',
                component: NewExportComponent,
                canDeactivate: [ConfirmGuard]
            },
            {
                path: 'edit-data-export',
                component: NewExportComponent,
                canDeactivate: [ConfirmGuard]
            }
        ]),
        ReactiveFormsModule,
        FormsModule,
        SortableModule,
        MainComponent,
        ResourceContainerComponent,
        ExportLogComponent,
        NewExportComponent
    ],
    exports: [SharedModule, ResourceListModule]
})
export class MainModule {}
