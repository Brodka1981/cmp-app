import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';

@Component({
  selector: 'cmp-skeleton-group',
  templateUrl: './skeleton-group.component.html',
  styleUrls: ['./skeleton-group.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SkeletonGroupComponent {
  @Input() type: 'table' | 'text' | 'navbar' | 'list' = 'list';
  @Input() hasTitle: boolean = true;
  @Input() hasIcon: boolean = true;
  @Input() items: number = 4;
  @Input() hasToolbar: boolean = true;
  @Input() hasPagination: boolean = true;
  @Input() numberOfColumns: number = 4;
  @Input() numberOfRows: number = 4;
}
