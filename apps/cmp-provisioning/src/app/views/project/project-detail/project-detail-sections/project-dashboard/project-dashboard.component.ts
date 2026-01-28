import {ProjectActionEnum} from '@/apps/cmp-provisioning/src/app/core/enums/project-action.enum';
import {ProjectService} from '@/apps/cmp-provisioning/src/app/core/services/project-service/project.service';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
  inject
} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {
  CustomModalComponent,
  ModalButtonGenerator,
  ModalService,
  SharedLibModule,
  ToastLevelEnum,
  ToastService
} from 'shared-lib';
import {ProjectEditInfoComponent} from './project-edit-info/project-edit-info.component';

@Component({
  selector: 'aru-project-dashboard',
  templateUrl: './project-dashboard.component.html',
  styleUrls: ['./project-dashboard.component.scss'],
  imports: [TranslocoModule, SharedLibModule, ProjectEditInfoComponent]
})
export class ProjectDashboardComponent implements OnInit {
  private translocoService = inject(TranslocoService);
  private projectService = inject(ProjectService);
  private router = inject(Router);
  private toastService = inject(ToastService);
  private modalService = inject(ModalService);

  readonly prjActionEnum = ProjectActionEnum;
  @Input() projectDetail: any;

  @Output() projectDetailEdited = new EventEmitter();
  @ViewChild('deleteModal') private modalComponentDelete!: CustomModalComponent;
  @ViewChild('editModal') private modalComponentEdit!: CustomModalComponent;

  deploymentLength = 0;
  formDataEditProject: any;

  ngOnInit(): void {
    this.projectService.DeploymentLength.subscribe((data) => {
      this.deploymentLength = data;
    });
  }

  openModalDelete(action: ProjectActionEnum) {
    const check = this.projectDetail.actions?.find(
      (obj: any) => obj.key == action
    );
    if (check.executable === false) {
      return this.openModalComponentAlertDelete(check?.reasons[0]?.label);
    } else {
      return this.modalComponentDelete.open();
    }
  }

  openModalComponentAlertDelete(paragraph: string) {
    this.modalService.openInfo({
      header: 'PROVISIONING_FILE.PROJECT.DETAIL.MODALS.ALERT.TITLE',
      text: `${paragraph}`,
      size: 'md',
      buttons: new ModalButtonGenerator().createPrimaryButton(
        'PROVISIONING_FILE.SHARED.MODAL.BTN_LABEL.CLOSE',
        'cancel',
        () => {}
      )
    });
  }

  openModalEdit() {
    this.modalComponentEdit.btnDismissDisabled = true;
    return this.modalComponentEdit.open();
  }

  dismissCallBackDelete() {
    this.deleteProject();
  }

  dismissCallbackEdit() {
    this.editProject();
  }

  closeCallbackEdit() {
    this.closeEditModal();
  }

  private deleteProject() {
    this.projectService.deleteProject(this.projectDetail.id).subscribe({
      next: (res) => {
        this.modalComponentDelete.close();
        this.router.navigate(['provisioning/project']);
        this.toastService.showToast(
          this.translocoService.translate(
            'PROVISIONING_FILE.PROJECT.ACTION_MESSAGES.DELETE.SUCCESS',
            {name: this.projectDetail.name}
          ),
          ToastLevelEnum.Success
        );
      },
      error: (e) => {
        this.modalComponentDelete.close();
        console.error(e);
      }
    });
  }

  private editProject() {
    const prjEdited = this.formDataEditProject.data[0];
    this.projectService
      .editInfoProject(this.projectDetail.id, prjEdited)
      .subscribe({
        next: (res) => {
          this.toastService.showToast(
            this.translocoService.translate(
              'PROVISIONING_FILE.PROJECT.ACTION_MESSAGES.EDIT.SUCCESS',
              {name: this.projectDetail.name}
            ),
            ToastLevelEnum.Success
          );
          this.projectDetailEdited.emit(prjEdited);
        },
        error: (e) => {
          if (e.status === 400 && e.error.errors) {
            this.submitErrorValidationCallback(e.error.errors);
          }
        }
      });
  }

  setFormDataValue(event: any) {
    this.formDataEditProject = event;
    this.modalComponentEdit.btnDismissDisabled = !(
      this.formDataEditProject && this.formDataEditProject.valid
    );
  }

  private closeEditModal() {
    this.modalComponentEdit.close();
  }
  checkActionExistOpa(action: ProjectActionEnum) {
    const check = this.projectDetail.actions?.find(
      (obj: any) => obj.key == action
    );
    return check ? true : false;
  }

  checkActionDisableOPA(action: ProjectActionEnum) {
    const check = this.projectDetail.actions?.find(
      (obj: any) => obj.key == action
    );
    return check ? check.disabled : undefined;
  }

  private submitErrorValidationCallback(errors: any) {
    errors.forEach((er: any) => {
      this.toastService.showToast(
        this.translocoService.translate(er.message, er.params),
        ToastLevelEnum.Danger,
        ''
      );
    });
  }
}
