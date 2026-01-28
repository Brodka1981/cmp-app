import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';

@Component({
  selector: 'aru-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss'],
  imports: [TranslocoModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DropdownComponent {
  @Input() data: any;
  @Output() handleAction = new EventEmitter();

  @ViewChild('content') contentRef: ElementRef | undefined;

  emitAction(action: any): void {
    this.handleAction.emit(action);
  }
}
