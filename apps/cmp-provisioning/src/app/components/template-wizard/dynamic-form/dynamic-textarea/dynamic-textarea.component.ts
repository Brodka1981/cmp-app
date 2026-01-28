import {Component, Input, OnDestroy, OnInit, inject} from '@angular/core';
import {UntypedFormControl, UntypedFormGroup} from '@angular/forms';
import {WidgetController} from '../../../../controllers/widget-controller/widget.controller';

@Component({
  selector: 'aru-dynamic-textarea',
  templateUrl: './dynamic-textarea.component.html',
  styleUrls: ['./dynamic-textarea.component.scss'],
  standalone: false
})
export class DynamicTextareaComponent implements OnInit, OnDestroy {
  private widgetController = inject(WidgetController);

  @Input() index: number;
  @Input() attributes: any;
  @Input() formGroupRef!: UntypedFormGroup;
  @Input() context: string;
  fieldControl!: UntypedFormControl;
  errors: any | undefined = null;
  characterError = '';

  counter = 0;

  ngOnInit() {
    this.counter = this.attributes.maxLength || 0;
    this.fieldControl = this.formGroupRef.get(
      this.attributes.key
    ) as UntypedFormControl;
    this.widgetController.checkDisabled(this.attributes);

    this.fieldControl.statusChanges.subscribe(() => {
      this.errors = this.fieldControl?.errors;
    });

    this.fieldControl.valueChanges.subscribe(() => {
      this.errors = this.fieldControl.errors;
    });
  }

  ngOnDestroy() {
    this.formGroupRef.removeControl(this.attributes.key);
  }

  trimValue(event: any) {
    const value = event.target.value;
    if (/./.test(event.key) && event.keyCode != 9) {
      //exclude tab
      this.fieldControl.markAsPending();
      this.errors = null;
    }
    if (
      (!value && event.keyCode === 32) ||
      (/\s+$/.test(value) && event.keyCode === 32) ||
      event.keyCode == 13
      // space and enter
    ) {
      event.preventDefault();
    }
  }

  updateCounter(event: any) {
    const value = event.target.__inputValue;
    this.counter = this.attributes.maxLength - value.length;
  }

  private removeNewlines(event: any) {
    let str = event.target?.value;
    if (str) {
      str = str.replace(/\s{2,}/g, ' ');
      str = str.replace(/\t/g, ' ');
      str = str.toString().replace(/(\r\n|\n|\r)/g, '');
      this.fieldControl.setValue(str);
      event.preventDefault();
    }
  }

  checkInputIsValid() {
    return (
      this.fieldControl.value !== '' &&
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

  updateOnBlur(event: any) {
    this.removeNewlines(event);
    if (this.fieldControl.pending) {
      this.fieldControl.updateValueAndValidity();
    }
  }
}
