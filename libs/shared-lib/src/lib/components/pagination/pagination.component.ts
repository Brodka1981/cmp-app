import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

@Component({
  selector: 'aru-pagination-custom',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PaginationComponent {
  @Input() startPage = 1;
  @Input() endPage = 1;
  @Input() selectedPage = 1;
  @Input() disabledPages = [];
  @Output() handleChangePage = new EventEmitter();

  selectPage(event: any) {
    this.handleChangePage.emit(event);
  }
}
