import {SharedModule} from '@/apps/cmp-provisioning/src/shared/shared.module';
import {CommonModule} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {TranslateModule} from '@ngx-translate/core';

import {DeploymentTypologiesComponent} from '@/apps/cmp-provisioning/src/app/views/manages/deployment-typologies/deployment-typologies.component';

const routes: Routes = [{path: '', component: DeploymentTypologiesComponent}];

@NgModule({
    imports: [
        CommonModule,
        SharedModule,
        TranslateModule,
        HttpClientModule,
        RouterModule.forChild(routes),
        DeploymentTypologiesComponent
    ],
    exports: [SharedModule]
})
export default class DeploymentTypologiesModule {}
