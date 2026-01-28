import {CommonModule} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule, Routes} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {ModalService} from 'shared-lib';
import {SharedModule} from '../../../../shared/shared.module';

import {ProjectListComponent} from './project-list/project-list.component';
import {ProjectComponent} from './project.component';

const routes: Routes = [{path: '', component: ProjectComponent}];

@NgModule({
    imports: [
    CommonModule,
    SharedModule,
    HttpClientModule,
    FormsModule,
    TranslocoModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
    ProjectComponent, ProjectListComponent
],
    providers: [ModalService],
    exports: [SharedModule]
})
export default class ProjectModule {}
