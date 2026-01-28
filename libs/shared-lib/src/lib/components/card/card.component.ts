import {NgTemplateOutlet} from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  SimpleChanges
} from '@angular/core';
import {PageModel} from '../../core/models/page.model';

@Component({
  selector: 'aru-card-custom',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
  imports: [NgTemplateOutlet],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CardComponent implements OnChanges {
  @Input() hasSymbol = '';
  @Input() header = '';
  @Input() hasInfo = ''; // more
  @Input() body = true;
  @Input() bodyDescription = '';
  @Input() hasFooter = true;
  @Input() hasSeparator = true;
  @Input() transparent = false;
  @Input() buttons: any;
  @Input() childTemplate: any;
  @Input() pagination: any;
  @Input() style: string = '';
  @Output() handleSubmitButton = new EventEmitter();
  @Output() handleInfoClick = new EventEmitter();
  @Output() handleNextPag = new EventEmitter();
  @Output() handlePrevPag = new EventEmitter();
  btnTemp: any;
  page: any;

  @HostListener('submit', ['$event']) handleEventSubmitButton(event: any) {
    this.handleSubmit(event);
  }

  @HostListener('infoClick', ['$event']) handleEventInfoClick(event: any) {
    this.handleInfoClick.emit(event);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['buttons']) {
      this.btnTemp = this.buttons || [];
      if (this.page) {
        this.setButtons(this.page?.currentValue?.page);
      }
    }
    if (changes['pagination']) {
      this.page = changes['pagination'];
      this.setButtons(changes['pagination'].currentValue?.page);
    }
  }

  setButtons(page: PageModel) {
    this.btnTemp = [];
    if (page) {
      this.btnTemp = this.buttons;
      if (page.totalElements >= 3) {
        this.btnTemp = [
          {
            id: 'prev',
            text: ``,
            skin: 'primary',
            hasBackground: true,
            kind: 'ghost',
            openPath: '',
            contentEnd: {
              symbol: 'arrow-previous',
              color: 'neutral'
            },
            disabled: page.pageNumber === 0
          },
          {
            id: 'next',
            text: ``,
            skin: 'primary',
            hasBackground: true,
            kind: 'ghost',
            openPath: '',
            contentEnd: {
              symbol: 'arrow-next',
              color: 'neutral'
            },
            disabled: page.totalPages === page.pageNumber + 1
          }
        ];
      }
    }
  }

  handleSubmit(event: any) {
    switch (event.detail.id) {
      case 'prev':
        this.handlePrevPag.emit();
        break;
      case 'next':
        this.handleNextPag.emit();
        break;
      default:
        this.handleSubmitButton.emit(event.detail);
        break;
    }
  }
}
