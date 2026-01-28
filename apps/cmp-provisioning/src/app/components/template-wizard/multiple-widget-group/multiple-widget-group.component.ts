import {
  AfterContentChecked,
  AfterContentInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';
import {
  AbstractControl,
  ControlContainer,
  FormArray,
  FormGroupDirective,
  UntypedFormArray,
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup
} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoService} from '@ngneat/transloco';
import * as df from 'd-forest';
import {Guid} from 'guid-typescript';
import * as _ from 'lodash';
import {Subscription} from 'rxjs';
import {CustomModalComponent, ToastService} from 'shared-lib';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {DynamicInputTypeEnum} from '../../../core/enums/dynamic-input-type.enum';
import {ManageModeEnum} from '../../../core/enums/mange-mode-enum';
import {ToastLevelEnum} from '../../../core/enums/toast.enum';
import {WidgetUpdatePayload} from '../../../core/models/widgets.model';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';

enum GroupActions {
  Add = 'add',
  Delete = 'delete'
}

@Component({
  selector: 'aru-multiple-widget-group',
  templateUrl: './multiple-widget-group.component.html',
  styleUrls: ['./multiple-widget-group.component.scss'],
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  standalone: false
})
export class MultipleWidgetGroupComponent
  implements OnInit, AfterContentInit, OnDestroy, AfterContentChecked
{
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private parentForm = inject(FormGroupDirective);
  private fb = inject(UntypedFormBuilder);
  private templateController = inject(TemplateController);
  private manageController = inject(ManageController);
  private widgetController = inject(WidgetController);
  private dynamicService = inject(DynamicService);
  private toastService = inject(ToastService);
  private translocoService = inject(TranslocoService);

  @Input() index!: number;
  @Input() fieldset: any;

  @Input() context: string;

  @ViewChild('deleteConfirmModal')
  private deleteConfirmModal!: CustomModalComponent;
  formArrayRef: UntypedFormArray | null = null;
  formGroupRef!: UntypedFormGroup;
  minElements: number | null = null;
  maxElements: number | null = null;
  confirmModalParams: any | null = null;
  formArrayLength = 0;
  fragmentSubscription!: Subscription;
  updateSubscription!: Subscription;
  loader = false;
  isEditMode = false;

  ngOnInit(): void {
    this.isEditMode =
      this.widgetController.getParsingMode() === ManageModeEnum.Edit;
    this.initMulipleGroup();

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateMultipleWidget.bind(this),
          payload
        );
      }
    );

    this.addFormArrayControls();
    if (!this.fieldset.defaultGroupForAdd) {
      this.fieldset.defaultGroupForAdd = _.cloneDeep(this.fieldset.groups[0]);
    }
  }

  get showDivider(): boolean {
    return this.fieldset?.extra?.divider !== false;
  }

  ngAfterContentInit(): void {
    this.manageController.getScrollToFragment?.subscribe((data: any) => {
      if (this.widgetController.getParsingMode() === ManageModeEnum.Edit) {
        if (data.fragment) {
          if (this.fieldset.groupKey === data.fragment) {
            if (
              this.manageController.extraState &&
              this.manageController.extraState === GroupActions.Add
            ) {
              this.addGroupToArray(this.fieldset.groups.length - 1);
            }
          } else {
            this.formArrayRef?.controls.forEach(
              (control: AbstractControl, index: number) => {
                if (data.fragment === control.value?.id) {
                  if (
                    this.manageController.extraState &&
                    this.manageController.extraState === GroupActions.Delete
                  ) {
                    this.removeElement(index);
                  }
                }
              }
            );
          }
        }
      }
    });
  }

  ngAfterContentChecked(): void {
    if (this.formArrayLength !== this.formArrayRef?.length) {
      this.restoreGroupIds();
    }
  }

  ngOnDestroy(): void {
    this.fragmentSubscription?.unsubscribe();
    this.updateSubscription?.unsubscribe();
    this.resetToSingleGroup();
    (<FormArray>this.formArrayRef).clear();
  }

  private resetToSingleGroup() {
    if (this.formArrayRef) {
      for (let i = this.fieldset.groups.length - 1; i > 0; i--) {
        this.removeGroupToArray(i);
      }
    }
  }

  private initMulipleGroup(observedValue?: string | number | boolean): void {
    /* data from Manage Data Source */
    if (this.fieldset?.datasource) {
      this.getMultipleGroupDataFromDatasource(observedValue);

      /* data from API */
    } else if (this.fieldset?.api) {
      this.getMultipleGroupDataFromService(observedValue);

      /* static data from template */
    } else {
      this.updateConfigMultipleGroup();
    }
  }

  private updateMultipleWidget(payload: WidgetUpdatePayload) {
    if (payload.key === this.fieldset.observe)
      this.initMulipleGroup(payload.value);
  }

  private getMultipleGroupDataFromDatasource(
    observedValue: string | number | boolean | undefined
  ) {
    if (this.fieldset?.observe) {
      this.setMultipleGroupDataByObserver(
        this.fieldset?.datasource,
        observedValue
      );
    } else {
      const sourcePath = this.fieldset?.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setMultipleGroupData(datasource, this.fieldset.model);
    }
  }

  private async setMultipleGroupDataByObserver(
    datasourcePath: string,
    observedValue?: string | number | boolean
  ) {
    if (!observedValue) {
      const widgetValues = await this.manageController.getProvisioningValues();
      const observed = df.findNodes(widgetValues, (node) =>
        Object.prototype.hasOwnProperty.call(node, this.fieldset.observe)
      ) as any;
      if (observed.length > 0) {
        observedValue = observed[0][this.fieldset.observe];
      }
    }

    if (observedValue && this.fieldset?.observeValuePath) {
      const datasource = this.manageController.searchOnDataSource(
        datasourcePath,
        observedValue,
        this.fieldset?.observeValuePath
      );
      this.setMultipleGroupData(datasource, this.fieldset.model);
    }
  }

  private setMultipleGroupData(data: any, model: any) {
    if (data) {
      const extraConfig = this.templateController.interpolateOnTemplate(
        model,
        data
      );
      this.confirmModalParams = this.fieldset?.remove?.confirmModal;
      this.fieldset.extra = extraConfig;
      this.updateConfigMultipleGroup();
    }
  }

  private async getMultipleGroupDataFromService(
    observedValue?: string | number | boolean
  ) {
    const {service, verb, url, model} = this.fieldset.api;
    const urlUpdated = await this.widgetController.setUrlGetDataRequest(
      url,
      this.fieldset.observe,
      observedValue
    );

    this.loader = true;
    this.manageController.addRequest();
    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, false)
      .subscribe({
        next: (data) => {
          if (data.length === 0) {
            this.callBackServiceError();
          } else {
            this.setMultipleGroupData(data, model);
            this.manageController.completedRequest();
          }
        },
        error: (e) => {
          this.callBackServiceError();
        }
      });
  }
  private callBackServiceError() {
    this.formArrayRef?.setValue([]);
    this.loader = true;
    this.manageController.completedRequest();
  }

  private addFormArrayControls() {
    this.formGroupRef = this.parentForm.form.controls[
      this.index
    ] as UntypedFormGroup;
    if (this.formGroupRef) {
      if (this.fieldset.groupKey) {
        this.formGroupRef.addControl(
          this.fieldset.groupKey,
          new UntypedFormArray([])
        );
      }
    } else {
      const formGroup = new UntypedFormGroup({});
      if (this.fieldset.groupKey) {
        formGroup.addControl(this.fieldset.groupKey, new UntypedFormArray([]));
        this.parentForm.form.addControl(this.index.toString(), formGroup);
      }
    }

    this.formArrayRef = this.parentForm.form.get(
      `${this.index}.${this.fieldset.groupKey}`
    ) as UntypedFormArray;
  }

  public addGroupToArray(currentGroupIndex: any) {
    if (this.maxElements && currentGroupIndex == this.maxElements - 1) return;
    this.resetDefaultGroup();
    this.fieldset.groups.push(_.cloneDeep(this.fieldset.defaultGroupForAdd));
    this.fieldset.groups[currentGroupIndex].canAddMoreElements = false;
    this.fieldset.groups[currentGroupIndex + 1].newToAdd = true;
    this.formArrayRef?.push(this.fb.group({}));
    this.addGroupId(currentGroupIndex + 1);
  }

  public removeElement(groupIndex: number): void {
    if (this.widgetController.getParsingMode() != ManageModeEnum.Edit) {
      this.removeGroupToArray(groupIndex);
    } else {
      this.confirmModalParams && !this.fieldset.groups[groupIndex].newToAdd
        ? this.showRemoveConfirmModal(groupIndex)
        : this.removeGroupToArray(groupIndex);
    }
  }

  public showRemoveConfirmModal(groupIndex: number) {
    if (this.confirmModalParams) {
      this.confirmModalParams.extraInfo =
        this.formArrayRef?.at(groupIndex)?.value;
      this.confirmModalParams.extraInfo.index = groupIndex;
    }
    this.deleteConfirmModal.open();
  }

  public removeGroupToArray(groupIndex: number) {
    if (this.minElements && this.fieldset.groups.length == this.minElements)
      return;
    this.fieldset.groups.splice(groupIndex, 1);
    this.formArrayRef?.removeAt(groupIndex);

    this.widgetController.emitUpdate(
      this.fieldset.groupKey,
      this.formArrayRef?.value,
      this.context
    );

    this.widgetController.requireCartUpdate();
    this.deleteConfirmModal?.close(() => {
      setTimeout(() => this.formArrayRef?.markAsDirty(), 0);
    });
  }

  public disabledAddMoreElements(currentGroupIndex: any) {
    return (
      (this.maxElements && currentGroupIndex == this.maxElements - 1) ||
      (this.fieldset.disabledOnEdit && this.isEditMode)
    );
  }

  private resetDefaultGroup() {
    this.fieldset.defaultGroupForAdd = JSON.parse(
      JSON.stringify(this.fieldset.defaultGroupForAdd)
    );
    this.checkForUpdateOnEditMode();
    df.updateNodes(
      this.fieldset.defaultGroupForAdd,
      (node) => Object.values(DynamicInputTypeEnum).includes(node.type),
      (node) => delete node.value
    );
  }
  private updateConfigMultipleGroup() {
    if (this.fieldset?.extra)
      this.maxElements = this.fieldset?.extra?.maxElements;
    this.checkLimitErrors();
  }
  public getGroupsCount(index: number) {
    return this.fieldset.groupIndexOnTitle
      ? ` ${index + 1}${this.maxElements ? '/' + this.maxElements : ''}`
      : null;
  }
  public showAddMoreElements(
    canAddMoreElements: boolean,
    index: number,
    elementLength: number
  ) {
    if (this.fieldset.disabledOnEdit && this.isEditMode) return false;

    let show = false;
    if (canAddMoreElements) {
      const isLastElement = index === elementLength;
      if (this.maxElements && !isLastElement) {
        show = false;
      } else {
        show = isLastElement;
      }
    }

    return show;
  }
  public showRemoveMoreElements() {
    return (
      this.fieldset.groups.length > (this.minElements ?? 1) &&
      !(this.fieldset.disabledOnEdit && this.isEditMode)
    );
  }

  private checkForUpdateOnEditMode() {
    if (this.widgetController.getParsingMode() === ManageModeEnum.Edit) {
      const groupToUpdate = df.findNodes(
        this.fieldset.defaultGroupForAdd,
        (node) => node.disabledOnEdit == true
      );
      groupToUpdate.forEach((node: any) => {
        delete node.disabledOnEdit;
      });
    }
  }
  private addGroupId(index: number, groupId?: string) {
    const newFormGroup = this.formArrayRef?.at(index) as UntypedFormGroup;

    const groupIdTarget = groupId ?? Guid.create().toString();
    newFormGroup.addControl('id', new UntypedFormControl(groupIdTarget));
    this.fieldset.groups[index].id = groupIdTarget;

    this.formArrayLength = this.formArrayRef?.length ?? this.formArrayLength;
  }

  private restoreGroupIds() {
    this.fieldset.groups.forEach((group: any, groupIndex: number) => {
      const groupId = group.id || group.at(-1).groupId;
      if (
        groupId &&
        this.widgetController.getParsingMode() === ManageModeEnum.Edit
      ) {
        this.addGroupId(groupIndex, groupId);
      } else {
        this.addGroupId(groupIndex);
      }
    });
  }

  private checkLimitErrors() {
    if (this.maxElements && this.maxElements < this.fieldset?.groups.length) {
      const diff = this.fieldset?.groups.length - this.maxElements;
      for (
        let index = this.fieldset?.groups.length - 1;
        index > diff;
        index--
      ) {
        this.formArrayRef?.removeAt(index);
        this.fieldset.groups.splice(index, 1);
      }

      this.formArrayRef?.setErrors({maxElements: this.maxElements});
      this.toastService.showToast(
        `${this.translocoService.translate(
          this.fieldset?.extra?.maxElementsErrorMsg,
          {max: this.maxElements}
        )}`,
        ToastLevelEnum.Warn
      );
    }
  }
}
