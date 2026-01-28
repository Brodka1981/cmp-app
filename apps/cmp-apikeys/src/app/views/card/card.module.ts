import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {CardComponent} from './card.component';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {ComponentsUiModule} from '../../components/components-ui.module';
import {FormsModule} from '@angular/forms';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {SharedModule} from '../../../shared/shared.module';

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
                component: CardComponent
            }
        ]),
        ComponentsUiModule,
        FormsModule,
        SortableModule,
        CardComponent
    ],
    exports: [SharedModule]
})
export class CardModule {}
