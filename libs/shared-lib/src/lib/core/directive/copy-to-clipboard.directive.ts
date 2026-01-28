import {Directive, ElementRef, Input, inject} from '@angular/core';

@Directive({
    selector: '[aruCopyToClipboard]',
    host: {
        '(click)': 'copyToClipboard()'
    }
})
export class CopyToClipboardDirective {
  private el = inject(ElementRef);

  @Input() aruCopyToClipboard: string;

  copyToClipboard() {
    if (this.aruCopyToClipboard) {
      // const textarea = document.createElement('textarea');
      // textarea.value = this.aruCopyToClipboard;
      // document.body.appendChild(textarea);
      // textarea.select();
      // document.execCommand('copy');
      // document.body.removeChild(textarea);
      navigator.clipboard.writeText(this.aruCopyToClipboard);
    }
  }
}
