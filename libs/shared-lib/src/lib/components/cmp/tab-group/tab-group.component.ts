import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewEncapsulation
} from '@angular/core';
import {TabMenu} from '../../../models/tab.models';
@Component({
  selector: 'cmp-tab-group',
  templateUrl: './tab-group.component.html',
  styleUrls: ['./tab-group.component.scss'],
  encapsulation: ViewEncapsulation.None,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

// More info:
// https://storybook.devops.aruba.it/?path=/docs/elements-navigation-tab-group--api
export class CmpTabGroupComponent implements OnChanges {
  @Input() variant?: string = 'line';
  @Input() placement?: string = 'top';
  @Input() tabs: TabMenu[] = [];
  @Input() activeTab: string;
  @Output() onTabChange = new EventEmitter<string>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['activeTab']) {
      this.tabs = this.tabs.map((t) => {
        if (t.body === this.activeTab) {
          return {...t, isActive: true, disabled: t.disabled};
        } else {
          return {...t, isActive: false, disabled: t.disabled};
        }
      });
    }
  }

  onChange(e: any) {
    this.activeTab = this.tabs.find((t) => t.isActive === true)?.body || '';
    this.onTabChange.emit(this.activeTab);
  }
}
