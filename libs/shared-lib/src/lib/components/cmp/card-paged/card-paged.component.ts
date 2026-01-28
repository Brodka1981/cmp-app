import {NgTemplateOutlet} from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  Input,
  SimpleChanges,
  TemplateRef
} from '@angular/core';
import {AruButtonInterface} from '@morningstar/morningstar/elements';
import {TranslocoModule} from '@ngneat/transloco';

@Component({
  selector: 'cmp-card-paged',
  templateUrl: './card-paged.component.html',
  styleUrls: ['./card-paged.component.scss'],
  imports: [NgTemplateOutlet, TranslocoModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpCardPagedComponent {
  @Input() icon: string = '';
  @Input() header: string = '';
  @Input() infoText?: string; // more
  @Input() transparent = false;
  @Input() buttons: AruButtonInterface[] = [];
  @Input() body: TemplateRef<any>;
  @Input() pageSize: number = 2;
  @Input() items: any[] = [];

  buttonsToShow: AruButtonInterface[] = [];
  pagination: PaginationData = new PaginationData();
  public get hasFooter() {
    return this.buttons.length > 0;
  }

  public get hasInfo() {
    return this.infoText != undefined;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['items'] || changes['pageSize']) {
      this.setData(1);
      this.setButtons();
    }
    if (changes['buttons']) {
      this.setButtons();
    }
  }

  private setData = (pageIndex: number): void => {
    const items = this.items || [];

    this.pagination = new PaginationData();
    this.pagination.pageSize = this.pageSize < 1 ? 1 : this.pageSize;
    this.pagination.currentPage = pageIndex;
    this.pagination.totalPages = Math.floor(
      items.length / this.pagination.pageSize
    );
    if (items.length % this.pagination.pageSize != 0) {
      this.pagination.totalPages++;
    }
    if (this.pagination.currentPage > this.pagination.totalPages) {
      this.pagination.currentPage = this.pagination.totalPages;
    }
    this.pagination.itemsToShow = this.getItems(pageIndex);
    this.pagination.next =
      this.pagination.currentPage < this.pagination.totalPages;
    this.pagination.previous = this.pagination.currentPage > 1;
  };

  private setButtons = (): void => {
    const buttons: AruButtonInterface[] = [];
    if (this.pagination.totalPages > 1) {
      buttons.push(
        this.getButton(true, this.pagination.currentPage <= 1, this.previous)
      );
      buttons.push(
        this.getButton(
          false,
          this.pagination.totalPages <= this.pagination.currentPage,
          this.next
        )
      );
    } else {
      buttons.push(...this.buttons);
    }
    this.buttonsToShow = buttons;
  };

  private getButton = (
    prev: boolean,
    disabled: boolean,
    callback: () => void
  ): AruButtonInterface => {
    return <AruButtonInterface>{
      id: prev ? 'prev' : 'next',
      text: ``,
      skin: 'primary',
      hasBackground: true,
      kind: 'ghost',
      contentEnd: {
        symbol: prev ? 'arrow-previous' : 'arrow-next',
        color: 'neutral'
      },
      disabled: disabled,
      callback: callback
    };
  };

  previous = (): void => {
    this.setData(this.pagination.currentPage - 1);
    this.setButtons();
  };

  next = (): void => {
    this.setData(this.pagination.currentPage + 1);
    this.setButtons();
  };

  private getItems = (pageIndex: number): any[] => {
    const startIndex = (pageIndex - 1) * this.pageSize;
    const ret: any[] = [];
    for (let i = startIndex; i < startIndex + this.pageSize; i++) {
      if (i < this.items.length) {
        ret.push(this.items[i]);
      } else {
        break;
      }
    }
    return ret;
  };
}

class PaginationData {
  itemsToShow: any[] = [];
  previous: boolean = false;
  next: boolean = false;
  currentPage: number = 1;
  totalPages: number = 0;
  pageSize: number;
}
