import {Injectable, inject} from '@angular/core';
import {ActivatedRouteSnapshot, Resolve, Router} from '@angular/router';
import {
  EMPTY,
  Observable,
  catchError,
  switchMap,
  of
} from 'rxjs';
import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';

@Injectable({
  providedIn: 'root'
})
export class FolderResolver implements Resolve<any> {
  private deploymentService = inject(DeploymentService);
  private router = inject(Router);

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    return this.deploymentService.getTemplateViewDeployments('folder').pipe(
      switchMap((template: any) => {
        return of(template);
      }),
      catchError((err: any) => {
        this.router.navigate(['/not-available']);
        return EMPTY;
      })
    );
  }
}
