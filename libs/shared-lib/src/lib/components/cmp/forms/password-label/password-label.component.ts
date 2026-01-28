import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  forwardRef,
  Host,
  Input,
  Optional,
  Output,
  SkipSelf
} from '@angular/core';
import {ControlContainer, NG_VALUE_ACCESSOR} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {LanguagesService} from 'libs/shared-lib/src/lib/services/languages/languages.service';
import {CopyToClipboardDirective} from '../../../../core/directive/copy-to-clipboard.directive';
import {TranslocoObjectPipe} from '../../../../core/pipe/transloco-object.pipe';
import {ButtonComponent} from '../../../button/button.component';
import {BaseInputComponent} from '../base-input-components';

@Component({
  selector: 'cmp-password-label',
  templateUrl: './password-label.component.html',
  styles: [
    `
      .is-password {
        -webkit-text-security: disc !important;
      }
    `
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CmpPasswordLabelComponent),
      multi: true
    }
  ],
  imports: [
    ButtonComponent,
    CopyToClipboardDirective,
    TranslocoModule,
    TranslocoObjectPipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpPasswordLabelComponent extends BaseInputComponent<
  boolean | null,
  boolean | null
> {
  @Input() text: string = '';
  @Input() title: string = '';
  @Input() buttonLabel: string = '';
  @Input() hasCopyButton: boolean = true;
  @Input() showText: boolean = true;

  @Output() buttonPressed = new EventEmitter<any>();

  isHide: boolean = true;
  secretCopyButton = [
    {
      contentStart: {
        symbol: 'input-copy'
      },
      slot: 'test-slot',
      text: 'copia',
      skin: 'primary',
      callback: () => this.copyKey()
    }
  ];

  constructor(
    @Optional() @Host() @SkipSelf() controlContainer: ControlContainer,
    languagesService: LanguagesService
  ) {
    super(controlContainer, languagesService);
  }

  protected override toInternalFormat(value: boolean | null): boolean | null {
    if (!value) {
      value = false;
    }
    return value;
  }

  protected override toExternalFormat(value: boolean | null): boolean | null {
    return value;
  }

  setValue(event: any): void {
    this.value = true;
    this.onChange(this.value);
  }
  showHideLabel() {
    this.isHide = !this.isHide;
    this.value = true;
  }
  copyKey() {
    this.value = true;
  }

  emitButtonPressed() {
    const textContent = this.text;
    const blob = new Blob([textContent], {type: 'text/plain'});
    const link = document.createElement('a');
    link.download = '';
    link.href = window.URL.createObjectURL(blob);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    this.value = true;
    this.buttonPressed.emit(true);
  }
}
