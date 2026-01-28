import {SharedModule} from '@/apps/cmp-provisioning/src/shared/shared.module';
import {CommonModule} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ConfirmGuard} from 'shared-lib';

import {CreateProjectComponent} from './create-project.component';

const routes: Routes = [
  {path: '', component: CreateProjectComponent, canDeactivate: [ConfirmGuard]}
];

@NgModule({
    imports: [
    CommonModule,
    SharedModule,
    HttpClientModule,
    RouterModule.forChild(routes),
    CreateProjectComponent
],
    exports: [SharedModule]
})
export default class CreateProjectModule {}
