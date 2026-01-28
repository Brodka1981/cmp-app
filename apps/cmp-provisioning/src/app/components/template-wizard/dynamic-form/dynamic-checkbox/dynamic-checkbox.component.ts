import {
  AfterViewInit,
  Component,
  Input,
  OnInit,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {UntypedFormControl, UntypedFormGroup} from '@angular/forms';
import {Subscription} from 'rxjs';
import {ManageController} from '../../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../../controllers/widget-controller/widget.controller';
import {ManageModeEnum} from '../../../../core/enums/mange-mode-enum';
import {WidgetUpdatePayload} from '../../../../core/models/widgets.model';

@Component({
  selector: 'aru-dynamic-checkbox',
  templateUrl: './dynamic-checkbox.component.html',
  styleUrls: ['./dynamic-checkbox.component.scss'],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class DynamicCheckboxComponent implements OnInit, AfterViewInit {
  private templateController = inject(TemplateController);
  private manageController = inject(ManageController);
  private widgetController = inject(WidgetController);

  @Input() index: number;
  @Input() attributes: any;
  @Input() formGroupRef!: UntypedFormGroup;
  @Input() context: string;
  private fieldChecked: boolean | null = null;
  fieldControl!: UntypedFormControl;
  updateSubscription!: Subscription;
  ngOnInit() {
    this.fieldControl = this.formGroupRef?.get(
      this.attributes.key
    ) as UntypedFormControl;

    if (this.manageController.getParsingMode === ManageModeEnum.Edit) {
      this.attributes.currentValue = this.attributes.value;
    }

    this.initCheckbox(
      this.attributes.onInit,
      this.attributes.observe,
      undefined,
      this.attributes.currentValue
    );

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.attributes?.observeScope,
          this.context,
          this.updateCheckbox.bind(this),
          payload
        );
      }
    );
  }

  ngAfterViewInit() {
    this.widgetController.checkDisabled(this.attributes);
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
    this.formGroupRef.removeControl(this.attributes.key);
  }

  private updateCheckbox(payload: WidgetUpdatePayload) {
    if (payload.key === this.attributes.observe)
      this.initCheckbox(false, this.attributes.observe, payload.value as any);
  }

  private initCheckbox(
    onInit?: boolean,
    observeKey?: any,
    observedValue?: string | number | boolean,
    currentValue?: boolean /* valued only on editMode on firstLoad */
  ): void {
    /* data from Manage Data Source */
    if (this.attributes.datasource) {
      this.getCheckboxValueFromDatasource(
        observeKey,
        observedValue,
        currentValue
      );
    }
  }

  private async getCheckboxValueFromDatasource(
    observeKey: any,
    observedValue: string | number | boolean | undefined,
    currentValue?: boolean /* valued only on editMode on firstLoad */
  ) {
    if (!observedValue && observeKey)
      observedValue = await this.widgetController.getObservedValue(
        observedValue,
        observeKey,
        this.index
      );

    if (observedValue && this.attributes.observeValuePath) {
      const datasource = this.manageController.searchOnDataSource(
        this.attributes.datasource,
        observedValue,
        this.attributes.observeValuePath
      );
      this.setCheckboxData(datasource, this.attributes.model);
    } else {
      const sourcePath = this.attributes.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setCheckboxData(datasource, this.attributes.model);
    }
  }

  private setCheckboxData(data: any, model: any) {
    if (data) {
      const extraConfig = this.templateController.interpolateOnTemplate(
        model,
        data
      );
      Object.entries(extraConfig).forEach(([key, value]) => {
        this.attributes[key] = value as any;
      });
    }
    let initRefValue = this.widgetController.getRefValue(this.attributes.key);

    this.attributes.value =
      initRefValue ?? this.attributes.currentValue ?? this.attributes.value;
    this.fieldControl.setValue(this.attributes.value);

    this.widgetController.checkDisabled(this.attributes);

    if (this.attributes?.disabled && this.attributes.disabled === true) {
      this.fieldControl.disable();
    } else {
      this.fieldControl.enable();
    }
  }

  private checkToWizardUpdate(newChecked: boolean) {
    if (newChecked !== this.fieldChecked) {
      this.widgetController.emitUpdate(
        this.attributes.key,
        newChecked,
        this.context
      );
      this.fieldChecked = newChecked;
    }
  }

  updateValue(event: any) {
    const checked = event.target.checked;
    this.checkToWizardUpdate(checked);
  }
}
