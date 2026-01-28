import {ProjectConsumeDetailComponent} from '@/apps/cmp-provisioning/src/app/views/project/project-detail/project-detail-sections/project-info-tabs/project-consume/project-consume-detail/project-consume-detail.component';
import {SharedModule} from '@/apps/cmp-provisioning/src/shared/shared.module';
import {CommonModule} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule, Routes} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';

import {ProjectCostComponent} from './project-detail-sections/project-cost/project-cost.component';
import {ProjectEditCostComponent} from './project-detail-sections/project-cost/project-edit-cost/project-edit-cost.component';
import {ProjectDashboardComponent} from './project-detail-sections/project-dashboard/project-dashboard.component';
import {ProjectEditInfoComponent} from './project-detail-sections/project-dashboard/project-edit-info/project-edit-info.component';
import {ProjectInfoListComponent} from './project-detail-sections/project-info-list/project-info-list.component';
import {ProjectActivitiesDetailComponent} from './project-detail-sections/project-info-tabs/project-activities/project-activities-detail/project-activities-detail.component';
import {ProjectActivitiesComponent} from './project-detail-sections/project-info-tabs/project-activities/project-activities.component';
import {ProjectConsumeComponent} from './project-detail-sections/project-info-tabs/project-consume/project-consume.component';
import {ProjectInfoTabsComponent} from './project-detail-sections/project-info-tabs/project-info-tabs.component';
import {ImportResourcesComponent} from './project-detail-sections/project-info-tabs/project-resources/import-resources/import-resources.component';
import {MoveResourcesComponent} from './project-detail-sections/project-info-tabs/project-resources/move-resources/move-resources.component';
import {ProjectCreateResourceComponent} from './project-detail-sections/project-info-tabs/project-resources/project-create-resource/project-create-resource.component';
import {ProjectResourcesListComponent} from './project-detail-sections/project-info-tabs/project-resources/project-resources-list/project-resources-list.component';
import {ProjectResourcesComponent} from './project-detail-sections/project-info-tabs/project-resources/project-resources.component';
import {ProjectDetailComponent} from './project-detail.component';

const routes: Routes = [
  {
    path: '',
    component: ProjectDetailComponent
  },
  {
    path: 'charge/:id/:dataCharge/:category',
    component: ProjectConsumeDetailComponent
  },
  {
    path: 'resource/:id',
    component: ProjectActivitiesDetailComponent
  }
];

@NgModule({
    imports: [
    CommonModule,
    SharedModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    RouterModule.forChild(routes),
    ProjectDetailComponent,
    ProjectCostComponent,
    ProjectDashboardComponent,
    ProjectInfoListComponent,
    ProjectInfoTabsComponent,
    ProjectResourcesListComponent,
    ProjectEditCostComponent,
    ProjectEditInfoComponent,
    MoveResourcesComponent,
    ImportResourcesComponent,
    ProjectCreateResourceComponent,
    ProjectResourcesComponent,
    ProjectActivitiesComponent,
    ProjectConsumeComponent,
    ProjectConsumeDetailComponent,
    ProjectActivitiesDetailComponent
],
    providers: [],
    exports: [SharedModule]
})
export default class ProjectDetailModule {}
