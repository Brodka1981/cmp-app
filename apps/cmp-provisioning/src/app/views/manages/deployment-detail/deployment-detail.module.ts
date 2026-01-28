import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule, Routes} from '@angular/router';
import {ModalModule} from 'ngx-bootstrap/modal';
import {SharedModule} from '../../../../shared/shared.module';

import {ExternalDetailResolver} from '@/apps/cmp-provisioning/src/app/resolvers/external-detail-resolver/external-detail.resolver';
import {ModalService} from 'shared-lib';

import {DeploymentDetailComponent} from './deployment-detail.component';
import {DeploymentDetailInfoListComponent} from './detail-sections/deployment-detail-info-list/deployment-detail-info-list.component';
import {DeploymentDetailInfoRightComponent} from './detail-sections/deployment-detail-info-right/deployment-detail-info-right.component';
import {AuditingResourceDetailContainerComponent} from './load-component-mfe/auditing-resource-detail-container/auditing-resource-detail-container.component';

const routes: Routes = [
  {
    path: '',
    component: DeploymentDetailComponent
  },
  {
    path: 'resource/:id',
    component: AuditingResourceDetailContainerComponent
  },
  {
    path: 'details/:detailTemplateId/:detailId',
    resolve: {detailData: ExternalDetailResolver},
    component: DeploymentDetailComponent
  }
];

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
    FormsModule,
    ModalModule.forRoot(),
    ReactiveFormsModule,
    CommonModule,
    SharedModule,
    RouterModule.forChild(routes),
    DeploymentDetailComponent,
    DeploymentDetailInfoListComponent,
    DeploymentDetailInfoRightComponent
],
    providers: [ModalService]
})
export default class DeploymentDetailModule {}
