import {
  ComponentRef,
  Directive,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
  Type,
  ViewContainerRef,
  inject
} from '@angular/core';
import {UntypedFormGroup} from '@angular/forms';
import {DynamicCheckboxComponent} from '../../../components/template-wizard/dynamic-form/dynamic-checkbox/dynamic-checkbox.component';
import {DynamicInputComponent} from '../../../components/template-wizard/dynamic-form/dynamic-input/dynamic-input.component';
import {DynamicLookupComponent} from '../../../components/template-wizard/dynamic-form/dynamic-lookup/dynamic-lookup.component';
import {DynamicNumberComponent} from '../../../components/template-wizard/dynamic-form/dynamic-number/dynamic-number.component';
import {DynamicPasswordComponent} from '../../../components/template-wizard/dynamic-form/dynamic-password/dynamic-password.component';
import {DynamicRadioComponent} from '../../../components/template-wizard/dynamic-form/dynamic-radio/dynamic-radio.component';
import {DynamicSelectComponent} from '../../../components/template-wizard/dynamic-form/dynamic-select/dynamic-select.component';
import {DynamicTagComponent} from '../../../components/template-wizard/dynamic-form/dynamic-tag/dynamic-tag.component';
import {DynamicTextareaComponent} from '../../../components/template-wizard/dynamic-form/dynamic-textarea/dynamic-textarea.component';
import {DynamicToggleComponent} from '../../../components/template-wizard/dynamic-form/dynamic-toggle/dynamic-toggle.component';
import {DynamicPasswordLabelComponent} from '../../../components/template-wizard/dynamic-password-label/dynamic-password-label.component';
import {DynamicInputTypeEnum} from '../../enums/dynamic-input-type.enum';
import {DynamicCalendarComponent} from '../../../components/template-wizard/dynamic-form/dynamic-calendar/dynamic-calendar.component';
import { DynamicTimePickerComponent } from '../../../components/template-wizard/dynamic-time-picker/dynamic-time-picker.component';

@Directive({
  selector: '[aruFormFieldHost]'
})
export class FormFieldHostDirective implements OnInit {
  readonly formFieldsComponents = {
    [DynamicInputTypeEnum.Checkbox]: DynamicCheckboxComponent,
    [DynamicInputTypeEnum.Number]: DynamicNumberComponent,
    [DynamicInputTypeEnum.Password]: DynamicPasswordComponent,
    [DynamicInputTypeEnum.Radio]: DynamicRadioComponent,
    [DynamicInputTypeEnum.Select]: DynamicSelectComponent,
    [DynamicInputTypeEnum.Tag]: DynamicTagComponent,
    [DynamicInputTypeEnum.TextArea]: DynamicTextareaComponent,
    [DynamicInputTypeEnum.Text]: DynamicInputComponent,
    [DynamicInputTypeEnum.Toggle]: DynamicToggleComponent,
    [DynamicInputTypeEnum.PasswordLabel]: DynamicPasswordLabelComponent,
    [DynamicInputTypeEnum.LookUp]: DynamicLookupComponent,
    [DynamicInputTypeEnum.Calendar]: DynamicCalendarComponent,
    [DynamicInputTypeEnum.Time]: DynamicTimePickerComponent
  };

  @Input() index?: number;
  @Input() formGroupRef?: UntypedFormGroup;
  @Input() attributes!: any;
  @Input() context: string;
  @Output() fieldOutput = new EventEmitter();
  componentsRef: ComponentRef<any>[] = [];
  private fieldComponent: Type<any> | undefined = undefined;

  private viewContainerRef = inject(ViewContainerRef);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['index']) {
      this.componentsRef.forEach((component: ComponentRef<any>) => {
        component.instance.index = changes['index'].currentValue;
      });
    }
    if (changes['context']) {
      this.componentsRef.forEach((component: ComponentRef<any>) => {
        component.instance.context = changes['context'].currentValue;
      });
    }
  }
  ngOnInit() {
    this.fieldComponent =
      this.formFieldsComponents[this.attributes.type as DynamicInputTypeEnum];

    if (this.fieldComponent) {
      const dynamicField = this.viewContainerRef.createComponent(
        this.fieldComponent
      );
      dynamicField.instance.index = this.index;
      dynamicField.instance.formGroupRef = this.formGroupRef;
      dynamicField.instance.attributes = this.attributes;
      dynamicField.instance.context = this.context;

      this.componentsRef.push(dynamicField);

      if (dynamicField.instance.outputEvent) {
        dynamicField.instance.outputEvent.subscribe((val: any) =>
          this.fieldOutput.emit(val)
        );
      }
    }
  }
}
