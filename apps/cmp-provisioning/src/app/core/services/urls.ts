import { Configuration } from "shared-lib";


export const Urls = ()=>{
  const Catalogue = Configuration.CatalogueService;
  const Deployment = Configuration.DeploymentService;
  const Project = Configuration.ProjectService;
  const Translate = Configuration.DeploymentTranslate;

  const TRANSLATION_BASE = `${Translate}/api/v1/translate`;
  const CATALOGUE_BASE = `${Catalogue}/api/v1/user`;
  const DEPLOYMENT_BASE = `${Deployment}/api/v1/user`;
  const DEPLOYMENT_WEB_BFF_BASE = `${Deployment}/web`;
  const PROJECT_BASE = `${DEPLOYMENT_WEB_BFF_BASE}/projects`;
  const FOLDER_BASE = `${DEPLOYMENT_WEB_BFF_BASE}/folders`;
  // const PROJECT_BASE_CLEAN = `${Project}/api/v1/user`;
  const TABLE_CONFIGURATION_BASE = `${Deployment}/api/v1/user/TableConfiguration`;
  const FUNCTION_TEMPLATE_BASE = `${Deployment}/api/v1/user/TemplateController`;

  return {
    TRANSLATION_SERVICE : {
      base: TRANSLATION_BASE
    },
    CATALOGUE_SERVICE : {
      getAllTemplates           :  `${CATALOGUE_BASE}/categories/templates`,
      getTemplateByCategoryId   :  (categoryId: string) => `${CATALOGUE_BASE}/${categoryId}/categories/templates`,
      getTypologyDetail         :  (typologyId: string) => `${CATALOGUE_BASE}/typologies/${typologyId}`,
    },

    DEPLOYMENT_SERVICE : {
      host                        :  Deployment,
      baseV1                      :  `${DEPLOYMENT_BASE}`,
      base                        :  `${DEPLOYMENT_BASE}/deployments`,
      existResource               :  `${DEPLOYMENT_BASE}/deployments/exist-resources`,
      getAllTypologies            :  `${DEPLOYMENT_BASE}/typology/card`,
      getTemplateProvisioning     :  (typologyId: string) => `${DEPLOYMENT_WEB_BFF_BASE}/templates/provisioning?id=${typologyId}`,
      getTemplateDetail           :  (typologyId: string) => `${DEPLOYMENT_WEB_BFF_BASE}/templates/detail?id=${typologyId}`,
      deleteDeployment            :  (deployment: any) => `${DEPLOYMENT_BASE}/deployments/${deployment.category}/${deployment.typology}/${deployment.location}/${deployment.tenantId}/${deployment.id}`,
      getOrder                    :  (controllerName:string )=> `${DEPLOYMENT_WEB_BFF_BASE}/${controllerName}/ecommerce/orders`,
      getFilterTags               :  (categoryId: string) => `${DEPLOYMENT_BASE}/deployments/categories/${categoryId}/tags`,
      downloadExcelDeployments    :  (categoryId: string) => `${DEPLOYMENT_BASE}/deployments/categories/${categoryId}/export-deployments`,
      getDetailById               :  (deploymentId: string, typologyId:string, controllerName:string, parentId:string) => `${DEPLOYMENT_WEB_BFF_BASE}/${controllerName}/${deploymentId}?parentId=${parentId}`,
      updateState                 :  (deploymentId: string) => `${DEPLOYMENT_BASE}/deployments/${deploymentId}`,
      getPlaceholders             :  (typologyId: string, controllerName:string,deploymentId: string) => `${DEPLOYMENT_WEB_BFF_BASE}/${controllerName}/provisioning/${deploymentId}`,
      deleteMultipleDeployments   :  (deploymentId: string) => `${DEPLOYMENT_BASE}/deployments/delete-multiple?deploymentIds=${deploymentId}`,
      getConfigFile               :  (deploymentId: string, fileType: string) => `${DEPLOYMENT_BASE}/deployments/${deploymentId}/download/${fileType}`,
      getAllDeploymentsByCategory :  (categoryId: string, filters:any) => `${DEPLOYMENT_BASE}/deployments/categories/${categoryId}/request?${filters}`,
      downloadMultipleFileConfig  :  (fileType: string, deploymentId: string, timeZone: number) => `${DEPLOYMENT_BASE}/deployments/massive-download/${fileType}?deploymentIds=${deploymentId}&timeZone=${timeZone}`,
      getDataSource               :  (typologyId: string, controllerName:string, deploymentId:string, deploymentParentId:string, snapshotId?:string) => `${DEPLOYMENT_WEB_BFF_BASE}/${controllerName}/datasource?id=${deploymentId}&parentId=${deploymentParentId}&snapshotId=${snapshotId}`,
      create                      :  (controllerName:string, deploymentParentId:string) => `${DEPLOYMENT_WEB_BFF_BASE}/${controllerName}?parentId=${deploymentParentId}`,
      edit                        :  (controllerName:string, deploymentId:string, deploymentParentId:string) => `${DEPLOYMENT_WEB_BFF_BASE}/${controllerName}/${deploymentId}?parentId=${deploymentParentId}`,
      getTemplateViewDeployments  :  (typologyId: string) => `${DEPLOYMENT_WEB_BFF_BASE}/templates/searchPage?id=${typologyId}`,
      getTypologiesByCategoryId   :  (categoryId: string) => `${DEPLOYMENT_BASE}/typology/category/${categoryId}`,
      getOpaById                  :  (controllerName: string) => `${DEPLOYMENT_WEB_BFF_BASE}/${controllerName}/actions`,
      getOpaByParentId            :  (controllerName: string, parentId?:string) => `${DEPLOYMENT_WEB_BFF_BASE}/${controllerName}/actions?parentId=${parentId}`,
      getOpaByResourceId          :  (controllerName: string, resourceId: string, parentId:string) => `${DEPLOYMENT_WEB_BFF_BASE}/${controllerName}/actions?id=${resourceId}&parentId=${parentId}`,
      getStorages                 : () => `${DEPLOYMENT_WEB_BFF_BASE}/blockStorages/storages`,
      postAction                  :  (controllerName:string, projectId: string, deploymentId: string, action: string) => `${DEPLOYMENT_WEB_BFF_BASE}/projects/${projectId}/${controllerName}/${deploymentId}/${action}`                                      
    },


    PROJECT_SERVICE : {
      base                           :  PROJECT_BASE,
      host                           :  Project,
      // downloadExcelProjects          :  `${PROJECT_BASE}/export-projects-to-excel`,
      // downloadExcelProjectsResources :  `${PROJECT_BASE}/export-resources-to-excel`,
      // deleteMultipleProject          :  `${PROJECT_BASE}/delete-multiple`,
      /// getFilterTags                  :  `${PROJECT_BASE}/tags`,
      // getDetailById                  :  (projectId: string) => `${PROJECT_BASE}/${projectId}`,
      deleteProject                  :  (projectId: string) => `${PROJECT_BASE}/${projectId}`,
      editInfoProject                :  (projectId: string) => `${PROJECT_BASE}/${projectId}`,
      // editPaymentMethodProject       :  (projectId: string) => `${PROJECT_BASE}/${projectId}/update-debit-mode`,
      // getResourceFilterTags          :  (projectId: string) => `${PROJECT_BASE}/${projectId}/deployments/tags`,
      getConsumptions                :  (projectId: string) => `${PROJECT_BASE}/${projectId}/consumptions`,
      // getOpaById                     :  () => `${PROJECT_BASE_CLEAN}/action/project`,
      // getTableConfigurationProjectById       : (id: string) => `${PROJECT_BASE}/tableconfiguration/template/filters`,
      getProjectDetailById        :  (projectId: string) => `${DEPLOYMENT_WEB_BFF_BASE}/projects/${projectId}`,
      getAllResourcesByProjectId  :  (projectId: string, filters: string) => `${DEPLOYMENT_BASE}/projects/${projectId}/deployments/request?${filters}`,
      moveProjectResource         :  `${DEPLOYMENT_BASE}/projects/move-resources`,
    },

    FOLDER_CONFIGURATION_SERVICE : {
      base: FOLDER_BASE,
      getFolderDetailById        :  (folderId: string) => `${DEPLOYMENT_WEB_BFF_BASE}/folders/${folderId}`,
    },


    TABLE_CONFIGURATION_SERVICE : {
      base: TABLE_CONFIGURATION_BASE,
      getTableConfigurationById: (id: string) => `${TABLE_CONFIGURATION_BASE}/${id}/template/filters`,
      getTableConfigurationByTypologyId: (id: string) => `${TABLE_CONFIGURATION_BASE}/typology/${id}/template/filters`,
    },

    FUNCTION_TEMPLATE__SERVICE : {
      base: FUNCTION_TEMPLATE_BASE,
      getFunctionTemplate: (id: string) => `${FUNCTION_TEMPLATE_BASE}/${id}`,
    }


  }

};
