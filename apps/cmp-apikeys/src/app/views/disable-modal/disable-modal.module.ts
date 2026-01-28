import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {ComponentsUiModule} from '../../components/components-ui.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {SharedModule} from '../../../shared/shared.module';
import {DisableModalComponent} from './disable-modal.component';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
        SharedModule,
        CommonModule,
        TranslocoModule,
        AngularSvgIconModule,
        ReactiveFormsModule,
        RouterModule.forChild([]),
        ComponentsUiModule,
        FormsModule,
        SortableModule,
        DisableModalComponent
    ],
    exports: [DisableModalComponent]
})
export class DisableModalModule {}
