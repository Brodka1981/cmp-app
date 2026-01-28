import {Injectable, inject} from '@angular/core';
import {ActivatedRouteSnapshot, Resolve, Router} from '@angular/router';
import {
  EMPTY,
  Observable,
  catchError,
  forkJoin,
  map,
  switchMap,
  of
} from 'rxjs';
import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import * as YAML from 'yaml';
import * as _ from 'lodash';
import {TemplateController} from '@/apps/cmp-provisioning/src/app/controllers/template-controller/template.controller';
import {DynamicService} from '@/apps/cmp-provisioning/src/app/core/services/dynamic-service/dynamic.service';

@Injectable({
  providedIn: 'root'
})
export class ExternalDetailResolver implements Resolve<any> {
  private deploymentService = inject(DeploymentService);
  private templateController = inject(TemplateController);
  private dynamicService = inject(DynamicService);
  private router = inject(Router);

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    const deploymentId = route.paramMap.get('deploymentId') ?? '';
    const typologyId = route.paramMap.get('typologyId') ?? '';
    const detailTemplateId = route.paramMap.get('detailTemplateId') ?? '';
    const detailId = route.paramMap.get('detailId') ?? '';

    return this.deploymentService.getTemplateDetail(detailTemplateId).pipe(
      switchMap((template: any) => {
        const templateParsed = YAML.parse(template.content);
        const check = templateParsed?.externaDetailParent.find(
          (obj: string) => obj === typologyId
        );
        if (check) {
          const templateUpdated = this.templateController.interpolateOnTemplate(
            templateParsed,
            {
              typologyId: typologyId,
              detailId: detailId,
              deploymentId: deploymentId
            }
          );

          return forkJoin({
            deploymentData: _.isEmpty(
              templateUpdated?.spec?.services?.deploymentData
            )
              ? of({})
              : this.getDynamicAction(
                  templateUpdated.spec.services.deploymentData
                )
          }).pipe(
            map((res) => {
              return {
                detailId,
                template: template?.content,
                deploymentData: res.deploymentData,
                controllerName: ''
              };
            }),
            catchError(() => {
              this.router.navigate(['/not-available']);
              return EMPTY;
            })
          );
        } else {
          this.router.navigate(['/not-available']);
          return EMPTY;
        }
      }),
      catchError((err: any) => {
        this.router.navigate(['/not-available']);
        return EMPTY;
      })
    );
  }

  private getDynamicAction(data: any) {
    return this.dynamicService.dynamicAction(data.service, data.verb, data.url);
  }
}
