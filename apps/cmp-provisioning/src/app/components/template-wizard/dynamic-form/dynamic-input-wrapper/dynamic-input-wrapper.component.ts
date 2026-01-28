import {Component, EventEmitter, Input, Output} from '@angular/core';
import {ControlContainer, FormGroupDirective} from '@angular/forms';

@Component({
  selector: 'aru-dynamic-input-wrapper',
  templateUrl: './dynamic-input-wrapper.component.html',
  styleUrls: ['./dynamic-input-wrapper.component.scss'],
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  standalone: false
})
export class DynamicInputWrapperComponent {
  @Input() inputAttributes: any;
  @Input() index: any;
  @Input() formRef?: any;
  @Input() context: string;

  @Output() outputEvent = new EventEmitter();

  checkVisibility(inputAttributes: any) {
    return inputAttributes.input.hidden ?? !inputAttributes.visible;
  }

  handleFieldOutput(data: any): void {
    this.outputEvent.emit(data);
  }
}
