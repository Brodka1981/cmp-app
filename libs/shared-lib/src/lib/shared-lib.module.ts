import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BreadcrumbModule, PopoverModule } from '@coreui/angular';
import { NgSelectModule } from '@ng-select/ng-select';
import { TranslocoModule } from '@ngneat/transloco';
import { RxReactiveFormsModule } from '@rxweb/reactive-form-validators';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { BsModalService, ModalModule } from 'ngx-bootstrap/modal';
import { SortableModule } from 'ngx-bootstrap/sortable';
import { TagInputModule } from 'ngx-chips';
import { AlertComponent } from './components/alert/alert.component';
import { BadgeCustomComponent } from './components/badge/badge-custom.component';
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';
import { ButtonGroupComponent } from './components/button-group/button-group.component';
import { ButtonComponent } from './components/button/button.component';
import { CalendarCustomComponent } from './components/calendar-custom/calendar-custom.component';
import { CalendarComponent } from './components/calendar/calendar.component';
import { CardComponent } from './components/card/card.component';
import { ChartComponent } from './components/chart/chart.component';
import { ChipsCustomComponent } from './components/chips-custom/chips-custom.component';
import { CmpAccordionTreeGraphComponent } from './components/cmp/accordion-tree-graph/accordion-tree-graph.component';
import { CmpAccordionComponent } from './components/cmp/accordion/accordion.component';
import { CmpCardPagedComponent } from './components/cmp/card-paged/card-paged.component';
import { CmpCardComponent } from './components/cmp/card/card.component';
import { CarouselComponent } from './components/cmp/carousel/carousel.component';
import { CmpCartComponent } from './components/cmp/cart/cart-custom.component';
import { CmpCartSummaryComponent } from './components/cmp/cart/cart-summary/cart-summary.component';
import { CmpChartCardExtendedComponent } from './components/cmp/chart/chart-card-extended/cmp-chart-card-extended.component';
import { CmpChartCardComponent } from './components/cmp/chart/chart-card/chart-card.component';
import { CmpChartDownloadExportComponent } from './components/cmp/chart/chart-download-export/chart-download-export.component';
import { CmpChartDownloadComponent } from './components/cmp/chart/chart-download/chart-download.component';
import { CmpChartExportComponent } from './components/cmp/chart/chart-export/chart-export.component';
import { CmpChartFullscreenComponent } from './components/cmp/chart/chart-fullscreen/chart-fullscreen.component';
import { CmpChartComponent } from './components/cmp/chart/chart.component';
import { CmpInputButtonsComponent } from './components/cmp/forms/input-buttons/input-buttons.component';
import { CmpInputCalendarRangeComponent } from './components/cmp/forms/input-calendar-range/input-calendar-range.component';
import { CmpInputCalendarComponent } from './components/cmp/forms/input-calendar/input-calendar.component';
import { CmpInputCardComponent } from './components/cmp/forms/input-card/input-card.component';
import { CmpInputCheckboxComponent } from './components/cmp/forms/input-checkbox/input-checkbox.component';
import { CmpInputDecimalComponent } from './components/cmp/forms/input-decimal/input-decimal.component';
import { CmpInputIntComponent } from './components/cmp/forms/input-int/input-int.component';
import { CmpInputLookupComponent } from './components/cmp/forms/input-lookup/input-lookup.component';
import { CmpInputQuantifierComponent } from './components/cmp/forms/input-quantifier/input-quantifier.component';
import { CmpInputRadioComponent } from './components/cmp/forms/input-radio/input-radio.component';
import { CmpInputStringComponent } from './components/cmp/forms/input-string/input-string.component';
import { CmpInputSwitchComponent } from './components/cmp/forms/input-switch/input-switch.component';
import { CmpInputTagComponent } from './components/cmp/forms/input-tag/input-tag.component';
import { CmpInputWrapComponent } from './components/cmp/forms/input-wrap/input-wrap.component';
import { CmpPasswordLabelComponent } from './components/cmp/forms/password-label/password-label.component';
import { CmpSelectBoxComponent } from './components/cmp/forms/select-box/select-box.component';
import { CmpTimePickerComponent } from './components/cmp/forms/time-picker/time-picker.component';
import { CmpModalInfoComponent } from './components/cmp/modal/modal-info.component';
import { CmpModalComponent } from './components/cmp/modal/modal.component';
import { ProgressBarComponent } from './components/cmp/progress-bar/progress-bar.component';
import { SkeletonGroupComponent } from './components/cmp/skeleton-group/skeleton-group.component';
import { SkeletonComponent } from './components/cmp/skeleton/skeleton.component';
import { CmpTabGroupComponent } from './components/cmp/tab-group/tab-group.component';
import { AruCmpTextComponent } from './components/cmp/text/text.component';
import { CustomModalComponent } from './components/custom-modal/custom-modal.component';
import { FolderModalComponent } from './components/custom/folder-modal/folderModal.component';
import { DropdownComponent } from './components/dropdown/dropdown.component';
import { InputChosenComponent } from './components/input-chosen/input-chosen';
import { JsonEditorComponent } from './components/json-editor/json-editor.component';
import { ListOnColumnsComponent } from './components/list-on-columns/list-on-columns.component';
import { LoaderComponent } from './components/loader/loader.component';
import { PaginationComponent } from './components/pagination/pagination.component';
import { PriceComponent } from './components/price/price.component';
import { RadioButtonComponent } from './components/radio-button/radio-button.component';
import { SectionHeaderComponent } from './components/section-header/section-header.component';
import { SelectComponent } from './components/select/select.component';
import { SoonComponent } from './components/soon/soon.component';
import { SpinnerCustomComponent } from './components/spinner-custom/spinner-custom.component';
import { StateComponent } from './components/state/state.component';
import { StickybarCustomComponent } from './components/stickybar-custom/stickybar-custom.component';
import { SymbolComponent } from './components/symbol/symbol.component';
import { FiltersTableComponent } from './components/table-master/filters-table/filters-table.component';
import { TableMasterComponent } from './components/table-master/table-master.component';
import { TableComponent } from './components/table-master/table/table.component';
import { TooltipComponent } from './components/tooltip/tooltip.component';
import { CopyToClipboardDirective } from './core/directive/copy-to-clipboard.directive';
import { DateFormatterDirective } from './core/directive/date-formatter/date-formatter.directive';
import { DecimalDirective } from './core/directive/decimal.directive';
import { EqualizerWHDirective } from './core/directive/equalizer/equalizer.directive';
import { IdDashDirective } from './core/directive/id-dash/id-dash.directive';
import { InView } from './core/directive/in-view.directive';
import { IntDirective } from './core/directive/int.directive';
import { CurrencyFormatPipe } from './core/pipe/currencyFormat.pipe';
import { DateFormatterPipe } from './core/pipe/dateFormat.pipe';
import { DateFormatPipe } from './core/pipe/date_format.pipe';
import { IsArrayPipe } from './core/pipe/isArray.pipe';
import { LocalizedDatePipe } from './core/pipe/localized_date.pipe';
import { PasswordFilterPipe } from './core/pipe/password_filter.pipe';
import { RemoveWhiteSpacePipe } from './core/pipe/remove_white_space.pipe';
import { TranslocoErrorPipe } from './core/pipe/transloco-error.pipe';
import { TranslocoObjectPipe } from './core/pipe/transloco-object.pipe';
import { TranslocoTrimUppercasePipe } from './core/pipe/transloco-trimuppercase.pipe';
import { UnionObjectPipe } from './core/pipe/union-object.pipe';
import { ConfigurationService } from './services/configuration/configuration.service';
import { ModalService } from './services/modal/modal.service';
import { UiHelperService } from './services/ui-helper/ui-helper.service';

@NgModule({
  imports: [
    CommonModule,
    TranslocoModule,
    NgxDatatableModule,
    NgSelectModule,
    FormsModule,
    BsDropdownModule,
    SortableModule,
    //IconModule,
    BreadcrumbModule,
    RouterModule,
    RxReactiveFormsModule,
    ModalModule,
    PopoverModule,
    TagInputModule,
    LoaderComponent,
    SpinnerCustomComponent,
    BadgeCustomComponent,
    CustomModalComponent,
    TableComponent,
    ButtonComponent,
    FiltersTableComponent,
    SelectComponent,
    AlertComponent,
    AruCmpTextComponent,
    RadioButtonComponent,
    CalendarComponent,
    CardComponent,
    StateComponent,
    DropdownComponent,
    SectionHeaderComponent,
    TableMasterComponent,
    StickybarCustomComponent,
    BreadcrumbComponent,
    SoonComponent,
    PaginationComponent,
    ButtonGroupComponent,
    CalendarCustomComponent,
    ChipsCustomComponent,
    InputChosenComponent,
    CmpPasswordLabelComponent,
    TooltipComponent,
    CmpAccordionComponent,
    ChartComponent,
    CmpAccordionTreeGraphComponent,
    CmpCardComponent,
    CmpCardPagedComponent,
    CmpChartComponent,
    CmpChartCardComponent,
    CmpChartCardExtendedComponent,
    CmpChartDownloadExportComponent,
    CmpChartDownloadComponent,
    CmpChartExportComponent,
    CmpChartFullscreenComponent,
    CmpInputButtonsComponent,
    CmpInputCalendarRangeComponent,
    CmpInputCalendarComponent,
    CmpSelectBoxComponent,
    CmpInputLookupComponent,
    CmpInputStringComponent,
    CmpCartSummaryComponent,
    CmpCartComponent,
    SymbolComponent,
    CmpInputIntComponent,
    CmpInputDecimalComponent,
    CmpInputQuantifierComponent,
    CmpModalComponent,
    CmpModalInfoComponent,
    ProgressBarComponent,
    PriceComponent,
    CmpInputTagComponent,
    CmpInputSwitchComponent,
    CmpInputCheckboxComponent,
    CmpInputRadioComponent,
    CmpInputCardComponent,
    CmpInputWrapComponent,
    CmpTabGroupComponent,
    ListOnColumnsComponent,
    CarouselComponent,
    SkeletonComponent,
    SkeletonGroupComponent,
    FolderModalComponent,
    CmpTimePickerComponent,
    //Pipes
    CurrencyFormatPipe,
    DateFormatPipe,
    LocalizedDatePipe,
    PasswordFilterPipe,
    RemoveWhiteSpacePipe,
    TranslocoErrorPipe,
    TranslocoObjectPipe,
    TranslocoTrimUppercasePipe,
    DateFormatterPipe,
    UnionObjectPipe,
    IsArrayPipe,
    //Directives
    DateFormatterDirective,
    DecimalDirective,
    EqualizerWHDirective,
    IdDashDirective,
    IntDirective,
    CopyToClipboardDirective,
    InView,
    JsonEditorComponent
  ],
  exports: [
    NgSelectModule,
    SpinnerCustomComponent,
    BadgeCustomComponent,
    CustomModalComponent,
    TableComponent,
    CalendarComponent,
    CardComponent,
    FiltersTableComponent,
    ButtonComponent,
    SelectComponent,
    AlertComponent,
    AruCmpTextComponent,
    StateComponent,
    DropdownComponent,
    SectionHeaderComponent,
    TableMasterComponent,
    StickybarCustomComponent,
    BreadcrumbComponent,
    SoonComponent,
    ModalModule,
    ButtonGroupComponent,
    CalendarCustomComponent,
    ChipsCustomComponent,
    TooltipComponent,
    InputChosenComponent,
    CmpPasswordLabelComponent,
    InView,
    CmpAccordionComponent,
    CmpAccordionTreeGraphComponent,
    ChartComponent,
    CmpCardComponent,
    CmpCardPagedComponent,
    CmpChartComponent,
    CmpChartCardComponent,
    CmpChartCardExtendedComponent,
    CmpChartDownloadExportComponent,
    CmpChartDownloadComponent,
    CmpChartExportComponent,
    CmpChartFullscreenComponent,
    CmpInputButtonsComponent,
    CmpInputCalendarRangeComponent,
    CmpInputCalendarComponent,
    CmpSelectBoxComponent,
    CmpInputLookupComponent,
    CmpInputStringComponent,
    CmpCartComponent,
    CmpCartSummaryComponent,
    SymbolComponent,
    CmpInputIntComponent,
    CmpInputDecimalComponent,
    CmpInputQuantifierComponent,
    CmpModalComponent,
    CmpModalInfoComponent,
    ProgressBarComponent,
    PriceComponent,
    CmpInputTagComponent,
    CmpInputSwitchComponent,
    CmpInputCheckboxComponent,
    CmpInputRadioComponent,
    CmpInputCardComponent,
    CmpInputWrapComponent,
    CmpTabGroupComponent,
    ListOnColumnsComponent,
    CarouselComponent,
    SkeletonComponent,
    SkeletonGroupComponent,
    FolderModalComponent,
    CmpTimePickerComponent,
    //Pipes
    CurrencyFormatPipe,
    DateFormatPipe,
    LocalizedDatePipe,
    PasswordFilterPipe,
    RemoveWhiteSpacePipe,
    TranslocoErrorPipe,
    TranslocoObjectPipe,
    TranslocoTrimUppercasePipe,
    DateFormatterPipe,
    UnionObjectPipe,
    IsArrayPipe,
    //Directives
    DateFormatterDirective,
    DecimalDirective,
    EqualizerWHDirective,
    IdDashDirective,
    IntDirective,
    CopyToClipboardDirective,
    InView,
    JsonEditorComponent
  ],
  providers: [
    BsModalService,
    UiHelperService,
    ConfigurationService,
    CurrencyFormatPipe,
    ModalService,
    DateFormatPipe
  ]
})
export class SharedLibModule {}
