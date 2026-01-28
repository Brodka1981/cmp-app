import {NgTemplateOutlet} from '@angular/common';
import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';

@Component({
  selector: 'cmp-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss'],
  imports: [NgTemplateOutlet],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CarouselComponent {
  @Input() slideCount: boolean = false;
  @Input() loop: boolean = false;
  @Input() slidesPerView: number = 1;
  @Input() skin: string = 'dark';
  @Input() navigationOutside: boolean = false;
  @Input() autoplay: boolean = false;
  @Input() spaceBetween: number = 0;
  @Input() hideNavigation: boolean = false;
  @Input() hidePagination: boolean = false;
  @Input() paginationOutside: boolean = false;
  @Input() breakpoints: any = {
    // '2xl': {
    //   slidesPerView: 4
    // },
    // xl: {
    //   slidesPerView: 3
    // },
    // lg: {
    //   slidesPerView: 3
    // },
    // md: {
    //   slidesPerView: 2
    // },
    sm: {
      slidesPerView: 1
    }
  };
  @Input() childTemplate: any;
}
