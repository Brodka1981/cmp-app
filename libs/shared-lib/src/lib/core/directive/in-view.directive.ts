import {
  AfterViewInit,
  Directive,
  HostListener,
  TemplateRef,
  ViewContainerRef,
  inject
} from '@angular/core';

@Directive({ selector: '[inView]' })
export class InView implements AfterViewInit {
  private vcRef = inject(ViewContainerRef);
  private tplRef = inject<TemplateRef<any>>(TemplateRef);

  alreadyRendered: boolean | undefined; // cheking if visible already

  @HostListener('window:resize', ['$event']) onResize(event: any) {
    this.alreadyRendered = false;
  }

  ngAfterViewInit() {
    const commentEl = this.vcRef.element.nativeElement; // template
    const elToObserve = commentEl.parentElement;
    this.setMinWidthHeight(elToObserve);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          this.renderContents(entry.isIntersecting);
        });
      },
      {threshold: [0, 0.1, 0.9, 1]}
    );
    observer.observe(elToObserve);
  }

  renderContents(isInView: any) {
    if (isInView && !this.alreadyRendered) {
      this.vcRef.clear();
      this.vcRef.createEmbeddedView(this.tplRef);
      this.alreadyRendered = true;
    }
  }

  setMinWidthHeight(el: any) {
    // prevent issue being visible all together
    const style = window.getComputedStyle(el);
    const [width, height] = [parseInt(style.width), parseInt(style.height)];
    !width && (el.style.minWidth = '0px');
    !height && (el.style.minHeight = '0px');
  }
}
