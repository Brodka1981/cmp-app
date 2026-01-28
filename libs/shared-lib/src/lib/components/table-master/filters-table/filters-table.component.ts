import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
  inject
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {Guid} from 'guid-typescript';
import {SortableComponent} from 'ngx-bootstrap/sortable';
import {
  ActionsEnum,
  FilterFunction,
  FiltersOutputTable,
  OptionsExcelEnum
} from '../../../core/models/filtersTable.model';
import {ProfileService} from '../../../services/profile/profile.service';
import {ButtonComponent} from '../../button/button.component';
import {CalendarComponent} from '../../calendar/calendar.component';
import {CustomModalComponent} from '../../custom-modal/custom-modal.component';
import {RadioButtonComponent} from '../../radio-button/radio-button.component';
import {SelectComponent} from '../../select/select.component';
import {SymbolComponent} from '../../symbol/symbol.component';
import * as moment from 'moment';
import * as _ from 'lodash';
import {
  GtmAction,
  GtmEvent,
  GtmType
} from '../../../core/enums/google-tag-manager.enum';
import {GoogleTagManagerService} from '../../../services/google-tag-manager/google-tag-manager.service';


@Component({
  selector: 'aru-filters-table-custom',
  templateUrl: './filters-table.component.html',
  styleUrls: ['./filters-table.component.scss'],
  imports: [
    TranslocoModule,
    SymbolComponent,
    SelectComponent,
    CalendarComponent,
    FormsModule,
    RxReactiveFormsModule,
    ButtonComponent,
    SortableComponent,
    CustomModalComponent,
    RadioButtonComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class FiltersTableComponent implements OnInit, OnChanges {
  private translocoService = inject(TranslocoService);
  private profileService = inject(ProfileService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  @Input() id: any = Guid.create().toString();
  @Input() templateId: any;
  @Input() configTemplateTable: any;
  @Input() filters: any;
  @Input() filterColumns: any;
  @Input() filterData: any;
  @Input() readTransloco: any;
  @Input() rowsCheckboxSelected: any;
  @Input() rows: any;
  @Input() page: any;
  @Input() modalExcelOptions: any;
  @Input() modalExcelColumnOptions: any;
  @Input() resetFilter: any;
  @Input() placeholderSearch: any;
  @Input() downloadExcelMultipleActions: any;
  @Input() dataMultipleAction: any;
  @Output() handleFilterSelected = new EventEmitter();
  @Output() handleFilterColumns = new EventEmitter();
  @Output() handleDownloadExcel = new EventEmitter();
  @Output() handleFilterSearch = new EventEmitter();
  @Output() handleFilterButtons = new EventEmitter();
  @Output() handleRefreshFilterSearch = new EventEmitter();
  @ViewChild('operationExcel')
  private modalOperationExcel!: CustomModalComponent;

  objFilterSelected: any = null;
  filterSelected: any[] = [];
  tempFilterSelected: any[] = [];
  valueFilterColumnSelect = null;
  valueFilterDataColumnSelect = null;

  radioSelectedExportExcel = null;
  tempModalExcelOptions: any;
  radioSelectedExportColumnsExcel = null;
  tempModalExcelColumnsOptions: any;
  filterInputSearch = '';
  initFilterInputSearch = '';

  defaultFilterColumns: any;
  tempFilterColumns: any;

  tempValueFromNumber: any;
  errorValueFromNumber: any;
  tempValueToNumber: any;

  ngOnInit() {
    this.modalExcelOptions = JSON.stringify(this.modalExcelOptions);
    this.modalExcelColumnOptions = JSON.stringify(this.modalExcelColumnOptions);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['resetFilter']) {
      this.filterSelected = [];
      this.filterInputSearch = '';
      this.initFilterInputSearch = '';
      this.tempValueFromNumber = null;
      this.errorValueFromNumber = null;
    }
    if (
      changes['downloadExcelMultipleActions'] &&
      !changes['downloadExcelMultipleActions'].firstChange
    ) {
      this.setModalExcelById(OptionsExcelEnum.Selected);
      this.downloadExcel();
    }
    if (changes['filterColumns']) {
      if (
        changes['filterColumns'].firstChange ||
        (changes['filterColumns'].currentValue.length > 0 &&
          changes['filterColumns'].previousValue.length === 0)
      ) {
        //this.defaultFilterColumns = JSON.stringify(this.filterColumns);
        this.filterColumns.forEach((item: any) => {
          if (item.show.persistence === undefined)
            item.show.persistence = item.show.value;
          else item.show.value = item.show.persistence;
        });
      }
      this.tempFilterColumns = this.filterColumns;
      this.filterColumns = JSON.stringify(this.filterColumns);
    }
    if (changes['filterData'] && changes['filterData'].firstChange) {
      this.initFilterSelected();
    }
  }

  initFilterSelected() {
    if (this.filterData)
      this.filterData.filters.forEach((obj: any) => {
        this.objFilterSelected = this.filters.data.find(
          (f: any) => f.key === obj.Filter
        );
        if (
          this.objFilterSelected &&
          this.objFilterSelected.filter_type === 'calendar'
        ) {
          this.handleChangeValueCalendar({
            valueSelected: {
              From: obj.Values[0],
              To: obj.Values[1]
            },
            detail: {
              startDate: moment(obj.Values[0]).format('DD/MM/YYYY'),
              endDate: moment(obj.Values[1]).format('DD/MM/YYYY')
            }
          });
          this.filterSelected.push({
            ...this.objFilterSelected,
            valueSelected: this.tempFilterSelected[0].valueSelected,
            nameSelected: this.tempFilterSelected[0].nameSelected
          });
        }
        // Gestire eventuali altri tipi di filtro..
      });
  }

  filterSearch(event: any, check?: boolean) {
    if (event.keyCode === 13 || check) {
      const val = (event && event.target && event.target.value.trim()) || event;
      if (event.target.value.trim() !== '') {
        this.filterInputSearch = val;
        this.handleFilterSearch.emit(val.trim());
        this.googleTagManagerService.pushEvent({
          event: GtmEvent.FilterInteraction,
          type: GtmType.Table,
          action: GtmAction.Select,
          name: 'FilterInputSearch',
          value: val.trim()
        });
      }
      this.initFilterInputSearch = '';
    }
  }

  handleChange(event: any) {
    this.valueFilterColumnSelect = event;
    this.valueFilterDataColumnSelect = null;
    this.tempFilterSelected = [];
    this.tempValueFromNumber = null;
    this.tempValueToNumber = null;
    this.errorValueFromNumber = null;
    this.objFilterSelected = this.filters.data.find(
      (obj: any) => obj.key === event
    );
    if (this.objFilterSelected && this.objFilterSelected.filter_options)
      this.mapObjFilterSelected();
  }

  mapObjFilterSelected() {
    this.objFilterSelected.data =
      this.objFilterSelected.filter_options.items.data;
    this.objFilterSelected.multiple =
      this.objFilterSelected.filter_options.multiple || false;
    if (this.objFilterSelected.filter_options.valueSelected) {
      this.valueFilterDataColumnSelect =
        this.objFilterSelected.filter_options.valueSelected;
      this.handleChangeAfter(this.valueFilterDataColumnSelect);
    }
  }

  handleChangeAfter(event: any) {
    this.valueFilterDataColumnSelect = event;
    const valueSelected = event;
    this.tempFilterSelected = [];
    if (valueSelected != undefined && valueSelected != null) {
      const nameSelected =
        this.objFilterSelected &&
        this.objFilterSelected.data.find((o: any) => o.key === valueSelected)[
          'name'
        ];
      this.tempFilterSelected.push({
        ...this.objFilterSelected,
        valueSelected,
        nameSelected
      });
    }
  }

  handleChangeValueCalendar({valueSelected, detail}: any) {
    this.tempFilterSelected = [];
    if (valueSelected && valueSelected?.From && valueSelected?.To === null) {
      valueSelected.To = valueSelected.From;
      detail.endDate = detail.startDate;
    }
    if (valueSelected.From)
      valueSelected.From = moment(valueSelected.From).format();
    if (valueSelected?.To)
      valueSelected.To = moment(valueSelected.To).endOf('day').format();
    //.format("YYYY-MM-DDTHH:mm:ss.000Z'");

    this.tempFilterSelected.push({
      ...this.objFilterSelected,
      valueSelected,
      nameSelected:
        detail.startDate !== detail.endDate
          ? `${detail.startDate} - ${detail.endDate}`
          : `${detail.startDate}`
    });
  }

  handleChangeValueFromNumber(event: any) {
    this.tempFilterSelected = [];
    this.errorValueFromNumber = null;
    this.tempValueFromNumber = event.target.value;
    this.tempValueToNumber = null;
  }

  handleChangeValueToNumber(event: any) {
    const valueSelected = event.target.value;
    this.tempFilterSelected = [];
    if (+this.tempValueFromNumber > +valueSelected) {
      this.errorValueFromNumber = this.translocoService.translate(
        `${this.readTransloco}.FILTER_TABLE.ERROR_FROM_TO_NUMBER`,
        {number: this.tempValueFromNumber}
      );
    } else if (valueSelected) {
      this.errorValueFromNumber = null;
      this.tempFilterSelected.push({
        ...this.objFilterSelected,
        valueSelected: {From: +this.tempValueFromNumber, To: +valueSelected},
        nameSelected: `${this.tempValueFromNumber} - ${valueSelected}`
      });
    }
  }

  handleClickFilter() {
    this.valueFilterColumnSelect = null;
    this.valueFilterDataColumnSelect = null;
    this.objFilterSelected = null;
    this.tempFilterSelected = [];
    this.tempValueFromNumber = null;
    this.tempValueToNumber = null;
    this.errorValueFromNumber = null;
  }

  deleteObjFilterSelected(obj: any) {
    const temp = this.filterSelected.filter(
      (item: any) =>
        !(item.key === obj.key && item.valueSelected === obj.valueSelected)
    );
    this.filterSelected = temp;
    this.handleRefreshFilterSearch.emit(this.filterInputSearch);
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.FilterInteraction,
      type: GtmType.Table,
      action: GtmAction.Delete,
      name: obj?.name,
      value: obj?.nameSelected
    });
    this.setOutputFiltersTable();
  }

  deleteFilterInputSearch() {
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.FilterInteraction,
      type: GtmType.Table,
      action: GtmAction.Delete,
      name: 'FilterInputSearch',
      value: this.filterInputSearch?.trim()
    });
    this.filterInputSearch = '';
    this.handleFilterSearch.emit('');
  }

  resetFilters() {
    this.filterSelected = [];
    this.filterInputSearch = '';
    this.tempValueFromNumber = null;
    this.tempValueToNumber = null;
    this.errorValueFromNumber = null;
    this.handleRefreshFilterSearch.emit('');
    this.handleFilterSelected.emit(this.filterSelected);
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.FilterInteraction,
      type: GtmType.Table,
      action: GtmAction.Delete,
      name: 'ResetAllFilter',
      value: 'All'
    });
  }

  addNewFilter() {
    const check = this.filterSelected.find(
      (obj: any) => obj.key === this.objFilterSelected.key
    );
    const data: any[] = [];
    if (check) {
      this.filterSelected.forEach((obj: any) => {
        if (obj.key === this.objFilterSelected.key) {
          if (obj.multiple) {
            const checkMultiple = this.filterSelected.find(
              (c: any) =>
                c.valueSelected === this.tempFilterSelected[0].valueSelected
            );
            if (checkMultiple) {
              //console.log("multiple presente!")
            } else {
              //console.log("multiple NON presente!")
              if (
                !data.find(
                  (c: any) =>
                    c.valueSelected === this.tempFilterSelected[0].valueSelected
                )
              ) {
                data.push({
                  ...this.objFilterSelected,
                  valueSelected: this.tempFilterSelected[0].valueSelected,
                  nameSelected: this.tempFilterSelected[0].nameSelected
                });
              }
            }
          } else {
            obj.valueSelected = this.tempFilterSelected[0].valueSelected;
            obj.nameSelected = this.tempFilterSelected[0].nameSelected;
          }
        }
      });
    } else {
      this.filterSelected.push({
        ...this.objFilterSelected,
        valueSelected: this.tempFilterSelected[0].valueSelected,
        nameSelected: this.tempFilterSelected[0].nameSelected
      });
    }
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.FilterInteraction,
      type: GtmType.Table,
      action: GtmAction.Select,
      name: this.tempFilterSelected[0]?.name,
      value: this.tempFilterSelected[0]?.nameSelected
    });
    this.filterSelected = [...this.filterSelected, ...data];
    this.setOutputFiltersTable();
  }

  setOutputFiltersTable() {
    const filters: FiltersOutputTable[] = [];
    this.filterSelected.forEach((item: any) => {
      const filter = new FiltersOutputTable(
        item.key,
        item.valueSelected,
        item.filter_function || FilterFunction.Default
      );
      if (item.multiple) {
        const checkMultiple = filters.find((c: any) => c.Filter === item.key);
        if (checkMultiple) {
          filters.forEach((o: any) => {
            if (o.Filter === item.key) {
              if (typeof o.Values !== 'object') {
                o.Values = [o.Values];
                o.Values.push(item.valueSelected);
              } else {
                o.Values.push(item.valueSelected);
              }
            }
          });
        } else {
          filters.push(filter);
        }
      } else {
        filters.push(filter);
      }
    });
    this.handleFilterSelected.emit(filters);
    document.getElementById(`dropdownFilters-${this.id}`)?.click();
  }

  setColumns(obj: any) {
    this.tempFilterColumns.forEach((item: any) => {
      if (item.key === obj.key && item.type === obj.type) {
        item.show.value = !item.show.value;
        item.show.persistence = item.show.value;
      }
    });
  }

  resetColumnsFilter() {
    //let data = JSON.parse(this.defaultFilterColumns);
    let data = this.configTemplateTable.columns;
    data.forEach((item: any) => {
      item.show.persistence = item.show.value;
    });
    data = _.orderBy(data, ['show.order'], ['asc']);
    const newData = data?.filter((item: any) => item.show.value);
    //this.defaultFilterColumns = JSON.stringify(data);
    this.handleFilterColumns.emit({
      temp: data,
      new: newData
    });
    if (this.templateId)
      this.profileService
        .patchProfileTable(this.templateId, newData)
        .subscribe(() => {});
    this.closeDropdownColumnsFilter();
  }

  changeColumnsFilter() {
    const data = this.tempFilterColumns.filter((item: any) => item.show.value);
    this.filterColumns = JSON.stringify(this.tempFilterColumns);
    this.handleFilterColumns.emit({temp: this.tempFilterColumns, new: data});
    if (this.templateId)
      this.profileService
        .patchProfileTable(this.templateId, data)
        .subscribe(() => {});
    this.closeDropdownColumnsFilter();
  }

  setTempColumnsFilter() {
    this.tempFilterColumns = JSON.parse(this.filterColumns);
    document
      .getElementById(`dropdownColumnsFilterMenu-${this.id}`)
      ?.getElementsByClassName('sortable-wrapper')[0]
      ?.scrollTo(0, 0);
  }

  closeDropdownColumnsFilter() {
    document.getElementById(`dropdownColumnsFilter-${this.id}`)?.click();
  }

  showButtonExcel() {
    let a = false;
    if (this.dataMultipleAction)
      a = this.dataMultipleAction.find((o: any) => o.key === ActionsEnum.Xls);
    return !!a;
  }

  btnDownloadExcel() {
    this.setModalExcelById(OptionsExcelEnum.All);
    this.downloadExcel();
  }

  filtersButton(btn: any) {
    switch (btn.key) {
      case ActionsEnum.Xls:
        this.btnDownloadExcel();
        break;
      default:
        this.handleFilterButtons.emit(btn);
        break;
    }
  }

  downloadExcel() {
    this.closeExportExcel();
    if (
      this.rows.length > 0 &&
      ((this.rowsCheckboxSelected &&
        this.rowsCheckboxSelected.selected &&
        this.rowsCheckboxSelected.selected.length > 0) ||
        (this.filterSelected && this.filterSelected.length > 0) ||
        this.filterInputSearch.length > 0)
    ) {
      const temp = JSON.parse(this.modalExcelOptions);
      const tempColumns = JSON.parse(this.modalExcelColumnOptions);
      let data: any[] = [];
      temp.forEach((obj: any) => {
        switch (obj.id) {
          case OptionsExcelEnum.Filtered:
            if (
              (this.filterSelected && this.filterSelected.length > 0) ||
              this.filterInputSearch.length > 0
            ) {
              obj.name = `${this.translocoService.translate(
                `${this.readTransloco}.${
                  temp.find((o: any) => o.id === 1).name
                }`
              )} (${this.rows.length})`;
              obj.nameTranslate = false;
              data.push(obj);
            }
            return;
          case OptionsExcelEnum.Selected:
            if (
              this.rowsCheckboxSelected &&
              this.rowsCheckboxSelected.selected &&
              this.rowsCheckboxSelected.selected.length > 0
            ) {
              obj.name = `${this.translocoService.translate(
                `${this.readTransloco}.${
                  temp.find((o: any) => o.id === 2).name
                }`
              )} (${
                this.rowsCheckboxSelected.selected &&
                this.rowsCheckboxSelected.selected.length
              })`;
              obj.nameTranslate = false;
              data.push(obj);
            }
            return;
          case OptionsExcelEnum.All:
            data.push(obj);
            return;
        }
      });
      this.tempModalExcelOptions = data;
      this.tempModalExcelColumnsOptions = tempColumns;
      this.modalOperationExcel.open();
    } else if (this.showColumnsModalExcel()) {
      this.tempModalExcelColumnsOptions = JSON.parse(
        this.modalExcelColumnOptions
      );
      this.modalOperationExcel.open();
    } else {
      this.exportExcel();
    }
  }

  exportExcel() {
    if (!this.radioSelectedExportColumnsExcel) {
      this.modalExcelColumnOptions = JSON.parse(this.modalExcelColumnOptions);
      this.radioSelectedExportColumnsExcel = this.modalExcelColumnOptions.find(
        (o: any) => o.checked
      );
      this.modalExcelColumnOptions = JSON.stringify(
        this.modalExcelColumnOptions
      );
    }
    if (!this.radioSelectedExportExcel) {
      this.modalExcelOptions = JSON.parse(this.modalExcelOptions);
      this.radioSelectedExportExcel = this.modalExcelOptions.find(
        (o: any) => o.checked
      );
      this.modalExcelOptions = JSON.stringify(this.modalExcelOptions);
    }

    this.mapAndDownloadExcel({
      obj: this.radioSelectedExportExcel,
      col: this.radioSelectedExportColumnsExcel
    });
  }

  mapAndDownloadExcel(event: any) {
    const {obj, col} = event;
    const date = new Date();
    const offset = date.getTimezoneOffset();
    const timeZone = offset / -60;
    const f = JSON.parse(this.filterColumns);
    const colsInfo = f
      .map((obj: any) => {
        if (obj.key !== '') {
          switch (col.id) {
            case OptionsExcelEnum.ShowColumns:
              // Show columns
              if (obj.show.value) {
                return {
                  name: obj.key,
                  label: this.translocoService.translate(
                    `${this.readTransloco}.` + obj.label
                  )
                };
              }
              break;
            case OptionsExcelEnum.AllColumns:
              // All columns
              return {
                name: obj.key,
                label: this.translocoService.translate(
                  `${this.readTransloco}.` + obj.label
                )
              };
          }
        }
        return;
      })
      .filter(Boolean);
    const payload = {
      colsInfo,
      rowsId: [{}]
    };
    switch (obj.id) {
      case OptionsExcelEnum.Filtered:
        //"Filtered"
        payload.rowsId = this.rows.map((obj: any) => obj.id);
        break;
      case OptionsExcelEnum.Selected:
        //"Selected"
        payload.rowsId =
          this.rowsCheckboxSelected &&
          this.rowsCheckboxSelected.selected.map((obj: any) => obj.id);
        break;
      case OptionsExcelEnum.All:
        //"All"
        payload.rowsId = [];
        break;
    }
    this.handleDownloadExcel.emit({
      payload,
      timeZone
    });
  }

  getValueFilterNameSelected(obj: any) {
    return obj.crowdinBase
      ? `${obj.crowdinBase}.${obj.nameSelected.toString().toUpperCase()}`
      : obj.nameSelected;
  }

  closeExportExcel() {
    this.radioSelectedExportExcel = null;
    this.radioSelectedExportColumnsExcel = null;
    this.modalOperationExcel.close();
  }

  handleRadioSelectedExportExcel(event: any) {
    this.radioSelectedExportExcel = event;
  }
  handleRadioSelectedExportColumnsExcel(event: any) {
    this.radioSelectedExportColumnsExcel = event;
  }

  setModalExcelById(id: number) {
    const temp = JSON.parse(this.modalExcelOptions);
    temp.forEach((obj: any) => {
      if (obj.id === id) {
        obj.checked = true;
      } else {
        obj.checked = false;
      }
    });
    this.modalExcelOptions = JSON.stringify(temp);
  }

  showRowModalExcel() {
    return (
      this.rows.length > 0 &&
      ((this.rowsCheckboxSelected &&
        this.rowsCheckboxSelected.selected &&
        this.rowsCheckboxSelected.selected.length > 0) ||
        (this.filterSelected && this.filterSelected.length > 0) ||
        this.filterInputSearch.length > 0)
    );
  }

  showColumnsModalExcel() {
    const data = JSON.parse(this.filterColumns);
    const colFiltered = data.filter((obj: any) => obj.key && !obj.show.value);
    return colFiltered && colFiltered.length > 0;
  }

  omitSpecialCharNumberInput(event: any) {
    const key = event.keyCode;
    return (
      (key > 47 && key < 58) ||
      key === 8 ||
      key === 37 ||
      key === 39 ||
      key === 46 ||
      (key > 95 && key < 106)
    );
  }

  getMinDateCalendar(filter_options: any) {
    if (filter_options.monthsBackwards) {
      return moment()
        .subtract(filter_options.monthsBackwards, 'months')
        .format('DD/MM/YYYY');
    } else return filter_options.minDate;
  }
}
