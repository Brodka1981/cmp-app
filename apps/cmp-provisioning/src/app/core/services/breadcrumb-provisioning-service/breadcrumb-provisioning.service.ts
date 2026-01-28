import {
  ManagePageEnum,
  ProjectPageEnum
} from '@/apps/cmp-provisioning/src/app/core/enums/provisioning-pages.enum';
import {CatalogueService} from '@/apps/cmp-provisioning/src/app/core/services/catalogue-service/catalogue.service';
import {ProvisioningNavigationService} from '@/apps/cmp-provisioning/src/app/core/services/provisioning-navigation/provisioning-navigation.service';
import {Injectable, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoService} from '@ngneat/transloco';
import {BreadcrumbService} from 'shared-lib';
import {Typology} from '../../models/Typology.model';

@Injectable({
  providedIn: 'root'
})
export class BreadcrumbProvisioningService {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private translocoService = inject(TranslocoService);
  private navigationService = inject(ProvisioningNavigationService);
  private breadcrumbService = inject(BreadcrumbService);
  private catalogueService = inject(CatalogueService);

  //_______________________DEPLOYMENTS_________________________________
  //Deployments
  setBreadcrumb(categoryId: string, templateTypology: any) {
    const typologiesParam =
      this.activatedRoute.snapshot.queryParamMap.get('typologies');
    if (typologiesParam) {
      let breadcrumbs = this.getBreadManagePageEnumCategories(
        typologiesParam,
        categoryId,
        {}
      );
      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadDefault(templateTypology[0]?.title)
      ];
      this.breadcrumbService.setBreadcrumb(breadcrumbs);
    }
  }

  //DeploymentsDetail
  setBreadcrumbDetail(
    categoryId: string,
    typologyId: string,
    deploymentDetail: any,
    deploymentData?: any
  ) {
    let params = this.getParamsUrl();
    if (Object.keys(params).length === 0) {
      const paramsNoURL = this.getParamsFromDeploymentData(
        deploymentData,
        typologyId
      );
      params = paramsNoURL;
    }

    let breadcrumbs: any[] = [];
    const typologiesParam = params['typologies'];
    if (typologiesParam) {
      const q = {
        typologies: typologiesParam
      };
      breadcrumbs = this.getBreadManagePageEnumCategories(
        typologiesParam,
        categoryId,
        q
      );
    }

    const typologyParent = params['typologyParent'];
    let typologyTarget = typologyParent ? typologyParent : typologyId;
    let nameTypology = params['nameTypology'];
    if (typologiesParam !== 'Storage')
      nameTypology = this.catalogueService.typologies.find(
        (t: Typology) => t.id === typologyTarget
      )?.title;

    if (nameTypology && typologiesParam !== 'Storage')
      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumTypology(
          nameTypology || deploymentDetail.spec.title,
          categoryId,
          typologyTarget,
          typologiesParam
            ? {
                typologies: typologiesParam
              }
            : {}
        )
      ];

    const nameProject = params['nameProject'];
    const projectId = params['projectId'];
    if (nameProject && projectId) {
      breadcrumbs = [
        this.getBreadProjectPageEnumProjectsList(
          'PROVISIONING_FILE.BREADCRUMB.PROJECT_TITLE'
        ),
        this.getBreadProjectPageEnumDetail(nameProject as string, projectId)
      ];
    }

    const deploymentName =
      typologyParent === 'blockStorage'
        ? (nameTypology ?? params['deploymentName'])
        : params['deploymentName'];
    const deploymentParentId = params['deploymentParentId'];
    if (deploymentName && deploymentParentId) {
      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumDetail(
          deploymentName as string,
          categoryId,
          typologyParent ? typologyParent : typologyId,
          deploymentParentId,
          this.getQueryParams(
            typologiesParam,
            projectId,
            nameProject,
            nameTypology
          )
        )
      ];
    }

    breadcrumbs.push(this.getBreadDefault(deploymentDetail.spec.details.name));
    this.breadcrumbService.setBreadcrumb(breadcrumbs);
  }

  //EditManage / DuplicateManage
  setBreadcrumbActions(
    categoryId: string,
    typologyId: string,
    deploymentId: string,
    template: any
  ) {
    let breadcrumbs: any[] = [];
    const typologiesParam =
      this.activatedRoute.snapshot.queryParamMap.get('typologies');
    if (typologiesParam) {
      const q = {
        typologies: typologiesParam
      };
      breadcrumbs = this.getBreadManagePageEnumCategories(
        typologiesParam,
        categoryId,
        q
      );
    }

    const deploymentName =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentName');
    const deploymentParentId =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentParentId');
    const deploymentParentName = this.activatedRoute.snapshot.queryParamMap.get(
      'deploymentParentName'
    );
    const deploymentRootName =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentRootName');
    const deploymentRootId =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentRootId');

    const nameTypology =
      this.activatedRoute.snapshot.queryParamMap.get('nameTypology');
    const typologyRoot =
      this.activatedRoute.snapshot.queryParamMap.get('typologyRoot');
    const typologyParent =
      this.activatedRoute.snapshot.queryParamMap.get('typologyParent');
    if (
      (nameTypology && !deploymentParentName) ||
      (nameTypology &&
        deploymentParentName &&
        this.translocoService.translate(nameTypology) !==
          this.translocoService.translate(deploymentParentName))
    )
      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumTypology(
          nameTypology || 'Deployments',
          categoryId,
          typologyRoot
            ? typologyRoot
            : typologyParent
              ? typologyParent
              : typologyId,
          typologiesParam
            ? {
                typologies: typologiesParam
              }
            : {}
        )
      ];

    const projectId =
      this.activatedRoute.snapshot.queryParamMap.get('projectId');
    const nameProject =
      this.activatedRoute.snapshot.queryParamMap.get('nameProject');
    if (nameProject && projectId) {
      breadcrumbs = [
        this.getBreadProjectPageEnumProjectsList(
          'PROVISIONING_FILE.BREADCRUMB.PROJECT_TITLE'
        ),
        this.getBreadProjectPageEnumDetail(nameProject as string, projectId),
        this.getBreadManagePageEnumDetail(
          deploymentName as string,
          categoryId,
          typologyId,
          deploymentId,
          this.getQueryParams(
            typologiesParam,
            projectId,
            nameProject,
            nameTypology
          )
        )
      ];
    }

    if (deploymentRootName && deploymentRootId) {
      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumDetail(
          deploymentRootName as string,
          categoryId,
          typologyRoot ? typologyRoot : typologyId,
          deploymentRootId,
          this.getQueryParams(
            typologiesParam,
            projectId,
            nameProject,
            nameTypology
          )
        )
      ];

      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumDetailChild(
          deploymentName as string,
          categoryId,
          typologyRoot
            ? typologyRoot
            : typologyParent
              ? typologyParent
              : typologyId,
          deploymentRootId
            ? deploymentRootId
            : deploymentParentId
              ? deploymentParentId
              : '',
          typologyParent ? typologyParent : typologyId,
          deploymentParentId ?? '',
          this.getQueryParams(
            typologiesParam,
            null,
            null,
            nameTypology,
            deploymentRootName,
            typologyRoot,
            deploymentRootId
          )
        )
      ];
    } else if (deploymentParentId && deploymentParentName && typologyParent) {
      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumDetail(
          deploymentParentName as string,
          categoryId,
          typologyParent,
          deploymentParentId,
          typologiesParam
            ? {
                typologies: typologiesParam,
                nameTypology
              }
            : {}
        ),
        this.getBreadManagePageEnumDetailChild(
          deploymentName as string,
          categoryId,
          typologyParent,
          deploymentParentId,
          typologyId,
          deploymentId,
          this.getQueryParams(
            typologiesParam,
            null,
            null,
            nameTypology,
            deploymentParentName,
            typologyParent,
            deploymentParentId
          )
        )
      ];
    }

    if (
      deploymentName &&
      !deploymentParentId &&
      !deploymentParentName &&
      !typologyParent &&
      !deploymentRootId
    ) {
      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumDetail(
          deploymentName as string,
          categoryId,
          typologyId,
          deploymentId,
          this.getQueryParams(
            typologiesParam,
            projectId,
            nameProject,
            nameTypology
          )
        )
      ];
    }

    breadcrumbs = [...breadcrumbs, this.getBreadDefault(template.title)];
    this.breadcrumbService.setBreadcrumb(breadcrumbs);
  }

  //Manage
  setBreadcrumbManage(categoryId: string, typologyId: string, template: any) {
    let breadcrumbs: any[] = [];
    const typologiesParam =
      this.activatedRoute.snapshot.queryParamMap.get('typologies');
    if (typologiesParam) {
      const q = {
        typologies: typologiesParam
      };
      breadcrumbs = this.getBreadManagePageEnumCategories(
        typologiesParam,
        categoryId,
        q
      );
    }
    const nameTypology =
      this.activatedRoute.snapshot.queryParamMap.get('nameTypology');
    const typologyRoot =
      this.activatedRoute.snapshot.queryParamMap.get('typologyRoot');
    const typologyParent =
      this.activatedRoute.snapshot.queryParamMap.get('typologyParent');
    if (nameTypology)
      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumTypology(
          nameTypology || 'Deployments',
          categoryId,
          typologyRoot
            ? typologyRoot
            : typologyParent
              ? typologyParent
              : typologyId,
          typologiesParam
            ? {
                typologies: typologiesParam
              }
            : {}
        )
      ];

    const nameProject =
      this.activatedRoute.snapshot.queryParamMap.get('nameProject');
    const projectId =
      this.activatedRoute.snapshot.queryParamMap.get('projectId');
    if (nameProject && projectId) {
      breadcrumbs = [
        this.getBreadProjectPageEnumProjectsList(
          'PROVISIONING_FILE.BREADCRUMB.PROJECT_TITLE'
        ),
        this.getBreadProjectPageEnumDetail(nameProject as string, projectId)
      ];
    }

    const deploymentName =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentName');
    const deploymentParentId =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentParentId');
    const deploymentRootName =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentRootName');
    const deploymentRootId =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentRootId');
    if (deploymentRootName && deploymentRootId) {
      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumDetail(
          deploymentRootName as string,
          categoryId,
          typologyRoot ? typologyRoot : typologyId,
          deploymentRootId,
          this.getQueryParams(
            typologiesParam,
            projectId,
            nameProject,
            nameTypology
          )
        )
      ];

      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumDetailChild(
          deploymentName as string,
          categoryId,
          typologyRoot
            ? typologyRoot
            : typologyParent
              ? typologyParent
              : typologyId,
          deploymentRootId
            ? deploymentRootId
            : deploymentParentId
              ? deploymentParentId
              : '',
          typologyParent ? typologyParent : typologyId,
          deploymentParentId ?? '',
          this.getQueryParams(
            typologiesParam,
            null,
            null,
            nameTypology,
            deploymentRootName,
            typologyRoot,
            deploymentRootId
          )
        )
      ];
    } else if (deploymentName && deploymentParentId) {
      breadcrumbs = [
        ...breadcrumbs,
        this.getBreadManagePageEnumDetail(
          deploymentName as string,
          categoryId,
          typologyParent ? typologyParent : typologyId,
          deploymentParentId,
          this.getQueryParams(
            typologiesParam,
            projectId,
            nameProject,
            nameTypology
          )
        )
      ];
    }

    breadcrumbs.push(this.getBreadDefault(template.title));
    this.breadcrumbService.setBreadcrumb(breadcrumbs);
  }

  //_______________________PROJECT_________________________________
  //Project Detail
  setBreadcrumbProjectDetail(projectDetail: any) {
    const breadcrumbs = [
      this.getBreadProjectPageEnumProjectsList(
        'PROVISIONING_FILE.BREADCRUMB.PROJECT_TITLE'
      ),
      this.getBreadDefault(projectDetail.name)
    ];
    this.breadcrumbService.setBreadcrumb(breadcrumbs);
  }

  //Project Create
  setBreadcrumbProjectCreate() {
    const breadcrumbs = [
      this.getBreadProjectPageEnumProjectsList(
        'PROVISIONING_FILE.BREADCRUMB.PROJECT_TITLE'
      ),
      this.getBreadDefault('PROVISIONING_FILE.BREADCRUMB.PROJECT_CREATE')
    ];
    this.breadcrumbService.setBreadcrumb(breadcrumbs);
  }

  //_______________________________________________________________

  //_______________________FOLDER_________________________________

  setBreadcrumbFolderDetail(folderTitle: string) {
    const breadcrumbs = [
      {
        label: 'PROVISIONING_FILE.BREADCRUMB.FOLDER_TITLE',
        url: 'provisioning/folder',
        active: false
      },
      {
        label: folderTitle,
        url: '',
        queryParams: {},
        active: true
      }
    ];
    this.breadcrumbService.setBreadcrumb(breadcrumbs);
  }

  //_______________________________________________________________

  getBreadManagePageEnumCategories(
    typologiesParam: string,
    categoryId: string,
    queryParams: any
  ) {
    return [
      {
        label: `PROVISIONING_FILE.PROVISIONING.LAYOUT.CATEGORIES.${typologiesParam.toUpperCase()}`,
        url: this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Categories,
          categoryId
        ),
        queryParams,
        active: false
      }
    ];
  }

  getBreadManagePageEnumTypology(
    title: string,
    categoryId: string,
    typologyId: string,
    queryParams: any
  ) {
    return {
      label: title,
      url: this.navigationService.getDeploymentPagePath(
        ManagePageEnum.Typology,
        categoryId,
        typologyId
      ),
      queryParams,
      active: false
    };
  }

  getBreadManagePageEnumDetail(
    title: string,
    categoryId: string,
    typologyId: string,
    deploymentId: string,
    queryParams: any
  ) {
    return {
      label: title,
      url: this.navigationService.getDeploymentPagePath(
        ManagePageEnum.Detail,
        categoryId,
        typologyId,
        deploymentId
      ),
      queryParams,
      active: false
    };
  }

  getBreadManagePageEnumDetailChild(
    title: string,
    categoryId: string,
    typologyId: string,
    deploymentId: string,
    typologyChildId: string,
    deploymentChildId: string,
    queryParams: any
  ) {
    return {
      label: title,
      url: this.navigationService.getDeploymentPagePath(
        ManagePageEnum.DetailChild,
        categoryId,
        typologyId,
        deploymentId,
        typologyChildId,
        deploymentChildId
      ),
      queryParams,
      active: false
    };
  }

  getBreadProjectPageEnumProjectsList(title: string) {
    return {
      label: title,
      url: this.navigationService.getProjectPagePath(
        ProjectPageEnum.ProjectsList
      ),
      active: false
    };
  }

  getBreadProjectPageEnumDetail(title: string, projectId: string) {
    return {
      label: title,
      url: this.navigationService.getProjectPagePath(
        ProjectPageEnum.Detail,
        projectId
      ),
      active: false
    };
  }

  getBreadDefault(title: string) {
    return {
      label: title,
      url: '',
      queryParams: {},
      active: true
    };
  }

  getQueryParams(
    typologies: any,
    projectId: any,
    nameProject: any,
    nameTypology?: any,
    deploymentName?: any,
    typologyParent?: any,
    deploymentParentId?: any
  ) {
    let params: any = {};
    typologies ? (params.typologies = typologies) : null;
    projectId ? (params.projectId = projectId) : null;
    nameProject ? (params.nameProject = nameProject) : null;
    nameTypology ? (params.nameTypology = nameTypology) : null;
    deploymentName ? (params.deploymentName = deploymentName) : null;
    typologyParent ? (params.typologyParent = typologyParent) : null;
    deploymentParentId
      ? (params.deploymentParentId = deploymentParentId)
      : null;
    return params;
  }

  getParamsUrl() {
    let urlParams = window.location.href.split('?')[1]?.split('&') || [];
    let params: any = {};
    urlParams?.forEach((obj: any) => {
      const string = obj.split('=');
      const key = string[0];
      const value = string[1];
      params[key] = value;
    });
    return params;
  }

  getParamsFromDeploymentData(deploymentData: any, typologyId: string) {
    let typology = this.catalogueService.typologies.find(
      (t: Typology) => t.id === typologyId
    );
    let params: any;
    const blockStorageChilds = this.catalogueService.getBlockStorageChildsId();
    if (blockStorageChilds.includes(typologyId)) {
      params = {
        deploymentName: `PROVISIONING_FILE.PROVISIONING.LAYOUT.CARD.TITLE.BLOCK_STORAGE`,
        deploymentParentId: deploymentData?.blockStorageId
          ? deploymentData?.blockStorageId
          : deploymentData?.parentId,
        typologies: deploymentData?.category?.name,
        typologyParent: typology?.availableParents[0]
      };
    } else {
      params = {
        deploymentName: deploymentData?.deploymentParentData?.name,
        deploymentParentId: deploymentData?.deploymentParentData?.deploymentId,
        typologies: deploymentData?.deployment?.category?.name,
        nameTypology: `'PROVISIONING_FILE.PROVISIONING.LAYOUT.CARD.TITLE.${deploymentData?.deploymentParentData?.typology?.id}'`,
        typologyParent: deploymentData?.deploymentParentData?.typology?.id
      };
    }
    return params;
  }

  resetBreadcrumb() {
    this.breadcrumbService.setBreadcrumb([]);
  }
}
