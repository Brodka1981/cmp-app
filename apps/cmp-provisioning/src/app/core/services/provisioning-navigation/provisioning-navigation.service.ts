import {Injectable, inject} from '@angular/core';
import {Router} from '@angular/router';
import {NavigationService} from 'shared-lib';
import {
  ManagePageEnum,
  ProjectPageEnum
} from '../../enums/provisioning-pages.enum';
import {CatalogueService} from '../catalogue-service/catalogue.service';

@Injectable({
  providedIn: 'root'
})
export class ProvisioningNavigationService {
  private navigationService = inject(NavigationService);
  private catalogueService = inject(CatalogueService);
  private router = inject(Router);

  public goBack(routeFallBack: string): void {
    this.navigationService.goBack(routeFallBack);
  }

  public getDeploymentPagePath(
    pageEnum: string,
    categoryId?: string,
    typologyId?: string,
    deploymentId?: string,
    typologyChildId?: string,
    deploymentChildId?: string,
    deploymentParentId?: string,
    detailTemplateId?: string,
    detailId?: string
  ): string {
    let pageTarget = '/';
    switch (pageEnum) {
      case ManagePageEnum.Categories:
        pageTarget = `provisioning/deployments/category/${categoryId}`;
        break;
      case ManagePageEnum.Typology:
        pageTarget = `provisioning/deployments/category/${categoryId}/typology/${typologyId}`;
        break;
      case ManagePageEnum.ExternalDetail:
        pageTarget = `provisioning/deployments/category/${categoryId}/typology/${typologyId}/details/${detailTemplateId}/${detailId}`;
        break;
      case ManagePageEnum.Detail:
        pageTarget = `provisioning/deployments/category/${categoryId}/typology/${typologyId}/deployment/${deploymentId}`;
        break;
      case ManagePageEnum.ExternalDetailNested:
        pageTarget = `provisioning/deployments/category/${categoryId}/typology/${typologyId}/deployment/${deploymentId}/details/${detailTemplateId}/${detailId}`;
        break;
      case ManagePageEnum.DetailChild:
        pageTarget = `provisioning/deployments/category/${categoryId}/typology/${typologyId}/deployment/${deploymentId}/typology-child/${typologyChildId}/deployment-child/${deploymentChildId}`;
        break;
      case ManagePageEnum.ExternalDetailChildNested:
        pageTarget = `provisioning/deployments/category/${categoryId}/typology/${typologyId}/deployment/${deploymentId}/typology-child/${typologyChildId}/deployment-child/${deploymentChildId}/details/${detailTemplateId}/${detailId}`;
        break;
      case ManagePageEnum.Create:
        if (deploymentParentId) {
          pageTarget = `provisioning/manage/category/${categoryId}/typology/${typologyId}?deploymentParentId=${deploymentParentId}`;
        } else {
          pageTarget = `provisioning/manage/category/${categoryId}/typology/${typologyId}`;
        }
        break;
      case ManagePageEnum.Edit:
        pageTarget = `provisioning/manage/category/${categoryId}/typology/${typologyId}/deployment/${deploymentId}/edit`;
        break;
      case ManagePageEnum.Duplicate:
        pageTarget = `provisioning/manage/category/${categoryId}/typology/${typologyId}/deployment/${deploymentId}/duplicate`;
        break;
      case ManagePageEnum.Console:
        pageTarget = `provisioning/console`;
        break;
      default:
        break;
    }
    return pageTarget;
  }

  public getProjectPagePath(pageEnum: string, projectId?: string): string {
    let pageTarget = '/';
    switch (pageEnum) {
      case ProjectPageEnum.ProjectsList:
        pageTarget = `provisioning/project`;
        break;
      case ProjectPageEnum.Detail:
        pageTarget = `provisioning/project/${projectId}`;
        break;
      case ProjectPageEnum.Create:
        pageTarget = `provisioning/create-project`;
        break;
      default:
        break;
    }
    return pageTarget;
  }

  public goToDetailChild(
    id: string,
    typologyId: string,
    parentId: string,
    parentName: string,
    rootId?: string
  ) {
    const typology = this.catalogueService.getTypologyDetailData(typologyId);
    if (typology?.availableParents[0]) {
      const typologyParent = this.catalogueService.getTypologyDetailData(
        typology?.availableParents[0]
      );

      this.router.navigate(
        [
          this.getDeploymentPagePath(
            ManagePageEnum.DetailChild,
            typology?.categoryId,
            typologyParent?.id,
            parentId,
            typology?.id,
            id
          )
        ],
        {
          queryParams: {
            typologies: typology?.category,
            nameTypology: typologyParent?.title,
            deploymentName: parentName ?? typologyParent?.title,
            deploymentParentId: parentId,
            deploymentRootId: rootId ?? typologyParent?.categoryId,
            typologyParent: typologyParent?.id
          }
        }
      );
    }
  }

  public goToDetail(id: string, typologyId: string) {
    const typology = this.catalogueService.getTypologyDetailData(typologyId);

    this.router.navigate(
      [
        this.getDeploymentPagePath(
          ManagePageEnum.Detail,
          typology?.categoryId,
          typologyId,
          id
        )
      ],
      {
        queryParams: {
          typologies: typology?.category,
          nameTypology: typology?.title
        }
      }
    );
  }
}
