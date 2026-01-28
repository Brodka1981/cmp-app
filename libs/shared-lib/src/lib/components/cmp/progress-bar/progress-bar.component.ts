import {Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {skin} from '../../../models/skin.models';

@Component({
  selector: 'aru-progress-bar',
  templateUrl: './progress-bar.component.html',
  styleUrls: ['./progress-bar.component.scss'],
  imports: [TranslocoModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProgressBarComponent implements OnInit {
  @Input() set skin(value: skin) {
    this._skin = value ? value : 'accent';
  }
  _skin: skin = 'accent';

  @Input() set headerAlignment(value: 'start' | 'center' | 'end') {
    this._headerAlignment = value ? value : 'start';
  }
  _headerAlignment: 'start' | 'center' | 'end' = 'start';

  show: boolean = true;
  @Input() progress: number = 50;
  @Input() hasLabel?: boolean = false;
  @Input() condition?: string;
  @Input() indeterminate?: boolean = false;
  @Input() hasFooter?: boolean = false;
  @Input() hasFooterPercentage?: boolean = false;
  @Input() footerAlignment?: 'start' | 'center' | 'end' = 'end';
  @Input() footerPercentageAlignment?: 'start' | 'center' | 'end' = 'end';
  @Input() title? = '';
  ngOnInit(): void {
    this.verifyVisibility();
  }
  verifyVisibility() {
    if (this.condition) {
      let conditionArray = this.condition.split(' ');
      eval(this.progress + conditionArray[0] + conditionArray[1])
        ? (this.show = true)
        : (this.show = false);
    }
  }
}
