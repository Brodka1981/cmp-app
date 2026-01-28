import {TemplateWizardModule} from '@/apps/cmp-provisioning/src/app/components/template-wizard/template-wizard.module';
import {ManageModeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/mange-mode-enum';
import {ManagePageEnum} from '@/apps/cmp-provisioning/src/app/core/enums/provisioning-pages.enum';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule, ToastLevelEnum} from 'shared-lib';
import * as YAML from 'yaml';
import {CartCustomComponent} from '../../../../../components/cart-custom/cart-custom.component';
import {ManageComponent} from '../../manage.component';

@Component({
  selector: 'aru-duplicate-manage',
  templateUrl: '../../manage.component.html',
  styleUrls: [
    './duplicate-manage.component.scss',
    '../../manage.component.scss'
  ],
  imports: [
    SharedLibModule,
    CartCustomComponent,
    TranslocoModule,
    TemplateWizardModule
  ]
})
export class DuplicateManageComponent
  extends ManageComponent
  implements OnInit, OnDestroy
{
  constructor() {
    super();

    this.mode = ManageModeEnum.Duplicate;
    this.manageController.extraState =
      this.router.getCurrentNavigation()?.extras.state;
  }

  override ngOnInit() {
    this.deploymentId =
      this.activatedRoute.snapshot.paramMap.get('deploymentId') ?? '';
    super.ngOnInit();
  }

  protected override initData() {
    const manageData = this.activatedRoute.snapshot.data?.['manageData'];
    this.placeholders = manageData.placeholders;
    this.manageController.saveInitValues({...manageData.placeholders});
    this.manageController.setWidgetValue(this.placeholders);

    const content = YAML.parse(manageData.template.content);
    if (content) {
      this.templateController.saveTemplate(
        manageData.template.id,
        content.spec
      );
      this.setPageProperties();
      this.templateController.fillTemplate(this.placeholders);
    }
  }

  protected override setPageProperties() {
    this.templateId = this.templateController.TemplateId;
    this.template = this.templateController.Template;
    this.template.title = `${this.template.title}_ON_${this.mode}`;
    this.template.dismissGuardModal = this.template.dismissGuardModal.duplicate;
    this.manageController.setParsingMode(this.mode);
    super.setInitRefValues();
    this.setBreadcrumb();
  }

  protected override submitSuccessCallback(
    deploymentId: string,
    data: any
  ): void {
    const typologies =
      this.activatedRoute.snapshot.queryParamMap.get('typologies');
    this.changes = false;
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Typology,
          this.categoryId,
          this.typologyId
        )
      ],
      {queryParams: {typologies}}
    );
    super.emitGtmPurchaseEvent();

    this.toastService.showToast(
      this.translocoService.translate(
        this.template.action.messages[this.mode.toLowerCase()],
        data
      ),
      ToastLevelEnum.Success,
      this.translocoService.translate(this.template.action.buttons),
      `/#/${this.navigationService.getDeploymentPagePath(
        ManagePageEnum.Detail,
        this.categoryId,
        this.typologyId,
        deploymentId
      )}`
    );
  }
  override setBreadcrumb() {
    this.breadcrumbProvisioningService.setBreadcrumbActions(
      this.categoryId,
      this.typologyId,
      this.deploymentId,
      this.template
    );
  }
  override hasChanges(dirty: boolean) {
    this.changes = true;
  }
}
