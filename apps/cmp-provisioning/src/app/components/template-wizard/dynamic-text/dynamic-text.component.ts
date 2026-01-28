import {CommonModule} from '@angular/common';
import {Component, Input} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';

@Component({
  selector: 'aru-dynamic-text',
  standalone: true,
  imports: [CommonModule, TranslocoModule, SharedLibModule],
  templateUrl: './dynamic-text.component.html',
  styleUrls: ['./dynamic-text.component.scss']
})
export class DynamicTextComponent {
  @Input() index!: number;
  @Input() fieldset: any;
}
