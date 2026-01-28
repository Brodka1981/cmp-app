import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  Output
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {BadgeCustomComponent} from '../badge/badge-custom.component';
import {ButtonComponent} from '../button/button.component';
import {NgStyle} from '@angular/common';

@Component({
  selector: 'aru-section-header',
  templateUrl: './section-header.component.html',
  styleUrls: ['./section-header.component.scss'],
  imports: [TranslocoModule, BadgeCustomComponent, ButtonComponent, NgStyle],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SectionHeaderComponent {
  @Input() title!: string;
  @Input() params!: any;
  @Input() actions!: any[];
  @Input() badge!: any;
  @Input() styles!: any;

  @Output() handleAction = new EventEmitter();

  emitAction(btn: any) {
    if (btn.href) window.open(btn.href, '_blank');
    if (btn.action) this.handleAction.emit(btn.action);
  }
}
