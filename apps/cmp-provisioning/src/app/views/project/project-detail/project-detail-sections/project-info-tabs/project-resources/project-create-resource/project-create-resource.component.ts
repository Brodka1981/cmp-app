import {ManagePageEnum} from '@/apps/cmp-provisioning/src/app/core/enums/provisioning-pages.enum';
import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {ProvisioningNavigationService} from '@/apps/cmp-provisioning/src/app/core/services/provisioning-navigation/provisioning-navigation.service';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject
} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';
import {TemplateController} from '../../../../../../../controllers/template-controller/template.controller';

@Component({
  selector: 'aru-project-create-resource',
  templateUrl: './project-create-resource.component.html',
  styleUrls: ['./project-create-resource.component.scss'],
  imports: [TranslocoModule, SharedLibModule]
})
export class ProjectCreateResourceComponent implements OnInit {
  private router = inject(Router);
  private templateController = inject(TemplateController);
  private deploymentService = inject(DeploymentService);
  private navigationService = inject(ProvisioningNavigationService);

  @Input() projectDetail: any;
  @Input() existResource = true;
  @Output() showImportResource = new EventEmitter<any>();

  resourceTipologyList: any[] = [];

  ngOnInit(): void {
    this.deploymentService.getAllTypologies().subscribe({
      next: (res) => {
        this.resourceTipologyList = res;
      },
      error: (e) => console.error(e)
    });
  }

  createResource(categoryId: string, typologyId: string, disabled: boolean) {
    if (!disabled) {
      this.router.navigate(
        [
          this.navigationService.getDeploymentPagePath(
            ManagePageEnum.Create,
            categoryId,
            typologyId
          )
        ],
        {
          queryParams: {
            projectId: this.projectDetail.id,
            nameProject: this.projectDetail.name
          },
          state: {property: 'project', value: this.projectDetail.id}
        }
      );
    }
  }

  showModalImportResources() {
    this.showImportResource.emit(true);
  }
}
