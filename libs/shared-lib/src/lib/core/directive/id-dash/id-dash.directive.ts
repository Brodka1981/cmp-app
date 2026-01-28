import {Directive, ElementRef, Input, OnChanges, inject} from '@angular/core';

@Directive({selector: '[aruIdDash]'})
export class IdDashDirective implements OnChanges {
  private element = inject(ElementRef);

  @Input('aruIdDash') id!: string;
  ngOnChanges() {
    const regex = /(.{4})(?!$)/g;
    this.element.nativeElement.textContent = this.id.replace(regex, '$1-');
  }
}
