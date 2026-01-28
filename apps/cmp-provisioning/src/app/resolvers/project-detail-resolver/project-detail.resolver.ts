import {Injectable, inject} from '@angular/core';
import {ActivatedRouteSnapshot, Resolve, Router} from '@angular/router';
import {EMPTY, Observable, catchError, forkJoin, map, of} from 'rxjs';
import {ProjectDetail} from '../../core/models/ProjectDetail.model.';
import {ProjectService} from '../../core/services/project-service/project.service';
import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';

@Injectable({
  providedIn: 'root'
})
export class ProjectDetailResolver implements Resolve<any> {
  private projectService = inject(ProjectService);
  private deploymentService = inject(DeploymentService);
  private router = inject(Router);

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    const projectId = route.paramMap.get('id') ?? '';

    return forkJoin({
      detail: this.projectService.getProjectDetailById(projectId)
    }).pipe(
      map((res: any) => {
        let projectDetail: ProjectDetail = {
          ...res.detail
        };
        return projectDetail;
      }),
      catchError(() => {
        this.router.navigate(['/not-available']);
        return EMPTY;
      })
    );
  }
}
