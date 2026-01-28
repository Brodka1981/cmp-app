import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';

import {FormsModule} from '@angular/forms';
import {SharedModule} from '../../shared/shared.module';
import {DashboardComponent} from './dashboard.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        SharedModule,
        RouterModule.forChild([
            {
                path: '',
                component: DashboardComponent,
                children: [
                    {
                        path: '',
                        loadChildren: () => import('../views/home/home.module').then((m) => m.HomeModule)
                    }
                ]
            }
        ]),
        DashboardComponent
    ],
    exports: [SharedModule]
})
export class DashboardModule {}
