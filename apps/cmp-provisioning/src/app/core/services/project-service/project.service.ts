import {HttpResponse} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import {BehaviorSubject, Subject} from 'rxjs';
import {Observable} from 'rxjs/internal/Observable';
import {Configuration, HttpBaseService} from 'shared-lib';
import {Urls} from '../urls';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private http = inject(HttpBaseService);

  private deploymentLength!: BehaviorSubject<any>;
  private updateDetail!: BehaviorSubject<any>;
  public updateResourceList!: Subject<any>;

  get DeploymentLength() {
    return this.deploymentLength;
  }
  get UpdateDetail() {
    return this.updateDetail;
  }

  constructor() {
    this.deploymentLength = new BehaviorSubject('');
    this.updateDetail = new BehaviorSubject(false);
    this.updateResourceList = new Subject();
  }

  getAllProjects(loader?: boolean): Observable<any> {
    return this.http.get(Urls().PROJECT_SERVICE.base, null, loader);
  }

  getProjects(endpoint: string, filters: any): Observable<HttpResponse<any>> {
    const url = `${Urls().PROJECT_SERVICE.base}/${endpoint}?${filters}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  /*getDynamicProjects(endpoint: string): Observable<HttpResponse<any>> {
    const url = `${Urls().PROJECT_SERVICE.base}/${endpoint}`;
    return this.http.getObserve(url, {observe: 'response'});
  }*/

  getDynamic(endpoint: string): Observable<HttpResponse<any>> {
    const url = `${Urls().PROJECT_SERVICE.base}/${endpoint}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  // getFilterTags(): Observable<HttpResponse<any>> {
  //   const url = `${Urls().PROJECT_SERVICE.getFilterTags}`;
  //   return this.http.getObserve(url, {observe: 'response'});
  // }

  // getResourceFilterTags(projectId: string): Observable<HttpResponse<any>> {
  //   const url = `${Urls().PROJECT_SERVICE.getResourceFilterTags(projectId)}`;
  //   return this.http.getObserve(url, {observe: 'response'});
  // }

  getAllDeploymentsByProjectId(
    projectId: string,
    filters: string
  ): Observable<HttpResponse<any>> {
    const url = Urls().PROJECT_SERVICE.getAllResourcesByProjectId(
      projectId,
      filters
    );
    return this.http.getObserve(url, {observe: 'response'});
  }

  getDynamicAllDeploymentsByProjectId(
    endpoint: string,
    filters: any
  ): Observable<HttpResponse<any>> {
    const url = `${Urls().PROJECT_SERVICE.base}/${endpoint}?${filters}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  saveDeploymentLength(deploymentLength: number) {
    this.deploymentLength.next(deploymentLength);
  }

  setUpdateDetail(updateDetail: any) {
    this.updateDetail.next(updateDetail);
  }

  // getDetailById(projectId: string): Observable<any> {
  //   return this.http.get(
  //     Urls().PROJECT_SERVICE.getDetailById(projectId),
  //     {},
  //     true,
  //     true
  //   );
  // }

  getConsumptions(projectId: string): Observable<any> {
    return this.http.get(
      Urls().PROJECT_SERVICE.getConsumptions(projectId),
      {},
      false,
      false
    );
  }

  getDynamicDetail(endpoint: string): Observable<HttpResponse<any>> {
    const url = `${Urls().PROJECT_SERVICE.base}/${endpoint}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  insertProject(data: any): Observable<any> {
    return this.http.post(Urls().PROJECT_SERVICE.base, data);
  }

  editInfoProject(projectId: string, data: any): Observable<any> {
    return this.http.put(
      Urls().PROJECT_SERVICE.editInfoProject(projectId),
      data
    );
  }

  // editPaymentMethodProject(projectId: string, data: any): Observable<any> {
  //   return this.http.patch(
  //     Urls().PROJECT_SERVICE.editPaymentMethodProject(projectId),
  //     data
  //   );
  // }

  deleteProject(projectId: string): Observable<any> {
    return this.http.delete(Urls().PROJECT_SERVICE.deleteProject(projectId));
  }

  deleteDynamicProjects(endpoint: string): Observable<any> {
    const url = `${Urls().PROJECT_SERVICE.base}/${endpoint}`;
    return this.http.delete(url);
  }

  // deleteMultipleProject(data: any): Observable<any> {
  //   return this.http.delete(
  //     `${
  //       Urls().PROJECT_SERVICE.deleteMultipleProject
  //     }?projectIds=${encodeURIComponent(data)}`
  //   );
  // }

  deleteDynamicMultipleProject(endpoint: string, data: any): Observable<any> {
    const url = `${
      Urls().PROJECT_SERVICE.base
    }/${endpoint}?projectIds=${encodeURIComponent(data)}`;
    return this.http.delete(url);
  }

  moveProjectResource(moveData: any): Observable<any> {
    return this.http.put(Urls().PROJECT_SERVICE.moveProjectResource, moveData);
  }

  moveDynamicProjectResource(endpoint: string, moveData: any): Observable<any> {
    const url = `${Urls().PROJECT_SERVICE.base}/${endpoint}`;
    return this.http.put(url, moveData);
  }
  getProjectDetailById(projectId: string): Observable<any> {
    return this.http.get(
      Urls().PROJECT_SERVICE.getProjectDetailById(projectId)
    );
  }

  // getProjectActions(): Observable<any> {
  //   return this.http.get(Urls().PROJECT_SERVICE.getOpaById());
  // }

  // downloadExcelProjects(data: any, timeZone: any) {
  //   let u = `${Configuration.host}${
  //     Urls().PROJECT_SERVICE.downloadExcelProjects
  //   }?exportRequest=${encodeURIComponent(data)}&timeZone=${timeZone}`;
  //   try {
  //     window.open(u);
  //   } catch (e) {
  //     console.log('Error download Excel:', e);
  //   }
  // }

  downloadDynamicExcelProjects(endpoint: string, data: any, timeZone: any) {
    const u = `${Configuration.host}${
      Urls().PROJECT_SERVICE.base
    }/${endpoint}?exportRequest=${encodeURIComponent(
      data
    )}&timeZone=${timeZone}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }

  // downloadExcelProjectsResources(data: any, projectId: string, timeZone: any) {
  //   const u = `${Configuration.host}${
  //     Urls().PROJECT_SERVICE.downloadExcelProjectsResources
  //   }?exportRequest=${encodeURIComponent(
  //     data
  //   )}&idProject=${projectId}&timeZone=${timeZone}`;
  //   try {
  //     window.open(u);
  //   } catch (e) {
  //     console.log('Error download Excel:', e);
  //   }
  // }

  downloaDynamicdExcelProjectsResources(
    endpoint: string,
    data: any,
    projectId: string,
    timeZone: any
  ) {
    const u = `${Configuration.host}${
      Urls().PROJECT_SERVICE.base
    }/${endpoint}?exportRequest=${encodeURIComponent(
      data
    )}&idProject=${projectId}&timeZone=${timeZone}`;
    try {
      window.open(u);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }
}
