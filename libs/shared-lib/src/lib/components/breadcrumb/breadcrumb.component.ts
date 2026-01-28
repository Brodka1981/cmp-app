import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  HostListener,
  Input,
  Output
} from '@angular/core';
import {RouterLink} from '@angular/router';
import {
  BreadcrumbComponent as BreadcrumbComponent_1,
  BreadcrumbItemComponent
} from '@coreui/angular';
import {TranslocoModule} from '@ngneat/transloco';

@Component({
  selector: 'aru-breadcrumb-custom',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss'],
  imports: [
    TranslocoModule,
    BreadcrumbComponent_1,
    BreadcrumbItemComponent,
    RouterLink
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class BreadcrumbComponent {
  @Input() items: any;
  @Input() morningstar = false;
  @Output() handleItemClick = new EventEmitter();

  @HostListener('aru-item-click', ['$event']) eventItemClick(event: any) {
    this.itemClick(event);
  }

  itemClick(event: any) {
    this.handleItemClick.emit(event);
  }
}
