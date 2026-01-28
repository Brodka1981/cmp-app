import {
  Component,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {TableService, ToastLevelEnum, ToastService} from 'shared-lib';
import {
  connect,
  disconnect,
  sendCtrlAltDel
} from '../../../../assets/spiceClientScripts/spice';
import {DynamicModalComponent} from '../../../components/template-wizard/dynamic-modal/dynamic-modal.component';
import {TemplateWizardModule} from '../../../components/template-wizard/template-wizard.module';
import {ManagePageEnum} from '../../../core/enums/provisioning-pages.enum';
import {DeploymentService} from '../../../core/services/deployment-service/deployment.service';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';
import {ProvisioningNavigationService} from '../../../core/services/provisioning-navigation/provisioning-navigation.service';

@Component({
  selector: 'aru-console',
  templateUrl: './console.component.html',
  styleUrls: ['./console.component.scss'],
  imports: [TranslocoModule, TemplateWizardModule]
})
export class ConsoleComponent implements OnInit, OnDestroy {
  private activatedRoute = inject(ActivatedRoute);
  private tableService = inject(TableService);
  private deploymentService = inject(DeploymentService);
  private dynamicService = inject(DynamicService);
  private translocoService = inject(TranslocoService);
  private toastService = inject(ToastService);
  private router = inject(Router);
  protected navigationService = inject(ProvisioningNavigationService);

  @ViewChild('setPasswordModal')
  private modalComponentSetPassword!: DynamicModalComponent;

  @Input() remoteUrl?: string | null;
  configTemplateTable: any;
  templateTableSubjectSubscribe: any;

  consoleTypologyId: any;
  consoleCategoryId: any;
  consoleProjectId: any;
  consoleDeploymentId: any;
  consoleDeploymentName: any;
  consoleNameTypology: any;
  consoleTypologies: any;

  ngOnInit(): void {
    const consoleUrl =
      this.activatedRoute.snapshot.queryParamMap.get('url') ?? '';
    const consoleToken =
      this.activatedRoute.snapshot.queryParamMap.get('token') ?? '';
    this.connect(consoleUrl, consoleToken);

    this.consoleProjectId =
      this.activatedRoute.snapshot.queryParamMap.get('projectId') ?? '';
    this.consoleDeploymentId =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentId') ?? '';
    this.consoleDeploymentName =
      this.activatedRoute.snapshot.queryParamMap.get('deploymentName') ?? '';
    this.consoleTypologyId =
      this.activatedRoute.snapshot.queryParamMap.get('typologyId') ?? '';
    this.consoleCategoryId =
      this.activatedRoute.snapshot.queryParamMap.get('categoryId') ?? '';

    this.consoleNameTypology =
      this.activatedRoute.snapshot.queryParamMap.get('nameTypology') ?? '';
    this.consoleTypologies =
      this.activatedRoute.snapshot.queryParamMap.get('typologies') ?? '';
  }

  connect(consoleUrl: string, consoleToken: string) {
    connect(consoleUrl, consoleToken);
  }

  setPassword() {
    this.tableService.getConfigTemplate(
      this.consoleTypologyId,
      null,
      this.deploymentService,
      {
        categoryId: this.consoleCategoryId,
        typologyId: this.consoleTypologyId
      }
    );

    this.templateTableSubjectSubscribe =
      this.tableService.TemplateTableSubject.subscribe((data: any) => {
        if (data) {
          this.configTemplateTable = data.configTemplateTable;

          this.modalComponentSetPassword.fieldset = {
            ...this.configTemplateTable.modal.setpasswordAction
          };

          this.modalComponentSetPassword.btnDismissCallBack =
            this.setPasswordDeployment.bind(this);
          this.modalComponentSetPassword.open();
        }
      });
  }

  setPasswordDeployment(setPasswordOption: any) {
    const action = this.configTemplateTable.actions.find(
      (_: any) => _.key == 'setpassword'
    );
    // const endpoint = this.tableService.getDynamicUrl(action.endpoint, {
    //   "project.id": this.consoleProjectId,
    //   deploymentId: this.consoleDeploymentId
    // });
    const endpoint = action.endpoint
      .replace('{project.id}', this.consoleProjectId)
      .replace('{deploymentId}', this.consoleDeploymentId);
    this.dynamicService
      .dynamicAction('deployment', 'POST', endpoint, false, setPasswordOption)
      .subscribe({
        next: (_) => {
          const language = this.translocoService.getActiveLang();
          const errorMessage = this.translocoService.translate(
            'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.SETPASSWORD.TOASTOK',
            {name: this.consoleDeploymentName},
            language
          );
          this.toastService.showToast(errorMessage, ToastLevelEnum.Success);
        },
        error: (_) => {
          const language = this.translocoService.getActiveLang();
          const errorMessage = this.translocoService.translate(
            'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.SETPASSWORD.TOASTERROR',
            {},
            language
          );
          this.toastService.showToast(errorMessage, ToastLevelEnum.Danger);
        }
      });
  }

  sendCtrlAltDel() {
    sendCtrlAltDel();
  }

  ngOnDestroy(): void {
    if (this.templateTableSubjectSubscribe) {
      this.templateTableSubjectSubscribe.unsubscribe();
    }
    disconnect();
  }

  goBackToDetail() {
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Detail,
          this.consoleCategoryId,
          this.consoleTypologyId,
          this.consoleDeploymentId
        )
      ],
      {
        queryParams: {
          typologies: this.consoleTypologies,
          nameTypology: this.consoleNameTypology
        }
      }
    );
  }
}
