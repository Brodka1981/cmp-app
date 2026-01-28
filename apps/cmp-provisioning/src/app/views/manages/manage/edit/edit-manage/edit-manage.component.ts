import {TemplateWizardModule} from '@/apps/cmp-provisioning/src/app/components/template-wizard/template-wizard.module';
import {ManageModeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/mange-mode-enum';
import {ToastLevelEnum} from '@/apps/cmp-provisioning/src/app/core/enums/toast.enum';
import {Component, OnInit} from '@angular/core';
import {UntypedFormControl} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import * as _ from 'lodash';
import {GtmEvent, GtmType, SharedLibModule} from 'shared-lib';
import * as YAML from 'yaml';
import {CartCustomComponent} from '../../../../../components/cart-custom/cart-custom.component';
import {ManageComponent} from '../../manage.component';
@Component({
  selector: 'aru-edit-manage',
  templateUrl: '../../manage.component.html',
  styleUrls: ['./edit-manage.component.scss', '../../manage.component.scss'],
  imports: [
    SharedLibModule,
    CartCustomComponent,
    TranslocoModule,
    TemplateWizardModule
  ]
})
export class EditManageComponent extends ManageComponent implements OnInit {
  constructor() {
    super();

    this.mode = ManageModeEnum.Edit;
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

  override submitData(form: UntypedFormControl) {
    const data = this.formatRetrievedData(form);
    const templateUpdated = this.templateController.interpolateOnTemplate(
      this.template,
      {
        typologyId: this.typologyId,
        controllerName: this.manageController.ControllerName,
        deploymentId: this.deploymentId,
        deploymentParentId: this.manageController.DeploymentParentId,
        categoryId: this.categoryId
      }
    );
    this.getEdit(templateUpdated, data).subscribe({
      next: () => {
        this.submitSuccessCallback(data);
      },
      error: (e) => {
        this.submitErrorsCallback(e);
      }
    });
  }

  getEdit(templateUpdated: any, data: any) {
    const edit = templateUpdated?.services?.edit;
    return _.isEmpty(edit)
      ? this.deploymentService.editResource(
          this.manageController.ControllerName,
          this.deploymentId,
          this.manageController.DeploymentParentId,
          data
        )
      : this.dynamicService.dynamicAction(
          edit.service,
          edit.verb,
          edit.url,
          true,
          data
        );
  }

  protected override setPageProperties() {
    this.templateId = this.templateController.TemplateId;
    this.template = this.templateController.Template;
    this.template.title = `${this.template.title}_ON_${this.mode}`;
    this.template.dismissGuardModal = this.template.dismissGuardModal.edit;
    this.manageController.setParsingMode(this.mode);
    super.setInitRefValues();
    this.setBreadcrumb();
  }

  protected override submitSuccessCallback(data: any): void {
    this.goBackToProvisioningPage();
    this.toastService.showToast(
      this.translocoService.translate(
        this.template.action.messages[this.mode.toLowerCase()],
        {
          name: data.name
        }
      ),
      ToastLevelEnum.Success
    );
    super.emitGtmPurchaseEvent();

    this.googleTagManagerService.pushEvent({
      event: GtmEvent.CtaClick,
      link_text: 'PROVISIONING_FILE.PROVISIONING.CART.BTN_CONFIRM',
      link_url: ``,
      type: GtmType.StickyBar,
      name: this.template?.title,
      index: ''
    });

    this.ngOnDestroy();
  }

  override hasChanges(dirty: boolean) {
    this.changes = true;
  }

  override setBreadcrumb() {
    this.breadcrumbProvisioningService.setBreadcrumbActions(
      this.categoryId,
      this.typologyId,
      this.deploymentId,
      this.template
    );
  }
}
