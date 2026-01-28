import {
  AfterViewInit,
  Component,
  Input,
  OnInit,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {
  AbstractControl,
  ControlContainer,
  FormArray,
  FormControl,
  FormGroup,
  FormGroupDirective,
  UntypedFormArray,
  UntypedFormGroup,
  Validators
} from '@angular/forms';
import {Subscription} from 'rxjs';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {ManageModeEnum} from '../../../core/enums/mange-mode-enum';
import {WidgetConfigAction} from '../../../core/enums/widget-config-action.enum';
import {WidgetUpdatePayload} from '../../../core/models/widgets.model';
@Component({
  selector: 'aru-dynamic-toggle-content',
  templateUrl: './dynamic-toggle-content.component.html',
  styleUrls: ['./dynamic-toggle-content.component.scss'],
  encapsulation: ViewEncapsulation.None,
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  standalone: false
})
export class DynamicToggleContentComponent implements OnInit, AfterViewInit {
  private parentForm = inject(FormGroupDirective);
  private manageController = inject(ManageController);
  private widgetController = inject(WidgetController);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() formArray: UntypedFormArray | null = null;
  @Input() context: string;

  currentForm: UntypedFormGroup | null = null;
  parentformRef!: UntypedFormGroup;
  contentChangeSubscription?: Subscription;
  show = false;
  showDashboard = true;
  newEdit = false;
  confirmDisabled = true;
  confirmEdit = false;
  confirmPlaceholder = '';
  editControl!: FormControl;
  updateSubscription!: Subscription;

  ngOnInit() {
    if (this.fieldset.contentKey) {
      this.initCurrentFormGroup();
      if (this.fieldset?.observe) this.updateToggleContentDataHandler();
      if (this.widgetController.getParsingMode() === ManageModeEnum.Edit) {
        this.fieldset.toggleBtn.visible = false;
      }
    }
  }

  ngAfterViewInit() {
    if (
      this.widgetController.getParsingMode() === ManageModeEnum.Edit &&
      this.fieldset.edited === true
    ) {
      this.fieldset.toggleBtn.visible = false;
      this.show = true;
      this.showDashboard = false;
    }

    if (this.widgetController.getParsingMode() !== ManageModeEnum.Create) {
      this.checkObserveConfig(this.fieldset.observe, true);

      if (this.fieldset.edited) {
        this.confirmEditContent(
          this.fieldset?.editableContentBtns?.confirm?.callBack,
          false
        );
      } else {
        this.undoEditContent(
          this.fieldset?.editableContentBtns?.undo?.callBack
        );
      }
    }
  }

  private initCurrentFormGroup() {
    this.parentformRef = this.parentForm.form.controls[
      this.index
    ] as UntypedFormGroup;

    if (!this.parentformRef) {
      this.parentForm.form.addControl(
        `${this.index}`,
        new UntypedFormGroup({})
      );
      this.parentformRef = this.parentForm.form.controls[
        this.index
      ] as UntypedFormGroup;
    }

    this.parentformRef.addControl(
      this.fieldset.contentKey,
      new UntypedFormGroup({})
    );

    this.currentForm = this.parentForm.form.get(
      `${this.index}.${this.fieldset.contentKey}`
    ) as UntypedFormGroup;

    this.currentForm.addControl(
      'edited',
      new FormControl(false, {nonNullable: true})
    );
    this.editControl = this.currentForm.get('edited') as FormControl;

    this.confirmPlaceholder = `${this.fieldset.contentKey}Confirmed`;
  }

  private updateToggleContentDataHandler() {
    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateToggleContent.bind(this),
          payload
        );
      }
    );
  }

  private updateToggleContent(payload: WidgetUpdatePayload) {
    if (Array.isArray(this.fieldset?.observe)) {
      let observe = null;
      observe = this.fieldset?.observe.find(
        (o: any) => o.observeKey === payload.key
      );

      if (observe) {
        this.verifyObservedCallback(
          observe.observeKey,
          payload.value as any,
          observe.observeCallback
        );
      }
    } else if (payload.key === this.fieldset?.observe) {
      this.verifyObservedCallback(
        this.fieldset.observe,
        payload.value as any,
        this.fieldset.observeCallback
      );
    }
  }

  private checkFormToEnableConfirmBtn() {
    if (this.currentForm?.controls) {
      let values: any[] = [];
      Object.keys(this.currentForm.controls).forEach((key) => {
        const checkResult = this.checkEmptyValues(
          this.currentForm?.controls[key]
        );
        if (Array.isArray(checkResult)) {
          values = [...values, ...checkResult];
        } else {
          values = [...values, checkResult];
        }
      });

      if (values.includes(true)) {
        this.confirmDisabled = !this.currentForm?.valid;
      } else {
        this.confirmDisabled = true;
      }
    }
    return this.confirmDisabled;
  }

  private checkEmptyValues(formItem: AbstractControl | undefined): any {
    if (formItem instanceof FormArray) {
      const values: boolean[] = [];
      formItem.controls?.forEach((arrayItem) => {
        const findResult = this.checkEmptyValues(arrayItem);
        values.push(findResult);
      });

      return values;
    }

    if (formItem instanceof FormGroup) {
      const values: boolean[] = [];
      Object.keys(formItem.controls).forEach((key) => {
        const findResult = this.checkEmptyValues(formItem.controls[key]);
        values.push(findResult);
      });
      return values;
    }

    if (formItem instanceof FormControl) {
      const value = formItem.getRawValue();
      if (value && `${value}`.length > 0) {
        return true;
      }
      return false;
    }
  }

  private reset() {
    this.show = false;
    this.newEdit = false;
    if (this.parentformRef.controls[this.confirmPlaceholder]) {
      this.parentformRef.removeControl(this.confirmPlaceholder);
    }
    this.contentChangeSubscription?.unsubscribe();
  }

  private checkObserveConfig(observeConfig: any, init = false) {
    if (observeConfig) {
      if (Array.isArray(observeConfig)) {
        observeConfig.forEach((o) => {
          this.verifyObservedCallback(
            o.observeKey,
            null,
            o.observeCallback,
            init
          );
        });
      } else {
        this.verifyObservedCallback(
          observeConfig.observe ?? this.fieldset.observe,
          null,
          observeConfig.observeCallback ?? this.fieldset.observeCallback,
          init
        );
      }
    }
  }

  private async verifyObservedCallback(
    observedKey: any,
    observedValue?: any,
    callbackData?: any,
    init = false
  ) {
    if (init || observedValue === null)
      observedValue = await this.widgetController.getObservedValue(
        observedValue,
        observedKey,
        this.index
      );

    if (callbackData && callbackData.if && observedValue !== null) {
      let callBackActions = null;
      if (callbackData.if === observedValue) {
        callBackActions = callbackData.then;
      } else if (callbackData.elseIf) {
        this.checkObserveConfig(callbackData.elseIf);
      } else {
        callBackActions = callbackData.else;
      }
      callBackActions?.forEach((action: any) => {
        this.execObservedCallback(action);
      });
    }
  }

  private execObservedCallback(callBackAction: any) {
    switch (callBackAction) {
      case WidgetConfigAction.Hide:
        /* TO DO - Check on accordion summary for child inputs field */
        this.fieldset.visible = false;
        this.undoEditContent(
          this.fieldset?.editableContentBtns?.undo?.callBack
        );
        break;
      case WidgetConfigAction.Show:
        this.fieldset.visible = true;
        break;
      default:
        break;
    }
  }

  showContent() {
    this.show = true;
    this.confirmDisabled = true;

    this.contentChangeSubscription = this.currentForm?.valueChanges.subscribe(
      () => {
        if (this.show) {
          this.checkFormToEnableConfirmBtn();

          if (this.newEdit === false) {
            this.newEdit = true;
            this.parentformRef.addControl(
              this.confirmPlaceholder,
              new FormControl(false, Validators.requiredTrue)
            );
          }
        }
      }
    );
  }

  confirmEditContent(callback?: any, reset = true) {
    if (callback && callback.updateDesription) {
      this.fieldset.description = callback.updateDesription;
      this.confirmEdit = true;
      this.editControl.setValue(this.confirmEdit);
    }
    if (reset) this.reset();
  }

  undoEditContent(callback?: any) {
    if (callback && callback.updateDesription) {
      this.fieldset.description = callback.updateDesription;
      this.confirmEdit = false;
    }

    this.reset();
    this.newEdit = false;
    this.currentForm?.reset();
  }
}
