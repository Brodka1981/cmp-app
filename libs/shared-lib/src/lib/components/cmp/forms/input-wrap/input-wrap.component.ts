import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';
import {
  AruInputState,
  FormError
} from 'libs/shared-lib/src/lib/models/components.models';
@Component({
  selector: 'cmp-input-wrap',
  templateUrl: './input-wrap.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpInputWrapComponent {
  @Input() header?: string;
  @Input() footer?: string;
  @Input() errorMessage: FormError[] | null = null;
  @Input() state: AruInputState = 'default';
  @Input() marginBottom?: number = 3;
}
