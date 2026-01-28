import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  HostListener,
  Input,
  Output
} from '@angular/core';

@Component({
  selector: 'aru-button-custom',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ButtonComponent {
  @Input() morningstar = false;
  @Input() class: any;
  @Input() type: any;
  @Input() label: any;
  @Input() disabled: any;
  @Input() style: any;
  @Input() srcIcon: any;
  @Input() styleIcon: any;
  @Output() clickEvent = new EventEmitter();

  //Morningstar
  @Input() id = '';
  @Input() isActive = false;
  @Input() disabledM = false;
  @Input() size = 'md';
  @Input() contentStart: any;
  @Input() contentEnd: any;
  @Input() typeM = 'button';
  @Input() text = '';
  @Input() subText = '';
  @Input() kind = 'solid';
  @Input() skin = 'primary';
  @Input() subTextColor = '';
  @Input() isLink = false;
  @Input() isLinkUnderline = false;
  @Input() href: any;
  @Input() payload: any;
  @Input() tooltipText: string = '';
  @Input() hasMaxWidth = true;
  @Output() handleClickEvent = new EventEmitter();
  @Output() handleClickSubmitEvent = new EventEmitter();
  @Output() handlMouseOver = new EventEmitter();
  @Output() handlMouseLeave = new EventEmitter();

  @HostListener('click', ['$event']) eventClick(event: any) {
    this.handleClickEvent.emit(event);
  }

  @HostListener('mouseover', ['$event']) mouseOver(event: any) {
    this.handlMouseOver.emit(event);
  }
  @HostListener('mouseleave', ['$event']) mouseLeave(event: any) {
    this.handlMouseLeave.emit(event);
  }

  @HostListener('submit', ['$event']) eventSubmit(event: any) {
    this.handleClickSubmitEvent.emit(event);
  }

  onClick() {
    this.clickEvent.emit();
  }
}
