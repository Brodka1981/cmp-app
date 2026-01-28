import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {ProjectService} from '@/apps/cmp-provisioning/src/app/core/services/project-service/project.service';
import {Component, Input, OnInit, ViewChild, inject} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {
  CustomModalComponent,
  SharedLibModule,
  ToastLevelEnum,
  ToastService
} from 'shared-lib';
import {ImportResourcesComponent} from './import-resources/import-resources.component';
import {ProjectCreateResourceComponent} from './project-create-resource/project-create-resource.component';
import {ProjectResourcesListComponent} from './project-resources-list/project-resources-list.component';

@Component({
  selector: 'aru-project-resources',
  templateUrl: './project-resources.component.html',
  styleUrls: ['./project-resources.component.scss'],
  imports: [
    TranslocoModule,
    SharedLibModule,
    ProjectResourcesListComponent,
    ProjectCreateResourceComponent,
    ImportResourcesComponent
  ]
})
export class ProjectResourcesComponent implements OnInit {
  private projectService = inject(ProjectService);
  private deploymentService = inject(DeploymentService);
  private toastService = inject(ToastService);
  private translocoService = inject(TranslocoService);

  @Input() projectDetail: any;

  private importData: any | null = null;
  existResource = false;
  resourceListEmpty = false;

  @ViewChild('importResourceModal')
  private modalImportResourceComponent!: CustomModalComponent;

  ngOnInit(): void {
    // Disabled Refactof BFF
    /*this.deploymentService.getExistResources().subscribe({
      next: (res) => {
        this.existResource = res;
      },
      error: (e) => {
        console.error(e);
      }
    });*/
  }

  showResourceList(event: any) {
    this.resourceListEmpty = !event;
  }
  showModalImportResources() {
    this.modalImportResourceComponent.btnDismissDisabled = true;
    this.modalImportResourceComponent.open(this.projectDetail, 'modal-lg');
  }

  handleImportResourceValue(data: any) {
    this.importData = data ?? null;
    this.modalImportResourceComponent.btnDismissDisabled = !(
      data && data.valid
    );
  }

  closeCallbackImportResource() {
    this.modalImportResourceComponent.close();
  }
  dismissCallbackImportResource() {
    this.importProjectResource();
  }

  private importProjectResource() {
    const importResource = {
      projectIdToMove: this.importData.projectIdTo,
      deploymentsId: this.importData.resources.map((x: {id: string}) => x.id)
    };
    const resourceName = this.importData?.resources[0]?.name;
    this.projectService.moveProjectResource(importResource).subscribe({
      next: (res) => {
        this.modalImportResourceComponent.close();
        this.projectService.updateResourceList.next(true);
        this.resourceListEmpty = false;
        this.toastService.showToast(
          this.translocoService.translate(
            importResource.deploymentsId.length == 1
              ? 'PROVISIONING_FILE.PROJECT.ACTION_MESSAGES.IMPORT.SINGLE_RESOURCE'
              : 'PROVISIONING_FILE.PROJECT.ACTION_MESSAGES.IMPORT.MULTIPLE_RESOURCES',
            {name: resourceName}
          ),
          ToastLevelEnum.Success
        );
      },
      error: (e) => {
        this.modalImportResourceComponent.close();
        console.error(e);
      }
    });
  }
}
