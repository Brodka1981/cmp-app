import {NgTemplateOutlet} from '@angular/common';
import {
  AfterViewInit,
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  ViewChild,
  inject
} from '@angular/core';

@Component({
  selector: 'aru-stickybar-custom',
  templateUrl: './stickybar-custom.component.html',
  styleUrls: ['./stickybar-custom.component.scss'],
  imports: [NgTemplateOutlet],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class StickybarCustomComponent implements AfterViewInit, OnDestroy {
  private zone = inject(NgZone);

  @Input() childTemplate: any;

  @ViewChild('sticky') sticky!: ElementRef;
  height = 0;

  resizeObserver!: ResizeObserver;

  ngAfterViewInit() {
    this.resizeObserver = new ResizeObserver(() => {
      this.zone.run(() => {
        this.height = this.sticky.nativeElement.offsetHeight;
      });
    });

    this.resizeObserver.observe(this.sticky.nativeElement);
  }

  ngOnDestroy() {
    this.resizeObserver.disconnect();
  }
}
