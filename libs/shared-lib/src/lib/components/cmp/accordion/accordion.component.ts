import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation
} from '@angular/core';
@Component({
  selector: 'cmp-accordion',
  templateUrl: './accordion.component.html',
  styleUrls: ['./accordion.component.scss'],
  encapsulation: ViewEncapsulation.None,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

// More info:
// https://storybook.devops.aruba.it/?path=/docs/elements-navigation-accordion--api
export class CmpAccordionComponent {
  @Input() slot: string = '';
  @Input() isOpen: boolean = false;
  @Input() disabled: boolean = false;
  @Input() triggerPosition: string = 'right';
  @Input() isCardCollapse: boolean = true;
  @Input() isCollapse: boolean = false;
  @Input() hasContentEnd: boolean = false;
  @Output() onAccordionOpen = new EventEmitter();
  @Output() onAccordionClose = new EventEmitter();

  onOpen() {
    this.onAccordionOpen.emit();
  }

  onClose() {
    this.onAccordionClose.emit();
  }
}
