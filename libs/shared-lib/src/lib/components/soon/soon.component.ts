import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {AlertComponent} from '../alert/alert.component';
import {CardComponent} from '../card/card.component';
import {SectionHeaderComponent} from '../section-header/section-header.component';

@Component({
  selector: 'aru-soon-custom',
  templateUrl: './soon.component.html',
  styleUrls: ['./soon.component.scss'],
  imports: [
    TranslocoModule,
    SectionHeaderComponent,
    AlertComponent,
    CardComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SoonComponent {
  @Input() title: any;
  @Input() badge: any;
  @Input() description: any;
  @Input() bodyTitle: any;
  @Input() bodyDescription: any;
}
