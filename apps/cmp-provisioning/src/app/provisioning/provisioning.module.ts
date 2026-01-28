import {Urls} from '@/apps/cmp-provisioning/src/app/core/services/urls';
import {DeploymentResolver} from '@/apps/cmp-provisioning/src/app/resolvers/deployment-resolver/deployment.resolver';
import {DeploymentTypologiesResolver} from '@/apps/cmp-provisioning/src/app/resolvers/deployment-typologies/deployment-typologies.resolver';
import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';
import {ModalService, OpaEnum, OpaGuard, OpaTypeEnum} from 'shared-lib';
import {SharedModule} from '../../shared/shared.module';
import {DeploymentDetailResolver} from '../resolvers/deployment-detail-resolver/deployment-detail.resolver';
import {ProjectDetailResolver} from '../resolvers/project-detail-resolver/project-detail.resolver';
import {ExternalDetailResolver} from '../resolvers/external-detail-resolver/external-detail.resolver';
import {ProvisioningComponent} from './provisioning.component';
import {FolderResolver} from "../resolvers/folder-resolver/folder.resolver";
import { FolderDetailResolver } from '../resolvers/folder-detail-resolver/folder-detail.resolver';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        SharedModule,
        RouterModule.forChild([
            {
                path: '',
                component: ProvisioningComponent,
                children: [
                    {
                        path: 'deployments/category/:categoryId',
                        resolve: { deployment: DeploymentResolver },
                        children: [
                            {
                                path: '',
                                resolve: { typologies: DeploymentTypologiesResolver },
                                loadChildren: () => import('../views/manages/deployment-typologies/deployment-typologies.module')
                            },
                            {
                                path: 'typology/:typologyId',
                                resolve: { deployment: DeploymentResolver },
                                children: [
                                    {
                                        path: '',
                                        loadChildren: () => import('../views/manages/deployments/deployments.module')
                                    },
                                    {
                                        path: 'deployment/:deploymentId',
                                        resolve: { detailData: DeploymentDetailResolver },
                                        loadChildren: () => import('../views/manages/deployment-detail/deployment-detail.module')
                                    },
                                    {
                                        path: 'deployment/:deploymentId/typology-child/:typologyChildId/deployment-child/:deploymentChildId',
                                        resolve: { detailData: DeploymentDetailResolver },
                                        loadChildren: () => import('../views/manages/deployment-detail/deployment-detail.module')
                                    },
                                    {
                                        path: 'details/:detailTemplateId/:detailId',
                                        resolve: { detailData: ExternalDetailResolver },
                                        loadChildren: () => import('../views/manages/external-detail/external-detail.module')
                                    }
                                    //
                                ]
                            }
                        ]
                    },
                    {
                        path: 'manage/category/:categoryId/typology/:typologyId',
                        loadChildren: () => import('../views/manages/manage/manage.module')
                    },
                    {
                        path: 'create-project',
                        canActivate: [OpaGuard],
                        data: {
                            opa: {
                                key: OpaEnum.Create,
                                type: OpaTypeEnum.Project,
                                uri: Urls().DEPLOYMENT_SERVICE
                            }
                        },
                        loadChildren: () => import('../views/project/create-project/create-project.module')
                    },
                    {
                        path: 'project',
                        loadChildren: () => import('../views/project/projects/project.module')
                    },
                    {
                        path: 'project/:id',
                        resolve: { projectDetail: ProjectDetailResolver },
                        loadChildren: () => import('../views/project/project-detail/project-detail.module')
                    },
                    {
                      path: 'folder',
                      resolve: { folderData: FolderResolver },
                      loadChildren: () => import('../views/folder/folder-list/folder.module')
                    },
                    {
                      path: 'folder/:id',
                      resolve: { folderDetailData: FolderDetailResolver },
                      loadChildren: () => import('../views/folder/folder-detail/folder-detail.module')
                    },
                    {
                        path: 'console',
                        loadChildren: () => import('../views/manages/console/console.module').then((mod) => mod.ConsoleModule)
                    }
                ]
            }
        ]),
        ProvisioningComponent
    ],
    exports: [SharedModule],
    providers: [OpaGuard, ModalService]
})
export class ProvisioningModule {}
