import {BreadcrumbProvisioningService} from '@/apps/cmp-provisioning/src/app/core/services/breadcrumb-provisioning-service/breadcrumb-provisioning.service';
import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {ProjectService} from '@/apps/cmp-provisioning/src/app/core/services/project-service/project.service';
import {ProvisioningNavigationService} from '@/apps/cmp-provisioning/src/app/core/services/provisioning-navigation/provisioning-navigation.service';
import {
  Component,
  OnDestroy,
  OnInit,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {catchError, forkJoin, of} from 'rxjs';
import {
  GoogleTagManagerService,
  GtmView,
  LanguagesService,
  SharedLibModule,
  ToastService
} from 'shared-lib';
import {ProjectDetail} from '../../../core/models/ProjectDetail.model.';
import {ProjectCostComponent} from './project-detail-sections/project-cost/project-cost.component';
import {ProjectDashboardComponent} from './project-detail-sections/project-dashboard/project-dashboard.component';
import {ProjectInfoListComponent} from './project-detail-sections/project-info-list/project-info-list.component';
import {ProjectInfoTabsComponent} from './project-detail-sections/project-info-tabs/project-info-tabs.component';

@Component({
  selector: 'aru-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [
    TranslocoModule,
    SharedLibModule,
    ProjectInfoListComponent,
    ProjectCostComponent,
    ProjectDashboardComponent,
    ProjectInfoTabsComponent
  ]
})
export class ProjectDetailComponent implements OnInit, OnDestroy {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private projectService = inject(ProjectService);
  private deploymentService = inject(DeploymentService);
  private translocoService = inject(TranslocoService);
  private languagesService = inject(LanguagesService);
  private provNavigationService = inject(ProvisioningNavigationService);
  private toastService = inject(ToastService);
  private breadcrumbProvisioningService = inject(BreadcrumbProvisioningService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  projectDetail: ProjectDetail;
  projectId: any;
  updateDetailSubject: any;

  constructor() {
    this.googleTagManagerService.pageView(GtmView.ProjectDetail);
  }

  ngOnInit(): void {
    this.projectId = this.activatedRoute.snapshot.paramMap.get('id') ?? '';
    this.projectDetail = this.activatedRoute.snapshot.data?.['projectDetail'];
    if (!this.projectDetail && this.projectId) {
      this.getDetailById();
    } else {
      this.setBreadcrumb();
    }
    this.updateDetailSubject = this.projectService.UpdateDetail.subscribe(
      (obj: any) => {
        if (obj) {
          this.getDetailById();
        }
      }
    );
  }

  ngOnDestroy() {
    this.breadcrumbProvisioningService.resetBreadcrumb();
    this.updateDetailSubject.unsubscribe();
  }

  getDetailById() {
    forkJoin({
      detail: this.projectService.getProjectDetailById(this.projectId)
    }).subscribe((res) => {
      //MockOpa
      //res.rowActions = OpaMock;
      this.projectDetail = {
        ...res.detail
      };
      this.setBreadcrumb();
    });
  }

  setBreadcrumb() {
    this.breadcrumbProvisioningService.setBreadcrumbProjectDetail(
      this.projectDetail
    );
  }

  updateInfoList(data: any) {
    Object.entries(data).forEach(([key, value]) => {
      this.projectDetail = {
        ...this.projectDetail,
        [key as keyof ProjectDetail]: value as any
      };
    });
  }

  setDebitModeEdited(event: any) {
    this.projectDetail.debitMode = event.debitMode;
  }
}
