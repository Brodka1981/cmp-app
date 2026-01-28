import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewChildren,
  inject
} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';

import {NgClass, NgTemplateOutlet} from '@angular/common';
import {PopoverDirective} from '@coreui/angular';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {
  BsDropdownDirective,
  BsDropdownMenuDirective,
  BsDropdownToggleDirective
} from 'ngx-bootstrap/dropdown';
import {
  GtmAction,
  GtmEvent,
  GtmType
} from '../../../core/enums/google-tag-manager.enum';
import {User} from '../../../core/models/user.model';
import {CurrencyFormatPipe} from '../../../core/pipe/currencyFormat.pipe';
import {DateFormatPipe} from '../../../core/pipe/date_format.pipe';
import {LocalizedDatePipe} from '../../../core/pipe/localized_date.pipe';
import {GoogleTagManagerService} from '../../../services/google-tag-manager/google-tag-manager.service';
import {ProfileService} from '../../../services/profile/profile.service';
import {AlertComponent} from '../../alert/alert.component';
import {BadgeCustomComponent} from '../../badge/badge-custom.component';
import {ButtonComponent} from '../../button/button.component';
import {PaginationComponent} from '../../pagination/pagination.component';
import {SelectComponent} from '../../select/select.component';
import {StateComponent} from '../../state/state.component';
import {SymbolComponent} from '../../symbol/symbol.component';
import {TableService} from './table.service';

@Component({
  selector: 'aru-table-custom',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
  imports: [
    TranslocoModule,
    NgxDatatableModule,
    NgClass,
    ButtonComponent,
    SelectComponent,
    AlertComponent,
    SymbolComponent,
    PopoverDirective,
    BsDropdownDirective,
    BsDropdownToggleDirective,
    BsDropdownMenuDirective,
    BadgeCustomComponent,
    StateComponent,
    PaginationComponent,
    NgTemplateOutlet,
    CurrencyFormatPipe,
    LocalizedDatePipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TableComponent implements OnChanges {
  translocoService = inject(TranslocoService);
  private tableService = inject(TableService);
  private el = inject(ElementRef);
  private dateFormatPipe = inject(DateFormatPipe);
  private profileService = inject(ProfileService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  @ViewChild('myTable') table: any;

  @ViewChildren('rowDetailWrapper')
  rowDetailListWrappers!: QueryList<ElementRef>;
  @Input() id: any;
  @Input() rows: any;
  @Input() set columns(value: any) {
    this._columns = value;
    this.columnDetailRow = value.find((c: any) => c.type === 'detailRow');
  }

  _columns: any;
  @Input() page: any;
  @Input() pageLimitOptions: any;
  @Input() footerHeight: any; // N.B Se popolata mostra il footer.
  @Input() externalPaging: any; // N.B Se true => Paginazione ServerSide.
  @Input() columnMode: any;
  @Input() selectionType: any;
  @Input() selected: any;
  @Input() loading: any;
  @Input() sortType: any;
  @Input() sorts: any;
  @Input() externalSorting: any = true;
  @Input() readTransloco: string = '';
  @Input() headerHeight: number = 60;
  @Input() rowHeight: number = 60;
  @Input() classCustom: string = '';
  @Input() rowsCheckboxSelected: any;
  @Input() optionsMultipleAction: any;
  @Input() scrollbarH: any;
  @Input() scrollbarV = false;
  @Input() emptyCustomTemplate: any;
  @Input() filterData: any;
  @Input() appendToSelect = 'body';
  @Input() summaryRowEnable = false;
  @Input() summaryRowPosition = 'bottom';
  @Input() summaryRowHeight = 60;
  @Input() paginationMorningstar = false;
  @Input() cartTable = false;
  @Output() handleSort = new EventEmitter();
  @Output() handlePageSize = new EventEmitter();
  @Output() handlePage = new EventEmitter();
  @Output() handleSelected = new EventEmitter();
  @Output() handleSelectedAll = new EventEmitter();
  @Output() handleColumnAction = new EventEmitter();
  @Output() handleCellAction = new EventEmitter();
  @Output() handleActionMore = new EventEmitter();
  @Output() handleSingleAction = new EventEmitter();
  @Output() handleChangeMultipleAction = new EventEmitter();
  @Output() handleResetFilter = new EventEmitter();
  @Output() handleRowsCheckboxSelected = new EventEmitter();
  checkboxElement: any;
  itemsFooterPage = 2;

  dataPage: any[] = [
    {
      value: 1,
      name: 1
    }
  ]; //datatable-pager custom!

  valueSelectMultipleAction = [];
  lenghtRowsCheckboxSelected = false;

  totalPage = 0;

  timeoutManageWidthColumns: any;
  showTable = true;

  columnDetailRow: any;
  firstOpenExpandRow: any = {};

  isFirefox: boolean = false;

  user: User;

  @HostListener('window:resize', ['$event']) onResize(event: any, delay = 200) {
    //if (this.scrollbarH) {
    this.showTable = false;
    clearTimeout(this.timeoutManageWidthColumns);
    this.timeoutManageWidthColumns = setTimeout(() => {
      this.manageWidthColumns();
      //window.location.reload();
    }, delay);
    this.firstOpenExpandRow = {};
    //}
  }

  constructor() {
    this.user = this.profileService.userProfile;
    this.isFirefox = this.checkIfFirefox();
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['page'] && changes['page'].currentValue) {
      this.getPages();
    }
    if (this.page.totalElements > 0 && this.page.totalPages === 0) {
      this.getPages();
    }
    if (changes['rows']) {
      this.dataPage = [];
      if (changes['rows'].currentValue.length === 0) {
        this.tableService.resetScrollHeader(this.id);
      }
      if (this.scrollbarH) this.manageWidthColumns();
    }
    if (changes['columns']) {
      if (this.scrollbarH) this.manageWidthColumns();
    }
    if (changes['rowsCheckboxSelected']) {
      this.valueSelectMultipleAction = [];
      this.lenghtRowsCheckboxSelected = this.checkLenghtRowsCheckboxSelected();
      if (
        this.rowsCheckboxSelected &&
        this.rowsCheckboxSelected.selected &&
        this.rowsCheckboxSelected.selected.length > 0 &&
        this.rows.length > this.rowsCheckboxSelected.selected.length
      ) {
        setTimeout(() => {
          this.checkboxElement = <HTMLInputElement>(
            document.getElementById(`checkbox-multi-actions-${this.id}`)
          );
          if (this.checkboxElement) this.checkboxElement.indeterminate = true;
        }, 100);
      } else if (this.checkboxElement) {
        this.checkboxElement.indeterminate = false;
      }
    }
  }

  private checkIfFirefox(): boolean {
    return navigator.userAgent.toLowerCase().indexOf('firefox') > -1;
  }

  setPageTable(pageInfo: {offset: any}) {
    if (!this.scrollbarV) this.handlePage.emit(pageInfo);
  }

  manageWidthColumns() {
    // lg (for laptops and desktops - screens equal to or greater than 1200px wide)
    // md (for small laptops - screens equal to or greater than 992px wide)
    // sm (for tablets - screens equal to or greater than 768px wide)
    // xs (for phones - screens less than 768px wide)
    const innerWidth = window.innerWidth;
    const containerWidth =
      document.getElementById('containerFluid')?.offsetWidth || 1000;
    let leftWidth = 0;
    let rightWidth = 100;
    let percentageLeftWidth = 0;
    if (innerWidth >= 992) {
      percentageLeftWidth = 20;
    } else if (innerWidth >= 768) {
      percentageLeftWidth = 25;
    } else if (innerWidth < 768) {
      percentageLeftWidth = 30;
    }
    leftWidth = (containerWidth * percentageLeftWidth) / 100;
    const centerWidth = containerWidth - leftWidth - rightWidth;
    this.setWidthColumns(leftWidth, centerWidth, rightWidth);
  }

  setWidthColumns(leftWidth: number, centerWidth: number, rightWidth: number) {
    let totalWidthCenter = 0;
    let lenghtColumnsCenter = 0;
    let widthCheckboxAndDetailRow = this.selectionType !== 'none' ? 39 : 0;
    this._columns.forEach((obj: any) => {
      if (!obj.frozenLeft && !obj.frozenRight) {
        lenghtColumnsCenter += 1;
        totalWidthCenter += obj.width;
      }
      if (obj.frozenRight && obj.type !== 'more') {
        rightWidth = obj.width;
      }
      if (obj.type === 'detailRow') widthCheckboxAndDetailRow += 50;
    });
    //console.log("Id:",this.id ,"Columns center:", lenghtColumnsCenter, "Width center:", centerWidth,  "Total width center:",totalWidthCenter);

    if (centerWidth - 90 > totalWidthCenter) {
      this.classCustom = this.classCustom.replace(
        'datatable-scroll-custom',
        ''
      );
      if (this.scrollbarH) this.editStyleCenterRow(false);
    } else {
      this.classCustom = this.classCustom.replace(
        'datatable-scroll-custom',
        ''
      );
      this.classCustom += ' datatable-scroll-custom';
      if (this.scrollbarH) this.editStyleCenterRow(true);
    }

    this._columns.forEach((obj: any) => {
      if (obj.frozenLeft) {
        if (obj.type !== 'detailRow') obj.width = leftWidth;
      } else if (obj.frozenRight) {
        obj.width = rightWidth;
      } else {
      }
    });

    this.showTable = true;
  }

  editStyleRow() {
    if (this.scrollbarH) {
      const platform = navigator['platform'];
      if (platform.search('Win') != -1) {
        setTimeout(() => {
          const table = document.getElementById(this.id);
          if (table) {
            const elements = table.getElementsByClassName(
              'datatable-row-group datatable-row-right'
            );
            Object.keys(elements).forEach((key: any) => {
              // @ts-ignore
              elements[key].style.marginLeft = '17px'; // prenderla dinamicamente
            });
          }
        }, 150);
      }
    }
  }

  editStyleCenterRow(enableScrollH: boolean) {
    setTimeout(() => {
      const table = document.getElementById(this.id);
      if (table) {
        const elements = table.getElementsByClassName('datatable-row-center');
        //console.log('Id:', this.id, num, elements)
        Object.keys(elements).forEach((key: any) => {
          if (key != '0') {
            const elLeft = table.getElementsByClassName(
              'datatable-row-group datatable-row-left'
            );
            const keyAfterEl = key - 1;
            // @ts-ignore
            const heightElLeft = elLeft[keyAfterEl].offsetHeight;
            // @ts-ignore
            const widthElLeft = elLeft[keyAfterEl].offsetWidth;
            // @ts-ignore
            elements[key].style.marginLeft = `${
              enableScrollH ? widthElLeft : 0
            }px`;
            // @ts-ignore
            const height = elements[key].offsetHeight - 1;

            const elRight = table.getElementsByClassName(
              'datatable-row-group datatable-row-right'
            );
            // @ts-ignore
            const heightElRight = elRight[keyAfterEl].offsetHeight;

            const a = [height, heightElLeft, heightElRight];
            switch (Math.max(...a)) {
              case height:
                //console.log(height, '-->', heightElLeft, height, heightElRight )
                // @ts-ignore
                elLeft[keyAfterEl].style.height = `${height}px`;
                // @ts-ignore
                elRight[keyAfterEl].style.height = `${height}px`;
                break;
              case heightElLeft:
                //console.log(heightElLeft, '-->', heightElLeft, height, heightElRight )
                // @ts-ignore
                elements[key].style.height = `${heightElLeft}px`;
                // @ts-ignore
                elRight[keyAfterEl].style.height = `${heightElLeft}px`;
                break;
              case heightElRight:
                //console.log(heightElRight, '-->', heightElLeft, height, heightElRight )
                // @ts-ignore
                elements[key].style.height = `${heightElRight}px`;
                // @ts-ignore
                elLeft[keyAfterEl].style.height = `${heightElRight}px`;
                break;
            }
          }
        });
        if (this.scrollbarV && !this.cartTable) {
          const body = table.getElementsByClassName('datatable-body');
          if (body) {
            const h = this.page.totalElements
              ? this.rowHeight * this.page.totalElements + 12
              : 0;
            // @ts-ignore
            body[0].style.height = `${h <= 400 ? h : 400}px`;

            this.rows = [...this.rows];
          }
        }
      }
    }, 100);
  }

  toggleExpandRow(row: any, fromClick = false) {
    this.table?.rowDetail.toggleExpandRow(row);
    setTimeout(() => {
      if (this.rowDetailListWrappers) {
        const rowDetailWrapperTargert = <HTMLElement>(
          this.rowDetailListWrappers.find(
            (detail) =>
              (<HTMLElement>detail.nativeElement).getAttribute('row-id') ==
              (row.id || row.deploymentId)
          )?.nativeElement
        );

        if (rowDetailWrapperTargert) {
          const height = rowDetailWrapperTargert.getBoundingClientRect().height;

          if (rowDetailWrapperTargert.parentElement)
            rowDetailWrapperTargert.parentElement.style.height =
              height - 15 + 'px';
        }
      }
    });
  }

  getConditionExpandRow(detailRow: any, row: any) {
    let showDetailRow = false;

    if (detailRow && detailRow?.layouts.length > 0) {
      showDetailRow = !detailRow?.layouts.find((l: any) =>
        Object.keys(l).includes('condition')
      );
      if (!showDetailRow) {
        for (let i = 0; i < detailRow?.layouts.length; i++) {
          let component = detailRow?.layouts[i];
          if (component?.condition) {
            showDetailRow = this.getCondition(component?.condition, row);
            if (showDetailRow) break;
          }
        }
      }
      if (
        showDetailRow &&
        detailRow?.openDefault &&
        this.firstOpenExpandRow[row.id || row.deploymentId] !== true
      ) {
        this.firstOpenExpandRow[row.id || row.deploymentId] = true;
        setTimeout(() => this.toggleExpandRow(row));
      }
    }
    return showDetailRow;
  }

  mappingRowDetailData(row: any, component: any) {
    let newData = [];
    if (component?.condition?.hasValue) {
      let data = this.getObjKey(row, component?.condition);
      if (Array.isArray(data)) {
        newData = data.map((d, index) =>
          typeof d == 'object'
            ? {...d, row: row, index: index + 1}
            : {value: d, row: row, index: index + 1}
        );
      } else {
        newData = [
          typeof data == 'object'
            ? {...data, row: row}
            : {value: data, row: row}
        ];
      }
    }

    return newData;
  }

  rowIdentity(event: any) {
    return (
      event?.id ||
      event?.deploymentId ||
      event?.event?.id ||
      event?.name ||
      event?.username
    );
  }

  getFooterHeight() {
    if (this.paginationMorningstar) {
      return this.totalPage > 1 ? this.footerHeight : 0;
    } else {
      return this.footerHeight &&
        ((this.rows && this.rows.length > this.itemsFooterPage) ||
          this.page.totalElements > this.page.size)
        ? this.footerHeight
        : 0;
    }
  }

  onSelect(event: any) {
    //Condizione necessaria per evitare conflitto con aru-pagination di morningstar
    if (!event.target && this.selectionType !== 'none')
      this.handleSelected.emit(event);
    else this.selected = [];
  }

  changeSelectFnCustom(allRowsSelected: any, selectFn: any) {
    //N.B select custom
    if (this.selected && this.selected.length === 0) {
      this.handleSelectedAll.emit();
      return selectFn(true);
    } else {
      this.selected = [];
      this.handleSelected.emit({selected: []});
    }
  }

  selectAllRows() {
    this.handleSelectedAll.emit();
  }

  onActivate(event: any) {
    //console.log('onActivate:', event)
  }

  selectPageSize(event: any) {
    this.page.size = +event;
    this.getPages();
    this.handlePageSize.emit(this.page.size);
  }

  onSort(event: any) {
    if (this.externalSorting) {
      this.sorts = event?.sorts || [];
      this.googleTagManagerService.pushEvent({
        event: GtmEvent.FilterInteraction,
        type: GtmType.Table,
        action: GtmAction.Order,
        name: event?.column?.name,
        value: event?.newValue
      });
      this.handleSort.emit(event);
    }
  }

  columnAction(column: any, row: any) {
    this.handleColumnAction.emit({column, row});
  }

  cellAction(column: any, row: any) {
    this.handleCellAction.emit({column, row});
  }

  actionMore(more: any, row: any) {
    if (!this.tableService.checkAction(more, row)) {
      let manageParams = more?.manageParams;
      if (manageParams) {
        if (manageParams.snapshotId)
          manageParams.snapshotId = this.tableService.getDynamicUrl(
            manageParams.snapshotId,
            row
          );

        if (manageParams?.initValues) {
          manageParams.initValues.forEach((p: any) => {
            if (p.value)
              p.value = decodeURIComponent(
                this.tableService.getDynamicUrl(p.value, row)
              );
          });
        }
        more.manageParams = manageParams;
      }
    }
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.CtaClick,
      link_text: more?.name,
      link_url: '',
      type: GtmType.Table,
      name: this.id,
      index: ''
    });
    this.handleActionMore.emit({more, row});
  }

  singleAction(column: any, row: any) {
    this.handleSingleAction.emit({column, row});
  }

  checkDisabledAction(more: any, row: any) {
    return this.tableService.checkAction(more, row);
  }

  checkShowTooltip(more: any, row: any) {
    if (!more.tooltip) return '';
    if (more.tooltip.condition) {
      const key = more.alias ?? more.key;
      const action = row?.actions?.find((x: any) => {
        const keyAction = x.alias ?? x.key;
        return keyAction === key;
      });

      const newRow = {...row, ...action};
      const bool = this.getCondition(more?.tooltip?.condition, newRow);
      return bool ? more?.tooltip?.text : '';
    }
    return more?.tooltip?.text ?? '';
  }

  checkShowAction(more: any, row: any) {
    let condition = more?.condition;
    return condition ? this.getCondition(condition, row) : true;
  }

  getSortableColumn(obj: any) {
    return this.lenghtRowsCheckboxSelected ? false : obj.sort;
  }

  getPropBySortKeyField(obj: any) {
    return obj.sortFieldKey ? obj.sortFieldKey : obj.key;
  }

  getNameColumn(obj: any, key: string) {
    return this.lenghtRowsCheckboxSelected
      ? ''
      : obj[key]
        ? this.translocoService.translate(`${this.readTransloco}.${obj[key]}`)
        : '';
  }

  getLengthSelected() {
    return this.lenghtRowsCheckboxSelected
      ? `${this.rowsCheckboxSelected.selected.length}`
      : '';
  }

  checkLenghtRowsCheckboxSelected() {
    return (
      this.rowsCheckboxSelected &&
      this.rowsCheckboxSelected.selected &&
      this.rowsCheckboxSelected.selected.length > 0
    );
  }

  changeMultipleAction(event: any) {
    //this.valueSelectMultipleAction = event;
    this.valueSelectMultipleAction = [];
    this.handleChangeMultipleAction.emit(event);
  }

  getCellDefault(row: any, column: any) {
    const value = this.getObjKey(row, column);
    const crowdinBase = column?.optionsType?.crowdinBase;
    return crowdinBase && value !== undefined && value != null && value !== ''
      ? `${crowdinBase}.${value.toString().toUpperCase()}`
      : value;
  }

  getIcon(row: any, obj: any) {
    const nested = obj.optionsType.icon.split('.');
    if (nested.length > 1) {
      return nested.reduce((r: any, val: any) => {
        return r ? r[val] : undefined;
      }, row);
    }
    return row[obj.key];
  }
  getCurrency(row: any, column: any) {
    const value = this.getObjKey(row, column);
    let currency;
    if (column.optionsType && column.optionsType.currency) {
      const nested = column.optionsType.currency.split('.');
      currency = nested.reduce((r: any, val: any) => {
        return r ? r[val] : undefined;
      }, row);
    }
    return {value, currency};
  }

  getObjKey(row: any, obj: any, keyTarget?: string) {
    return this.tableService.getObjKey(row, obj, keyTarget);
  }

  getLabelLink(row: any, obj: any): string {
    const isLabel = row[obj?.optionsType?.isLabel];
    const labelKey = obj?.optionsType?.label;

    return isLabel ? this.translocoService.translate(labelKey) : '';
  }

  getModalLinkLabel(row: any, obj: any) {
    return this.translocoService.translate(obj.optionsType?.linkLabel, {
      length: this.tableService.getObjKey(row, obj).length
    });
  }

  getConditionTag(row: any, obj: any, tag: any) {
    const condition = tag?.condition;
    return condition ? this.getCondition(condition, row) : true;
  }

  getConcatString(row: any, obj: any) {
    let value = '';
    if (obj?.optionsType?.concatString) {
      obj.optionsType.concatString.forEach((s: any) => {
        if (typeof s === 'string') {
          obj.key = s;
          const t = this.translocoService.translate(
            this.getCellDefault(row, obj),
            row
          );
          if (t) value += ` ${t}`;
        } else if (typeof s === 'object') {
          let t = '';
          obj.key = s.key;
          if (s.crowdinBase) {
            obj.optionsType.crowdinBase = s.crowdinBase;
            t = this.translocoService.translate(
              this.getCellDefault(row, obj),
              row
            );
          } else if (s.crowdin) {
            if (this.getCellDefault(row, obj))
              t = this.translocoService.translate(s.crowdin, row);
          } else {
            t = this.translocoService.translate(
              this.getCellDefault(row, obj),
              row
            );
          }
          if (t) value += ` ${t}`;
        }
      });
    }
    if (obj?.optionsType?.concatStringSeparator) {
      let split = value.split(' ') || [];
      split.shift();
      value = split.join(` ${obj?.optionsType?.concatStringSeparator} `);
    }
    return value;
  }

  getArrayToObj(row: any, obj: any, item?: any) {
    let value = '';
    const arrayToObj = obj?.optionsType?.arrayToObj;
    if (arrayToObj?.data) {
      arrayToObj.data.forEach((s: any) => {
        if (typeof s === 'string') {
          const t = this.translocoService.translate(
            this.getCellDefault(item, {key: s}),
            row
          );
          if (t) value += ` ${t}`;
        }
      });
      if (arrayToObj?.separator) {
        let split = value.split(' ') || [];
        split.shift();
        value = split.join(` ${arrayToObj?.separator} `);
      }
    }
    return value;
  }

  getCartQuantity(row: any, obj: any) {
    if (row.quantity) {
      let gap = row.quantity?.gap;
      let quantity = row.quantity?.amount;
      let value = '';
      if (gap && gap !== 0) {
        gap = gap > 0 ? `+${gap}` : gap;
        quantity = `(${quantity}) tot`;
        value = `${gap} ${quantity}`;
      } else {
        value = `${quantity}`;
      }
      return value;
    }
    return '';
  }

  getConditionalValueByKey(row: any, obj: any) {
    const value = this.getObjKey(row, obj);
    const conditionalValueByKey = obj?.optionsType?.conditionalValueByKey;
    if (conditionalValueByKey) {
      const key = conditionalValueByKey[value];
      const pathObj = `${conditionalValueByKey?.pathObj}.${value}`;
      const valueObj = this.getObjKey(row, {key: pathObj});
      return valueObj ? valueObj[key] : '';
    }
    return '';
  }

  getShowCondition(row: any, obj: any, type: string = 'tooltip') {
    let condition: any;
    switch (type) {
      case 'tooltip':
        condition = obj?.optionsType?.tooltip?.condition;
        break;
      case 'layout':
        condition = obj?.condition;
        break;
      case 'modalLink':
        condition = obj?.optionsType.condition;
        break;
    }
    return condition && condition.key
      ? this.getCondition(condition, row)
      : true;
  }

  getTextTooltip(row: any, obj: any) {
    const tooltip = obj?.optionsType?.tooltip;
    if (tooltip?.key) return this.getObjKey(row, {key: tooltip.key});

    if (tooltip?.concatKeys) {
      let label = tooltip.text || '';
      tooltip.concatKeys.forEach((key: string) => {
        label += `.${this.getObjKey(row, {key})?.toUpperCase()}`;
      });
      return label;
    }

    return tooltip?.text || '';
  }

  getTypeState(row: any, obj: any, type: string) {
    const state = obj?.optionsType?.state;
    return this.getObjKey(row, {key: state[type]});
  }

  getDatePipe(row: any, obj: any) {
    return this.dateFormatPipe.transform({
      dateTime: {
        value: this.getObjKey(row, obj),
        formatDate: {
          format: obj.optionsType?.format ?? 'L',
          splitTime: obj.optionsType?.splitTime ?? false
        }
      }
    });
  }

  customDataToDisplay() {
    return (
      this.emptyCustomTemplate &&
      this.filterData &&
      this.filterData.filters.length === 0 &&
      this.filterData.search === '' &&
      this.rows.length === 0
    );
  }

  noDataToDisplay() {
    return (
      !this.emptyCustomTemplate &&
      this.filterData &&
      this.filterData.filters.length === 0 &&
      this.filterData.search === '' &&
      this.rows.length === 0
    );
  }

  filterNoDataToDisplay() {
    return (
      this.filterData &&
      (this.filterData?.filters?.length > 0 ||
        this.filterData?.search?.length > 0) &&
      this.rows.length === 0
    );
  }

  clearFilter() {
    this.handleResetFilter.emit();
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.FilterInteraction,
      type: GtmType.Table,
      action: GtmAction.Delete,
      name: 'ResetAllFilter',
      value: 'All'
    });
  }

  getTitleRowsObect(row: any, column: any) {
    const title = column.optionsType.title;
    const nested = title.split('.');
    if (nested.length > 1) {
      return nested.reduce((r: any, val: any) => {
        return r ? r[val] : undefined;
      }, row);
    }
    return row[column.key];
  }

  getDescriptionRowsObect(row: any, column: any) {
    let descriptionCust: any[] = [];
    if (column.optionsType.descriptionText)
      return column.optionsType.descriptionText;
    column.optionsType.description.forEach((des: any) => {
      const nested = des.value.split('.');
      if (nested.length > 1) {
        const value = nested.reduce((r: any, val: any) => {
          return r ? r[val] : undefined;
        }, row);
        descriptionCust.push(`${value} ${des.label}`);
      } else {
        descriptionCust.push(`${row[des.value]} ${des.label}`);
      }
    });
    return descriptionCust?.join(' | ') || '';
  }

  getRefactorValue(row: any, column: any) {
    const value = this.getObjKey(row, column)?.toString()?.toLowerCase();
    return this.translocoService.translate(column.optionsType[value]);
  }

  disabledActionLink(row: any, column: any) {
    const opaKey = column.optionsType?.opaKey;
    return opaKey ? this.tableService.checkAction({key: opaKey}, row) : false;
  }

  getHeaderClass = (data: any) => {
    const column = this._columns.find(
      (col: any) => col.key === data.column.prop
    );
    return {
      'd-none': column?.optionsType?.detailRow?.hideToggle === true
    };
  };
  getRowClass(data: any) {
    const rowTable = this as any;
    return {
      'row-custom-color-gray': data?.quantity?.gap === 0,
      expanded: rowTable?.expanded
    };
  }

  getCellClass = (data: any) => {
    const column = this._columns.find(
      (col: any) => col.key === data.column.prop
    );
    return {
      'd-none hide-toggle': column?.optionsType?.detailRow?.hideToggle === true
    };
  };

  getCondition(condition: any, row: any) {
    const value = this.getObjKey(row, {key: condition.key});
    if (typeof value !== 'undefined') {
      if (condition.equalValue)
        return JSON.stringify(value) === JSON.stringify(condition.equalValue);
      if (condition.differentValue)
        return (
          JSON.stringify(value) !== JSON.stringify(condition.differentValue)
        );
      if (condition.hasValue) {
        return value !== null && value.length > 0;
      }
      const moreValues = condition.moreValues;
      if (typeof moreValues === 'boolean')
        return moreValues === value.length > 1;
    }
    return false;
  }

  //----------------------------------------------------------
  //datatable-pager custom
  getPages(ret?: boolean) {
    const a = this.getMaxPage();
    let dataPage = [];
    for (let i = 0; i < a; i++) {
      dataPage.push({value: i + 1, name: i + 1});
    }
    this.dataPage = dataPage;
    this.totalPage = dataPage.length;
    this.page.totalPages = a || 0;
    if (this.paginationMorningstar) this.itemsFooterPage = this.page.size;
    if (ret) return this.dataPage;
    return [];
  }

  getMaxPage() {
    const a = Math.floor(this.page.totalElements / this.page.size);
    const mod = this.page.totalElements % this.page.size;
    return mod > 0 ? a + 1 : a;
  }

  changePage(event: any) {
    //N.B select custom
    this.page.pageNumber = event - 1;
    this.handlePage.emit(this.page);
  }

  previousPage() {
    //N.B select custom
    if (this.page.pageNumber > 0) {
      this.page.pageNumber -= 1;
      this.handlePage.emit(this.page);
    }
  }

  nextPage() {
    //N.B select custom
    if (
      this.page.pageNumber >= 0 &&
      this.page.pageNumber < this.dataPage.length - 1
    ) {
      this.page.pageNumber += 1;
      this.handlePage.emit(this.page);
    }
  }

  //----------------------------------------------------------
  //pagination with component morningstar
  changePaginationComp(event: any) {
    this.page.pageNumber = event.detail - 1;
    this.handlePage.emit(this.page);

    //N.B select custom
    /*this.tableService.setRowSelectedStorage(this.selected, this.id);
    this.selected = this.tableService.getRowSelectedStorage(this.id);
    this.handleRowsCheckboxSelected.emit(this.selected);
    console.log('Selected: ', this.selected);*/
  }
  //----------------------------------------------------------
}
