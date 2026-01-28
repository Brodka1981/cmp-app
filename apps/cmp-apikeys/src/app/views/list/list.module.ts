import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ListComponent} from './list.component';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {ComponentsUiModule} from '../../components/components-ui.module';
import {FormsModule} from '@angular/forms';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {SharedModule} from '../../../shared/shared.module';
import {ModalService} from 'shared-lib';
import {DeleteModalModule} from '../delete-modal/delete-modal.module';
import {DisableModalModule} from '../disable-modal/disable-modal.module';
import {EnableModalModule} from '../enable-modal/enable-modal.module';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
        SharedModule,
        CommonModule,
        TranslocoModule,
        AngularSvgIconModule,
        RouterModule.forChild([
            {
                path: '',
                component: ListComponent
            }
        ]),
        ComponentsUiModule,
        FormsModule,
        SortableModule,
        DeleteModalModule,
        DisableModalModule,
        EnableModalModule,
        ListComponent
    ],
    providers: [ModalService],
    exports: [SharedModule]
})
export class ListModule {}
