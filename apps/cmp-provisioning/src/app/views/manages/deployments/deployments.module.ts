import {SharedModule} from '@/apps/cmp-provisioning/src/shared/shared.module';
import {CommonModule} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {TranslateModule} from '@ngx-translate/core';

import {DeploymentsComponent} from './deployments.component';

const routes: Routes = [{path: '', component: DeploymentsComponent}];

@NgModule({
    imports: [
        CommonModule,
        SharedModule,
        TranslateModule,
        HttpClientModule,
        RouterModule.forChild(routes),
        DeploymentsComponent
    ],
    exports: [SharedModule]
})
export default class DeploymentsModule {}
