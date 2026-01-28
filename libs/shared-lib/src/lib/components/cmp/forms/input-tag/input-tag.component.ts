import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  forwardRef,
  Host,
  Input,
  Optional,
  Output,
  SkipSelf,
  ViewEncapsulation
} from '@angular/core';
import {ControlContainer, FormsModule, NG_VALUE_ACCESSOR} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {TagInputModule} from 'ngx-chips';
import {TranslocoErrorPipe} from '../../../../core/pipe/transloco-error.pipe';
import {LanguagesService} from '../../../../services/languages/languages.service';
import {BaseInputComponent} from '../base-input-components';
import {CmpInputWrapComponent} from '../input-wrap/input-wrap.component';

@Component({
  selector: 'cmp-input-tag',
  templateUrl: './input-tag.component.html',
  styleUrls: ['./input-tag.component.scss'],
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpInputTagComponent),
      multi: true
    }
  ],
  imports: [
    CmpInputWrapComponent,
    TranslocoModule,
    TagInputModule,
    FormsModule,
    RxReactiveFormsModule,
    TranslocoErrorPipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpInputTagComponent extends BaseInputComponent<
  string[],
  string[]
> {
  @Input() separatorKeyCodes: number[] = [32];
  @Input() maxItems: number = Number.MAX_SAFE_INTEGER;
  @Input() secondaryPlaceholder?: string;
  @Input() footer?: string;
  @Input() maxLength?: number;
  @Input() beValidating: boolean = false;

  @Output() onAdd: EventEmitter<string> = new EventEmitter<string>();
  @Output() onRemove: EventEmitter<string> = new EventEmitter<string>();
  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
  }

  protected override toInternalFormat(value: string[]): string[] {
    return value || [];
  }

  protected override toExternalFormat(value: string[]): string[] {
    return value || [];
  }

  handleKeyDown(keyBoardEvent: KeyboardEvent, input: any) {
    if (this.errors) {
      keyBoardEvent.preventDefault();
      return false;
    }
    if ((this.value || []).length >= this.maxItems) {
      keyBoardEvent.preventDefault();
      return false;
    }
    if (this.maxLength && input.value.length >= this.maxLength) {
      switch (keyBoardEvent.keyCode) {
        case 8: // backCancel
        case 37: // 37 to 40 - Arrow key
        case 38:
        case 39:
        case 40:
        case 46: //cancel
          break;
        default:
          return false;
      }
    }

    return input.value;
  }
  onAddTag(input: any) {
    this.onAdd.emit(input);
  }
  onRemoveTag(input: any) {
    this.onRemove.emit(input);
  }
}
