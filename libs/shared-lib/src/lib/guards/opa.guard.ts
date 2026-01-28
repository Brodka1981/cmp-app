import {Injectable, inject} from '@angular/core';
import {ActivatedRouteSnapshot, CanActivate, Router} from '@angular/router';
import {OpaTypeEnum} from '../core/enums/opa.enum';
import {HttpBaseService} from '../services/http-base.service';
import {OpaPolicyService} from '../services/opa-policy/opa-policy.service';

const PROJECT_CONTROLLER_NAME = 'projects';

const NOT_AVAILABLE_ROUTE = '/not-available';

@Injectable()
export class OpaGuard implements CanActivate {
  private opaPolicyService = inject(OpaPolicyService);
  private router = inject(Router);
  private _http = inject(HttpBaseService);

  opaData: any[] = [];
  opa: any;
  typologyId: string = '';
  categoryId: string = '';
  deploymentId: string = '';
  deploymentParentId: string = '';
  controllerName: string = '';

  async canActivate(route: ActivatedRouteSnapshot): Promise<boolean> {
    this.opa = route.data['opa'];
    this.typologyId = route.paramMap.get('typologyId') ?? '';
    this.categoryId = route.paramMap.get('categoryId') ?? '';
    this.deploymentId = route.paramMap.get('deploymentId') ?? '';
    this.deploymentParentId =
      route.queryParamMap.get('deploymentParentId') ?? '';
    return this.init();
  }

  async init() {
    let urlOpa = '';
    switch (this.opa.type) {
      case OpaTypeEnum.Deployments:
        await this.getControllerName();
        urlOpa = this.deploymentId
          ? this.opa.uri.getOpaByResourceId(
              this.controllerName,
              this.deploymentId,
              this.deploymentParentId
            )
          : this.deploymentParentId
            ? this.opa.uri.getOpaByParentId(
                this.controllerName,
                this.deploymentParentId
              )
            : this.opa.uri.getOpaById(this.controllerName);
        break;
      case OpaTypeEnum.Project:
        urlOpa = this.opa.uri.getOpaById(PROJECT_CONTROLLER_NAME);
        break;
    }
    return await this.getPolicy(urlOpa);
  }

  async getControllerName() {
    const url = this.opa.uriCatalogue.getTypologyDetail(this.typologyId);
    const typology: any = await this._http
      .get(url, {}, true, false)
      .toPromise();
    if (typology && (typology.controllerName || typology.controllerNameBff)) {
      this.controllerName =
        typology.controllerNameBff || typology.controllerName;
      return true;
    }
    await this.router.navigate([NOT_AVAILABLE_ROUTE]);
    return false;
  }

  async getPolicy(url: string) {
    const opaData: any = await this._http.get(url, {}, true, false).toPromise();
    if (opaData && opaData.actions) return this.findOpa(opaData.actions);
    this.router.navigate([NOT_AVAILABLE_ROUTE]);
    return false;
  }

  findOpa(opaData: any): boolean {
    const opaFind = opaData.find(
      (obj: any) => obj.key?.toLowerCase() === this.opa.key?.toLowerCase()
    );
    if (opaFind && !opaFind.disabled) {
      if (opaFind.executable === false) {
        if (this.router.getCurrentNavigation()?.previousNavigation) {
          this.opaPolicyService.showNotExecutableReason(opaFind);
          return false;
        } else {
          this.router.navigate([NOT_AVAILABLE_ROUTE]);
          return false;
        }
      }
      return true;
    } else {
      this.router.navigate([NOT_AVAILABLE_ROUTE]);
      return false;
    }
  }
}
