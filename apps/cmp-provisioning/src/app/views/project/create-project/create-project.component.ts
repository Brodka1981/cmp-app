import {ProvisioningNavigationService} from '@/apps/cmp-provisioning/src/app/core/services/provisioning-navigation/provisioning-navigation.service';
import {Component, OnDestroy, OnInit, ViewChild, inject} from '@angular/core';
import {UntypedFormControl} from '@angular/forms';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import * as _ from 'lodash';
import {Subject} from 'rxjs';
import {
  CustomModalComponent,
  GoogleTagManagerService,
  GtmView,
  SharedLibModule,
  ToastLevelEnum,
  ToastService
} from 'shared-lib';
import {TemplateWizardModule} from '../../../components/template-wizard/template-wizard.module';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {ProjectPageEnum} from '../../../core/enums/provisioning-pages.enum';
import {BreadcrumbProvisioningService} from '../../../core/services/breadcrumb-provisioning-service/breadcrumb-provisioning.service';
import {ProjectService} from '../../../core/services/project-service/project.service';
import {createProjectWizardConfig} from './create-project-wizard-config';
@Component({
  selector: 'aru-create-project',
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.scss'],
  imports: [TranslocoModule, SharedLibModule, TemplateWizardModule]
})
export class CreateProjectComponent implements OnInit, OnDestroy {
  private projectService = inject(ProjectService);
  private router = inject(Router);
  private translocoService = inject(TranslocoService);
  private toastService = inject(ToastService);
  private navigationService = inject(ProvisioningNavigationService);
  private breadcrumbProvisioningService = inject(BreadcrumbProvisioningService);
  private googleTagManagerService = inject(GoogleTagManagerService);
  private manageController = inject(ManageController);

  @ViewChild('cancelCreationModal')
  private modalComponent!: CustomModalComponent;
  template: any | '' = '';
  confirmDismiss = new Subject<boolean>();
  changes = false;
  projectDefault: any;

  constructor() {
    this.googleTagManagerService.pageView(GtmView.ProjectCreate);
  }

  ngOnInit() {
    this.template = _.cloneDeep(createProjectWizardConfig);
    this.manageController.init();
    this.setBreadCrumb();
    this.projectDefault = localStorage.getItem('defaultProject');
    this.template.steps[0].widget[0].elements[3].input.params.name =
      this.projectDefault;
  }

  ngOnDestroy() {
    this.breadcrumbProvisioningService.resetBreadcrumb();
    localStorage.removeItem('defaultProject');
    this.manageController.cleanManageData();
  }

  setBreadCrumb() {
    this.breadcrumbProvisioningService.setBreadcrumbProjectCreate();
  }

  hasChanges(dirty: boolean) {
    this.changes = dirty;
  }

  openConfirmCancelModal() {
    return this.modalComponent.open();
  }

  goBackToProvisioningPage() {
    this.router.navigate([
      this.navigationService.getProjectPagePath(ProjectPageEnum.ProjectsList)
    ]);
  }

  dismissCallbackCancel() {
    this.confirmDismiss.next(true);
    this.changes = false;
  }

  closeCallbackCancel() {
    this.confirmDismiss.next(false);
  }

  submitData(form: UntypedFormControl) {
    const formatedData = this.formatRetrievedData(form);

    this.projectService.insertProject(formatedData).subscribe({
      next: (res) => {
        this.changes = false;
        this.router.navigate([
          this.navigationService.getProjectPagePath(
            ProjectPageEnum.ProjectsList
          )
        ]);
        this.toastService.showToast(
          this.translocoService.translate(
            'PROVISIONING_FILE.PROJECT.ACTION_MESSAGES.CREATE.SUCCESS',
            {name: formatedData.name}
          ),
          ToastLevelEnum.Success,
          this.translocoService.translate(
            'PROVISIONING_FILE.PROJECT.ACTION_MESSAGES.CREATE.GHOST_BUTTON'
          ),
          `/#/${this.navigationService.getProjectPagePath(
            ProjectPageEnum.Detail,
            res.id
          )}
          );`
        );
      },
      error: (e) => {
        if (e.status === 400 && e.error.errors) {
          this.submitErrorValidationCallback(e.error.errors);
        }
      }
    });
  }

  private formatRetrievedData(form: UntypedFormControl) {
    let formatedData: any;
    Object.keys(form.value).forEach((section: any) => {
      formatedData = {...formatedData, ...form.value[section]};
    });
    // Object.keys(formatedData).forEach((key: any) => {
    //   if (Array.isArray(formatedData[key]))
    //     formatedData[key] = `${formatedData[key]}`.replace(/,/g, '|');
    // });
    return formatedData;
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
