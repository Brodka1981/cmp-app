import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  Renderer2,
  inject
} from '@angular/core';

@Directive({ selector: '[aruEqualizerWH]' })
export class EqualizerWHDirective implements AfterViewInit, OnDestroy {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  @Input() classRef: string;
  @Input() styleRef: string;
  @Input() sizeRef: 'width' | 'height' = 'height';

  private observer: MutationObserver;

  ngAfterViewInit(): void {
    this.equalize();

    this.observer = new MutationObserver(() => {
      this.equalize();
    });

    this.observer.observe(this.el.nativeElement, {
      childList: true,
      subtree: true
    });
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private equalize(): void {
    const el = this.el.nativeElement as HTMLElement;
    const targetElements = el.querySelectorAll(`.${this.classRef}`);

    let maxDim = 0;
    targetElements.forEach((el) => {
      let contentDim: number;
      switch (this.sizeRef) {
        case 'width':
          contentDim = el.getBoundingClientRect().width;
          break;
        case 'height':
        default:
          contentDim = el.getBoundingClientRect().height;
          break;
      }
      maxDim = Math.max(maxDim, contentDim);
    });

    targetElements.forEach((el) => {
      /* Se non viene definito uno specifico style da applicare */
      /* o se non viene specificata la sizeRef, il valore di default è 'height' */
      this.renderer.setStyle(el, this.styleRef ?? this.sizeRef, maxDim + 'px');
    });
  }
}
