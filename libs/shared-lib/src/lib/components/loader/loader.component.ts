import {NgClass} from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  Input,
  ViewEncapsulation
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {AruCmpTextComponent} from '../cmp/text/text.component';

@Component({
  selector: 'aru-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [TranslocoModule, NgClass, AruCmpTextComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LoaderComponent {
  @Input() message = '';
  @Input() description = '';
  loadingText = 'SHELL_FILE.LOADING';
}
