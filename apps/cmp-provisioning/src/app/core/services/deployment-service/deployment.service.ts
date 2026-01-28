import {DeploymentRequestData} from '@/apps/cmp-provisioning/src/app/core/models/DeploymentRequestData.model';
import {HttpResponse} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {Observable} from 'rxjs/internal/Observable';
import {Configuration, HttpBaseService} from 'shared-lib';
import {Urls} from '../urls';

@Injectable({
  providedIn: 'root'
})
export class DeploymentService {
  private http = inject(HttpBaseService);

  /* Update status deployment - By SignalR */
  private statusDeploymentSubject!: BehaviorSubject<object>;
  get StatusDeploymentSubject() {
    return this.statusDeploymentSubject;
  }

  constructor() {
    this.statusDeploymentSubject = new BehaviorSubject({});
  }

  getDeloymentDataRequest(deployment: any) {
    const deploymentRequestData: DeploymentRequestData = {
      category: deployment?.typology?.category,
      typology: deployment?.typology?.id,
      location: deployment?.location,
      tenantId: deployment?.tenantId,
      id: deployment?.id
    };

    return deploymentRequestData;
  }

  getAllDeploymentsByCategory(
    filters: any,
    categoryId: string
  ): Observable<any> {
    const url = Urls().DEPLOYMENT_SERVICE.getAllDeploymentsByCategory(
      categoryId,
      filters
    );
    return this.http.getObserve(url, {observe: 'response'});
  }

  getTemplateProvisioning(typologyId: string): Observable<any> {
    return this.http.get(
      Urls().DEPLOYMENT_SERVICE.getTemplateProvisioning(typologyId),
      {},
      true,
      true
    );
  }

  getDynamicDeployments(
    endpoint: string,
    filters: any
  ): Observable<HttpResponse<any>> {
    const url = `${Urls().DEPLOYMENT_SERVICE.base}/${endpoint}?${filters}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getDynamicFilter(
    endpoint: string,
    filters: any
  ): Observable<HttpResponse<any>> {
    const url = `${Urls().DEPLOYMENT_SERVICE.baseV1}/${endpoint}?${filters}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getDynamic(endpoint: string): Observable<HttpResponse<any>> {
    const url = `${Urls().DEPLOYMENT_SERVICE.base}/${endpoint}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  deleteDynamicMultipleDeployments(
    endpoint: string,
    data: any,
    nested?: boolean
  ): Observable<any> {
    const url = `${
      Urls().DEPLOYMENT_SERVICE.base
    }/${endpoint}?deploymentIds=${encodeURIComponent(data)}&nested=${nested}`;
    return this.http.delete(url);
  }

  deleteDynamicDeployments(
    endpoint: string,
    nested?: boolean
  ): Observable<any> {
    const url = `${
      Urls().DEPLOYMENT_SERVICE.base
    }/${endpoint}?nested=${nested}`;
    return this.http.delete(url);
  }

  removeDynamicDeployments(endpoint: string): Observable<any> {
    const url = `${Urls().DEPLOYMENT_SERVICE.base}/${endpoint}`;
    return this.http.delete(url);
  }

  getDynamicConfigFile(endpoint: string): Observable<any> {
    const url = `${Urls().DEPLOYMENT_SERVICE.base}/${endpoint}`;
    return this.http.get(url);
  }

  getDetailById(
    deploymentId: string,
    typologyId: string,
    controllerName: string,
    parentId?: string
  ): Observable<any> {
    return this.http.get(
      Urls().DEPLOYMENT_SERVICE.getDetailById(
        deploymentId,
        typologyId,
        controllerName,
        parentId || ''
      ),
      {},
      true,
      true
    );
  }

  getDataSource(
    typologyId: string,
    controllerName: string,
    deploymentId: string,
    deploymentParentId: string,
    snapshotId?: string
  ): Observable<any> {
    return this.http.get(
      Urls().DEPLOYMENT_SERVICE.getDataSource(
        typologyId,
        controllerName,
        deploymentId,
        deploymentParentId,
        snapshotId
      ),
      {},
      true,
      true
    );
  }

  deleteDeployment(deployment: any): Observable<any> {
    return this.http.delete(
      Urls().DEPLOYMENT_SERVICE.deleteDeployment(deployment)
    );
  }

  deleteMultipleDeployments(deploymentId: any): Observable<any> {
    return this.http.delete(
      Urls().DEPLOYMENT_SERVICE.deleteMultipleDeployments(deploymentId)
    );
  }

  getConfigFile(deploymentId: string, fileType: string): Observable<any> {
    return this.http.get(
      Urls().DEPLOYMENT_SERVICE.getConfigFile(deploymentId, fileType)
    );
  }

  getTypologiesByCategoryId(categoryId: string): Observable<any> {
    return this.http.get(
      Urls().DEPLOYMENT_SERVICE.getTypologiesByCategoryId(categoryId),
      {},
      true,
      true
    );
  }

  getAllTypologies(): Observable<any> {
    return this.http.get(Urls().DEPLOYMENT_SERVICE.getAllTypologies);
  }

  downloadMultipleFileConfig(
    fileType: string,
    deploymentId: string,
    timeZone: number
  ) {
    try {
      window.open(
        Urls().DEPLOYMENT_SERVICE.downloadMultipleFileConfig(
          fileType,
          encodeURIComponent(deploymentId),
          timeZone
        )
      );
    } catch (e) {
      console.log('Error download File Zip:', e);
    }
  }

  downloadDynamicMultipleFileConfig(
    endpoint: string,
    deploymentId: string,
    timeZone: number
  ) {
    try {
      const u = `${Configuration.host}${
        Urls().DEPLOYMENT_SERVICE.base
      }/${endpoint}?deploymentIds=${encodeURIComponent(
        deploymentId
      )}&timeZone=${timeZone}`;
      window.open(u);
    } catch (e) {
      console.log('Error download File Zip:', e);
    }
  }

  getFilterTags(categoryId: string): Observable<any> {
    return this.http.get(Urls().DEPLOYMENT_SERVICE.getFilterTags(categoryId));
  }

  getExistResources(): Observable<any> {
    return this.http.get(Urls().DEPLOYMENT_SERVICE.existResource);
  }

  getTemplateDetail(typologyId: string): Observable<any> {
    return this.http.get(
      Urls().DEPLOYMENT_SERVICE.getTemplateDetail(typologyId),
      {},
      true,
      true
    );
  }
  getFolderDetailById(typologyId: string): Observable<any> {
    return this.http.get(
      Urls().FOLDER_CONFIGURATION_SERVICE.getFolderDetailById(typologyId),
      {},
      true,
      true
    );
  }

  getPlaceholders(
    typologyId: string,
    controllerName: string,
    deploymentId: string
  ): Observable<any> {
    return this.http.get(
      Urls().DEPLOYMENT_SERVICE.getPlaceholders(
        typologyId,
        controllerName,
        deploymentId
      )
    );
  }

  updateState(deploymentId: string, data: any): Observable<any> {
    return this.http.patch(
      Urls().DEPLOYMENT_SERVICE.updateState(deploymentId),
      data
    );
  }

  createResource(
    controllerName: string,
    deploymentParentId: string,
    data: any
  ): Observable<any> {
    return this.http.post(
      Urls().DEPLOYMENT_SERVICE.create(controllerName, deploymentParentId),
      data
    );
  }

  editResource(
    controllerName: string,
    deploymentId: string,
    deploymentParentId: string,
    data: any
  ): Observable<any> {
    return this.http.put(
      Urls().DEPLOYMENT_SERVICE.edit(
        controllerName,
        deploymentId,
        deploymentParentId
      ),
      data
    );
  }

  getDeploymentActions(controllerName: string): Observable<any> {
    return this.http.get(Urls().DEPLOYMENT_SERVICE.getOpaById(controllerName));
  }

  getTemplateViewDeployments(typologyId: string): Observable<any> {
    return this.http.get(
      Urls().DEPLOYMENT_SERVICE.getTemplateViewDeployments(typologyId)
    );
  }

  downloadExcelDeployments(categoryId: string, data: any, timeZone: any) {
    const u = `${
      Configuration.host
    }${Urls().DEPLOYMENT_SERVICE.downloadExcelDeployments(
      categoryId
    )}?exportRequest=${encodeURIComponent(data)}&timeZone=${timeZone}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  downloadDynamicExcelDeployments(endpoint: string, data: any, timeZone: any) {
    const u = `${Configuration.host}${
      Urls().DEPLOYMENT_SERVICE.base
    }/${endpoint}?exportRequest=${encodeURIComponent(
      data
    )}&timeZone=${timeZone}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  setStatusDeploymentSubject(obj: any) {
    this.statusDeploymentSubject.next(obj);
  }

  getStorages() {
    return this.http.get(Urls().DEPLOYMENT_SERVICE.getStorages());
  }

  postAction(
    controllerName: string,
    projectId: string,
    deploymentId: string,
    action: string,
    body: any
  ) {
    return this.http.post(
      Urls().DEPLOYMENT_SERVICE.postAction(
        controllerName,
        projectId,
        deploymentId,
        action
      ),
      body
    );
  }
}
