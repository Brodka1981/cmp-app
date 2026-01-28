import {Urls} from '@/apps/cmp-provisioning/src/app/core/services/urls';
import {SharedModule} from '@/apps/cmp-provisioning/src/shared/shared.module';
import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ConfirmGuard, OpaEnum, OpaGuard, OpaTypeEnum} from 'shared-lib';
import {ComponentsUiModule} from '../../../components/components-ui.module';

import {ManageModeEnum} from '../../../core/enums/mange-mode-enum';
import {ManageResolver} from '../../../resolvers/manage-resolver/manage-resolver.resolver';
import {DuplicateManageComponent} from './duplicate/duplicate-manage/duplicate-manage.component';
import {EditManageComponent} from './edit/edit-manage/edit-manage.component';
import {ManageComponent} from './manage.component';

const routes: Routes = [
  {
    path: '',
    resolve: {
      manageData: ManageResolver
    },
    component: ManageComponent,
    canDeactivate: [ConfirmGuard],
    canActivate: [OpaGuard],
    data: {
      resolverMode: ManageModeEnum.Create,
      opa: {
        key: OpaEnum.Create,
        type: OpaTypeEnum.Deployments,
        uri: Urls().DEPLOYMENT_SERVICE,
        uriCatalogue: Urls().CATALOGUE_SERVICE
      }
    }
  },
  {
    path: 'deployment/:deploymentId/edit',
    resolve: {
      manageData: ManageResolver
    },
    component: EditManageComponent,
    canDeactivate: [ConfirmGuard],
    canActivate: [OpaGuard],
    data: {
      resolverMode: ManageModeEnum.Edit,
      opa: {
        key: OpaEnum.Edit,
        type: OpaTypeEnum.Deployments,
        uri: Urls().DEPLOYMENT_SERVICE,
        uriCatalogue: Urls().CATALOGUE_SERVICE
      }
    }
  },
  {
    path: 'deployment/:deploymentId/duplicate',
    resolve: {
      manageData: ManageResolver
    },
    component: DuplicateManageComponent,
    canDeactivate: [ConfirmGuard],
    canActivate: [OpaGuard],
    data: {
      resolverMode: ManageModeEnum.Duplicate,
      opa: {
        key: OpaEnum.Duplicate,
        type: OpaTypeEnum.Deployments,
        uri: Urls().DEPLOYMENT_SERVICE,
        uriCatalogue: Urls().CATALOGUE_SERVICE
      }
    }
  }
];

@NgModule({
  imports: [
    SharedModule,
    CommonModule,
    ComponentsUiModule,
    RouterModule.forChild(routes),
    ManageComponent,
    EditManageComponent,
    DuplicateManageComponent
],
  exports: [SharedModule]
})
export default class ManageModule {}
