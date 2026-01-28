import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {FormsModule} from '@angular/forms';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {ResourceListComponent} from './resource-list.component';
import {SharedModule} from '@coreui/angular';

import {SharedLibModule} from 'shared-lib';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
        SharedLibModule,
        SharedModule,
        CommonModule,
        TranslocoModule,
        AngularSvgIconModule,
        FormsModule,
        SortableModule,
        ResourceListComponent
    ],
    exports: [ResourceListComponent]
})
export class ResourceListModule {}
