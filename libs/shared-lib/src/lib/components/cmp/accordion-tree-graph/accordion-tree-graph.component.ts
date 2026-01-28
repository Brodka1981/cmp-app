import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewEncapsulation
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {NgClass} from '@angular/common';
import {CmpAccordionComponent} from '../accordion/accordion.component';
import {SymbolComponent} from '../../symbol/symbol.component';
@Component({
  selector: 'cmp-accordion-tree-graph',
  templateUrl: './accordion-tree-graph.component.html',
  styleUrls: ['./accordion-tree-graph.component.scss'],
  encapsulation: ViewEncapsulation.None,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [TranslocoModule, NgClass, CmpAccordionComponent, SymbolComponent]
})

// More info:
// https://storybook.devops.aruba.it/?path=/docs/elements-navigation-accordion--api
export class CmpAccordionTreeGraphComponent {
  @Input() accordionList: any;
  @Input() noContentMessage: string = '';
  @Input() symbol: string = 'orders';
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' = 'md';
  @Output() onAccordionOpen = new EventEmitter();
  @Output() onAccordionClose = new EventEmitter();

  onOpen() {
    this.onAccordionOpen.emit();
  }

  onClose() {
    this.onAccordionClose.emit();
  }
}
