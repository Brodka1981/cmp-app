import {Injectable, inject} from '@angular/core';
import {ActivatedRouteSnapshot, Resolve, Router} from '@angular/router';
import {EMPTY, Observable, catchError, forkJoin, map} from 'rxjs';
import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';

@Injectable({
  providedIn: 'root'
})
export class FolderDetailResolver implements Resolve<any> {
  private deploymentService = inject(DeploymentService);
  private router = inject(Router);

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    const folderId = route.paramMap.get('id') ?? '';
    let sources: any = {
      template: this.deploymentService.getTemplateDetail('folder'),
      detailData: this.deploymentService.getFolderDetailById(folderId),
    }
    

    return forkJoin(
      sources
    ).pipe(
      map((res: any) => {
        let folderDetail = {
          detailData: res.detailData,
          template: res.template.content
        };
        return folderDetail;
      }),
      catchError((res) => {
        console.log(res)
        this.router.navigate(['/not-available']);
        return EMPTY;
      })
    );
  }
}
