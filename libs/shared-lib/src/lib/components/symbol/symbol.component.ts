import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';

@Component({
  selector: 'aru-symbol-custom',
  templateUrl: './symbol.component.html',
  styleUrls: ['./symbol.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SymbolComponent {
  @Input() symbol: string = '';
  @Input() color: string = '';
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' = 'md';
  @Input() sprite: string = 'symbols';
}
