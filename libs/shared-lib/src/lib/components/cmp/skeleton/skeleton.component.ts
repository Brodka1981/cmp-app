import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';

@Component({
  selector: 'cmp-skeleton',
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SkeletonComponent {
  @Input() borderRadius:
    | 'none'
    | '2xs'
    | 'xs'
    | 'sm'
    | 'md'
    | 'round'
    | 'pill' = '2xs';
  @Input() shape: 'circle' | 'square' | 'rectangle' = 'rectangle';
  @Input() width: string;
  @Input() height: string;
}
