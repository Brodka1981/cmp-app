import {Component, Input} from '@angular/core';
import {WidgetController} from "@/apps/cmp-provisioning/src/app/controllers/widget-controller/widget.controller";
import {TemplateController} from "@/apps/cmp-provisioning/src/app/controllers/template-controller/template.controller";
import {
  ControlContainer,
  FormGroupDirective,
  UntypedFormBuilder,
} from "@angular/forms";
import {ManageController} from "@/apps/cmp-provisioning/src/app/controllers/manage-controller/manage.controller";
import {DynamicService} from "@/apps/cmp-provisioning/src/app/core/services/dynamic-service/dynamic.service";

@Component({
  selector: 'aru-dynamic-widget-matrix',
  templateUrl: './dynamic-widget-matrix.component.html',
  styleUrls: ['./dynamic-widget-matrix.component.scss'],
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  standalone:false
})
export class DynamicWidgetMatrixComponent {
  @Input() index!: number;
  @Input() fieldset: any;
  formData!: any;
  loader = false;

  constructor(
    private manageController: ManageController,
    private widgetController: WidgetController,
    private templateController: TemplateController,
    private fb: UntypedFormBuilder,
    private dynamicService: DynamicService,
  ) {
    this.formData = this.fb.group({});
  }

  ngOnInit(): void {
    if (this.fieldset.datasource) {
      this.setInputDataFromDatasource();
    } else if (this.fieldset.api) {
      this.setInputDataFromService(this.fieldset.onInit);
    }
  }

  private setInputDataFromDatasource() {
    if (this.fieldset?.model?.rows) {
      const sourcePath = this.fieldset.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setWidgetData(datasource, this.fieldset.model);

    }
  }

  private async setInputDataFromService(
    observedValue?: string | number | boolean
  ) {
    if (!this.fieldset?.api || !this.fieldset?.api?.model) return;
    const {service, verb, url, model} = this.fieldset.api;
    const urlUpdated = await this.widgetController.setUrlGetDataRequest(
      url,
      this.fieldset.observe,
      observedValue
    );
    this.manageController.addRequest();

    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, this.fieldset.loader)
      .subscribe({
        next: (data) => {
          if (data.length === 0) {
            this.callBackServiceError();
          } else {
            this.setWidgetData(data, model);
            this.manageController.completedRequest();
          }
        },
        error: (e) => {
          this.callBackServiceError();
        }
      });
  }

  private setWidgetData(data: any, model: any) {
    const elements: any[] = [];
    if (model?.rows) {
      model.rows.forEach( (row: any) => {
        const widgetsArray: any[] = [];
        row.widget.forEach((widget: any) => {
          widgetsArray.push(this.templateController.interpolateOnTemplate(widget, data));
        });
        elements.push(widgetsArray)
      })

    }
    this.fieldset.rows = [...elements]
  }

  private callBackServiceError() {
    this.loader = true;
    this.manageController.completedRequest();
  }

  addClass({weight, dimension, color}: any) {
    let style: string[] = [];
    if (weight) style.push(`fw-${weight}`);
    if (color) style.push(`text-${color}`);
    style.push(dimension ? `aru-fs-${dimension}` : 'aru-fs-md');

    return style;
  }

  async handleSubmitButton(event: any, fieldset: any) {
    const btn = fieldset?.card?.buttons?.find( (x:any) => x.id === event.id);
    if (btn) {
      this.widgetController.emitAction$.next(btn.action);
    }
  }

  onSubmit(form: any) {}
}
