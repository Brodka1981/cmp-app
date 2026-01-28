import {Component, Input, OnDestroy, OnInit, inject} from '@angular/core';
import {
  FormGroupDirective,
  UntypedFormControl,
  UntypedFormGroup,
  ValidatorFn
} from '@angular/forms';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {InputAttributes} from '../../../core/models/InputAttributes.model';

@Component({
  selector: 'aru-dynamic-password-label',
  templateUrl: './dynamic-password-label.component.html',
  standalone: false
})
export class DynamicPasswordLabelComponent implements OnInit, OnDestroy {
  private widgetController = inject(WidgetController);
  private parentForm = inject(FormGroupDirective);

  @Input() attributes: any;
  @Input() index!: number;
  @Input() fieldset: any;

  fieldControl!: UntypedFormControl;
  formGroupRef!: UntypedFormGroup;
  inputValue: any;

  ngOnInit() {
    this.inputValue = this.attributes;
    this.initForm();
    // this.fieldControl = this.formGroupRef.get(
    //   this.attributes.key
    // ) as UntypedFormControl;

    this.widgetController.checkDisabled(this.attributes);

    this.fieldControl?.statusChanges.subscribe(() => {});

    this.fieldControl?.valueChanges.subscribe(() => {});
  }

  ngOnDestroy() {
    this.formGroupRef.removeControl(this.attributes.key);
  }

  initForm() {
    if (this.parentForm?.form) {
      if (!this.parentForm.form.controls[this.index]) {
        this.formGroupRef = new UntypedFormGroup({});
        this.registerPasswordLabelValidator(this.attributes, this.formGroupRef);

        this.parentForm.form.addControl(`${this.index}`, this.formGroupRef);
      }
      this.formGroupRef = this.parentForm.form.controls[
        this.index
      ] as UntypedFormGroup;
    }
  }
  registerPasswordLabelValidator(
    field: InputAttributes,
    newFormGroup: UntypedFormGroup
  ) {
    {
      const validators: ValidatorFn[] = [];
      if (field.input.key != null) {
        if (this.parentForm.form.controls[this.index]) {
          const alreadyExistFromGroup = this.parentForm.form.controls[
            this.index
          ] as UntypedFormGroup;
          this.registerPasswordLabelControl(
            alreadyExistFromGroup,
            field,
            validators
          );
        } else {
          this.registerPasswordLabelControl(newFormGroup, field, validators);
        }
      }
    }
  }
  private registerPasswordLabelControl(
    formGroup: UntypedFormGroup,
    field: InputAttributes,
    validators: ValidatorFn[]
  ) {
    formGroup.registerControl(
      field.input.key,
      new UntypedFormControl('', validators)
    );
  }

  checkInputIsValid() {
    return (
      this.fieldControl.value &&
      this.fieldControl.valid &&
      this.fieldControl.dirty
    );
  }
  checkInputIsInvalid() {
    return (
      !this.fieldControl.pending &&
      !this.fieldControl.valid &&
      this.fieldControl.dirty &&
      this.fieldControl.touched
    );
  }
}
