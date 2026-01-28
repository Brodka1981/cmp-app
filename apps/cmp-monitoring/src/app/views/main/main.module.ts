import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {MainComponent} from './main.component';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {ComponentsUiModule} from '../../components/components-ui.module';
import {SharedModule} from '@/apps/cmp-monitoring/src/shared/shared.module';
import {FormsModule} from '@angular/forms';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {ModalService, SharedLibModule} from 'shared-lib';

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
                component: MainComponent
            }
        ]),
        ComponentsUiModule,
        FormsModule,
        SortableModule,
        MainComponent
    ],
    providers: [ModalService],
    exports: [MainComponent, SharedModule, SharedLibModule, CommonModule]
})
export class MainModule {}
