import {TemplateController} from '@/apps/cmp-provisioning/src/app/controllers/template-controller/template.controller';
import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {Injectable, inject} from '@angular/core';
import {ActivatedRouteSnapshot, Resolve, Router} from '@angular/router';
import * as _ from 'lodash';
import {
  EMPTY,
  Observable,
  catchError,
  forkJoin,
  map,
  of,
  switchMap,
  tap,
  throwError
} from 'rxjs';
import * as YAML from 'yaml';
import {ManageController} from '../../controllers/manage-controller/manage.controller';
import {ManageModeEnum} from '../../core/enums/mange-mode-enum';
import {Typology} from '../../core/models/Typology.model';
import {CatalogueService} from '../../core/services/catalogue-service/catalogue.service';
import {DynamicService} from '../../core/services/dynamic-service/dynamic.service';

@Injectable({
  providedIn: 'root'
})
export class ManageResolver implements Resolve<boolean> {
  private deploymentService = inject(DeploymentService);
  private catalogueService = inject(CatalogueService);
  private manageController = inject(ManageController);
  private templateController = inject(TemplateController);
  private dynamicService = inject(DynamicService);
  private router = inject(Router);

  snapshotId?: string;
  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    const mode = route.data['resolverMode'] as ManageModeEnum;
    const categoryId = route.paramMap.get('categoryId') ?? '';
    const typologyId = route.paramMap.get('typologyId') ?? '';
    const deploymentId = route.paramMap.get('deploymentId') ?? '';
    const deploymentParentId =
      route.queryParamMap.get('deploymentParentId') ?? '';
    this.snapshotId = route.queryParamMap.get('snapshotId') ?? '';
    const controllerName = this.catalogueService.getTypologyControllerName(
      categoryId,
      typologyId
    );
    if (controllerName) {
      return this.getManageInitData(
        typologyId,
        controllerName,
        mode,
        deploymentId,
        deploymentParentId
      );
    } else {
      //N.B: Evolvere il check nel caso di "risorse" NON ecommerce
      return this.catalogueService.getTypologyDetail(typologyId).pipe(
        tap((t: Typology) => {
          if (t.categoryId !== categoryId) {
            throw new Error('Typology not match category');
          }
        }),
        switchMap((t) => {
          return this.getManageInitData(
            typologyId,
            t.controllerNameBff || t.controllerName,
            mode,
            deploymentId,
            deploymentParentId
          );
        }),
        catchError((err: any) => {
          this.router.navigate(['/not-available']);
          return throwError(() => err);
        })
      );
    }
  }

  private getManageInitData(
    typologyId: string,
    controllerName: string,
    mode: ManageModeEnum,
    deploymentId: string,
    deploymentParentId: string
  ): Observable<any> {
    return this.deploymentService.getTemplateProvisioning(typologyId).pipe(
      switchMap((template) => {
        const content = YAML.parse(template.content);
        const templateUpdated = this.templateController.interpolateOnTemplate(
          content,
          {
            typologyId: typologyId,
            controllerName: controllerName,
            deploymentId: deploymentId,
            deploymentParentId: deploymentParentId
          }
        );

        return forkJoin({
          datasource: _.isEmpty(templateUpdated?.spec?.services?.datasource)
            ? this.deploymentService.getDataSource(
                typologyId,
                controllerName,
                mode === ManageModeEnum.Edit ? deploymentId : '',
                deploymentParentId,
                this.snapshotId
              )
            : this.getDynamicAction(templateUpdated.spec.services.datasource),

          placeholders: _.isEmpty(templateUpdated?.spec?.services?.placeholders)
            ? this.getPlaceholders(
                mode,
                typologyId,
                controllerName,
                deploymentId
              )
            : mode !== ManageModeEnum.Create
              ? this.getDynamicAction(
                  templateUpdated.spec.services.placeholders
                )
              : of(null)
        }).pipe(
          map((res) => {
            this.manageController.datasource = res.datasource;
            this.manageController.setDeploymentId(deploymentId);
            this.manageController.setDeploymentParentId(deploymentParentId);
            this.manageController.saveTypologyId(typologyId, controllerName);
            this.manageController.setsnapshotId(this.snapshotId);
            return {
              template: template,
              datasource: res.datasource,
              placeholders: res.placeholders
            };
          }),
          catchError(() => {
            this.router.navigate(['/not-available']);
            return EMPTY;
          })
        );
      }),
      catchError((err: any) => {
        this.router.navigate(['/not-available']);
        return EMPTY;
      })
    );
  }

  private getPlaceholders(
    mode: ManageModeEnum,
    typologyId: string,
    controllerName: string,
    deploymentId: string
  ): Observable<any> {
    return mode !== ManageModeEnum.Create
      ? this.deploymentService.getPlaceholders(
          typologyId,
          controllerName,
          deploymentId
        )
      : of(null);
  }

  private getDynamicAction(data: any) {
    return this.dynamicService.dynamicAction(data.service, data.verb, data.url);
  }
}
