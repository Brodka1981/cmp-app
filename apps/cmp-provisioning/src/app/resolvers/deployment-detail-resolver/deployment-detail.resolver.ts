import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {Injectable, inject} from '@angular/core';
import {ActivatedRouteSnapshot, Resolve, Router} from '@angular/router';
import {EMPTY, Observable, catchError, forkJoin, map} from 'rxjs';
import {CatalogueService} from '../../core/services/catalogue-service/catalogue.service';

@Injectable({
  providedIn: 'root'
})
export class DeploymentDetailResolver implements Resolve<any> {
  private deploymentService = inject(DeploymentService);
  private catalogueService = inject(CatalogueService);
  private router = inject(Router);

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    const categoryId = route.paramMap.get('categoryId') ?? '';
    const deploymentId = route.paramMap.get('deploymentId') ?? '';
    const typologyId = route.paramMap.get('typologyId') ?? '';
    const controllerName = this.catalogueService.getTypologyControllerName(
      categoryId,
      typologyId
    );
    const typologyChildId = route.paramMap.get('typologyChildId') ?? '';

    let controllerChildName: any = false;
    if (typologyChildId) {
      Object.keys(this.catalogueService.categories).map((key) => {
        const tobj = this.catalogueService.categories[key].find(
          (t: any) => t.id === typologyChildId
        );
        if (tobj && (tobj.controllerNameBff || tobj.controllerName))
          controllerChildName = tobj.controllerNameBff || tobj.controllerName;
      });
    }

    const deploymentChildId = route.paramMap.get('deploymentChildId') ?? '';
    let sources: any = {
      deploymentData: this.deploymentService.getDetailById(
        deploymentId,
        typologyId,
        controllerName
      ),
      template: this.deploymentService.getTemplateDetail(typologyId)
    };
    if (typologyChildId && deploymentChildId) {
      sources.deploymentDataChild = this.deploymentService.getDetailById(
        deploymentChildId,
        typologyChildId,
        controllerChildName,
        deploymentId
      );
      sources.templateChild =
        this.deploymentService.getTemplateDetail(typologyChildId);
    }
    return forkJoin(sources).pipe(
      map((res: any) => {
        return {
          template: typologyChildId
            ? res.templateChild?.content
            : res.template?.content,
          controllerName: typologyChildId
            ? controllerChildName
            : controllerName,
          deploymentData:
            deploymentChildId && typologyChildId
              ? {
                  ...res.deploymentDataChild,
                  deploymentParentData: res.deploymentData?.deployment
                }
              : res.deploymentData
        };
      }),
      catchError(() => {
        this.router.navigate(['/not-available']);
        return EMPTY;
      })
    );
  }
}
