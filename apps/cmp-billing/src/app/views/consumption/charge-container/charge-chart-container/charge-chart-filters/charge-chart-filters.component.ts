import {SlicePipe} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
  inject
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import {
  AruChosenInterface,
  AruInputChoiceGroup,
  AruInputChoiceInterface,
  AruInputLookup,
  AruInputSelectSection
} from '@morningstar/morningstar/elements';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import * as moment from 'moment';
import {Subscription} from 'rxjs';
import {
  ButtonComponent,
  CmpInputButtonsComponent,
  CmpInputCalendarRangeComponent,
  CmpInputLookupComponent,
  CmpSelectBoxComponent,
  LanguagesService,
  ListItem
} from 'shared-lib';
import {AruChosenDirective} from '../../../../../../shared/directives/aru-chosen.directive';
import {Category, ChartFilterResponse, Typology} from '../model/chart.model';
import {
  chartOptions,
  handleChartMenu,
  intervalButtons,
  updateButton
} from '../model/config-buttons.model';
import {timeframes} from './model/const';

@Component({
  selector: 'aru-billing-charge-chart-filters',
  templateUrl: './charge-chart-filters.component.html',
  styleUrls: ['./charge-chart-filters.component.scss'],
  imports: [
    TranslocoModule,
    FormsModule,
    ReactiveFormsModule,
    CmpInputButtonsComponent,
    ButtonComponent,
    CmpInputCalendarRangeComponent,
    CmpSelectBoxComponent,
    CmpInputLookupComponent,
    AruChosenDirective,
    SlicePipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ChargeChartFiltersComponent implements OnDestroy {
  private readonly formBuilder = inject(FormBuilder);
  private readonly translocoService = inject(TranslocoService);
  private languageService = inject(LanguagesService);
  private cd = inject(ChangeDetectorRef);

  @ViewChild('handleChartMenuEl') handleChartMenuEl!: ElementRef;
  @ViewChild('productsInput') productsInput!: ElementRef<AruInputLookup>;

  @Output() submitFormData = new EventEmitter();
  @Output() toggleChart = new EventEmitter();
  @Input() filtersData!: ChartFilterResponse;
  @Input() datasets: any = [];

  timezone: number = 0;

  updateButton: any = updateButton;
  updateDate: any = null;

  handleChartMenu: any[] = handleChartMenu;

  isOpen: boolean = false;

  chart: any;
  intervalButtons: any[] = intervalButtons;

  chartVisible: boolean = true;
  chartOptions: any[] = chartOptions;

  // FORM
  interval: any;
  dates: any;
  allOptionCategory: ListItem;
  allOptionProducts: AruInputSelectSection;
  allOptionProduct: ListItem;
  noOption: ListItem = {value: '', label: 'Nessun Prodotto'};

  categories: Category[] = [];
  category!: Category;
  categorySelected: boolean = false;
  categoryOptions: ListItem[] = [];

  typology: Typology[] = [];
  typologySelected: boolean = false;
  typologyOptions: ListItem[] = [];

  products!: string;
  productsSelected: boolean = false;
  productsOptions: AruInputChoiceInterface[] = [];
  productsOption: ListItem[] = [];
  productsSelectedChip: ListItem[] = [];

  maxSelect = moment().format('DD/MM/YYYY');
  minSelect = moment().subtract(18, 'month').format('DD/MM/YYYY');

  dateChips = '';
  showDateChip: boolean = false;
  timeframes = timeframes;

  disableLeftArrow: boolean = false;
  disableRightArrow: boolean = true;
  sliderInterval: boolean = false;
  startDate: string;
  endDate: string;

  chartForm!: FormGroup;

  subscriptions: Subscription[] = [];

  allSelectedProducts: string = '';
  isDisabled: boolean | null = null;

  ngOnDestroy(): void {
    while (this.subscriptions.length > 0) {
      this.subscriptions[0].unsubscribe();
      this.subscriptions.splice(0, 1);
    }
  }

  ngOnInit() {
    this.allOptionProducts = {
      value: 'all',
      text: this.translocoService.translate(
        'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.ALL'
      )
    };
    this.allOptionCategory = {
      value: 'all',
      label: this.translocoService.translate(
        'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.ALL_CATEGORIES'
      )
    };
    this.subscriptions.push(
      this.languageService.currentLangSubject$.subscribe((lang) => {
        this.allOptionProducts = {
          value: 'all',
          text: this.translocoService.translate(
            'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.ALL'
          )
        };
        this.allOptionCategory = {
          value: 'all',
          label: this.translocoService.translate(
            'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.ALL_CATEGORIES'
          )
        };
        if (this.categoryOptions[0]?.value == this.allOptionCategory.value)
          this.categoryOptions[0] = this.allOptionCategory;
        if (
          this.chartForm?.get('category')?.value?.value ==
          this.allOptionCategory.value
        ) {
          this.chartForm.get('category')?.setValue(this.allOptionCategory);
          this.chartForm.get('category')?.updateValueAndValidity();
        }
        if (this.typologyOptions[0]?.value == this.allOptionCategory.value) {
          this.typologyOptions[0] = this.allOptionCategory;
          this.chartForm.get('typology')?.setValue(this.allOptionCategory);
          this.chartForm.get('typology')?.updateValueAndValidity();
        }
        if (
          this.chartForm?.get('products')?.value?.length ==
            this.productsOption.length &&
          this.productsOption.length > 1
        ) {
          this.allSelectedProducts = this.allOptionProducts.text || '';
          if (
            this.chartForm?.get('products')?.value?.value ==
            this.allOptionProducts.value
          ) {
            this.chartForm?.get('products')?.setValue(this.allOptionCategory);
            this.chartForm?.get('products')?.updateValueAndValidity();
          }
        }
      })
    );
    // Map translations
    this.intervalButtons = this.intervalButtons.map((btn) => ({
      ...btn,
      text: this.translocoService.translate(btn.text),
      checked: btn.value === 'D'
    }));

    this.chartOptions = this.chartOptions.map((btn) => ({
      ...btn,
      text: this.translocoService.translate(btn.text)
    }));

    this.handleChartMenu = this.handleChartMenu.map((item) => ({
      ...item,
      text: this.translocoService.translate(item.text)
    }));

    // Init form
    this.chartForm = this.formBuilder.group({
      interval: ['D'], // Set default value inside formControl
      date: [{from: '', to: ''}],
      sliderInterval: [false],
      sliderIntervalDate: [{from: '', to: ''}],
      sliderButtonRight: [false],
      category: [''],
      typology: [''],
      products: [''],
      currency: ['']
    });

    this.startDate = moment().subtract(23, 'hour').format();
    this.endDate = moment().format();

    // Set timezone
    this.timezone = -(new Date().getTimezoneOffset() / 60);
    //    this.allSelectedProducts =
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['filtersData']) {
      if (
        this.filtersData &&
        this.filtersData.metadata.graph.categories.length > 0
      ) {
        this.setFiltersData();
        this.isDisabled = null;
      } else if (!changes['filtersData'].firstChange) {
        this.categoryOptions = [];
        this.categoryOptions.push(this.noOption);
        this.updateData();
        this.chartForm?.get('category')?.setValue(this.noOption.value);
        this.isDisabled = true;
      }
    }
  }

  setFiltersData() {
    this.categories = this.filtersData.metadata.graph.categories;
    const categories = this.filtersData.metadata.graph.categories;

    if (
      categories.length > 1 ||
      categories[0]?.typologies.length > 1 ||
      categories[0]?.typologies[0].products.length > 1
    ) {
      this.mapCategories(categories);
    } else {
      // TODO - creare una singola funzione
      this.mapCategories(categories);
      this.mapTypologies(categories[0].typologies);
      this.mapProducts(categories[0].typologies[0].products);
    }

    this.chartForm
      .get('currency')
      ?.patchValue(this.filtersData.metadata.graph.currency);
    this.updateData();
    this.updateDate = this.formatDate();
  }

  /**
   * Mapping
   */

  mapCategories(categories: Category[]) {
    this.categoryOptions = []; // Reset array
    if (categories.length > 1) {
      this.categoryOptions.push(this.allOptionCategory); // Push all option
    }

    // Concat categories
    this.categoryOptions = this.categoryOptions.concat(
      categories.map((category) => {
        return {value: category.name, label: category.name};
      })
    );

    if (categories.length == 1) {
      this.chartForm.get('category')?.patchValue(this.categoryOptions[0].value); // Set category to all
      const c = this.categories.find(
        (c: Category) => c.name === this.categoryOptions[0].value
      );
      if (c) {
        this.category = c;
        this.categorySelected = true;
        this.mapTypologies(c.typologies);
      }
    } else {
      this.chartForm.get('category')?.setValue(this.allOptionCategory.value); // Set category to all
      this.categorySelected = false;
    }
  }

  mapTypologies(typologies: Typology[]) {
    this.typologyOptions = []; // Reset array

    // Concat typolgies
    this.typologyOptions = this.typologyOptions.concat(
      typologies.map((typology) => {
        return {
          value: typology.name,
          label: this.translocoService.translate(
            'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES.' +
              typology.name.replace(/ /g, '_').toUpperCase()
          )
        };
      })
    );

    if (typologies.length == 1) {
      this.chartForm.get('typology')?.patchValue(this.typologyOptions[0].value); // Set category to all
      const t: any = this.category.typologies.find(
        (t: Typology) => t.name === this.typologyOptions[0].value
      );
      if (t) {
        this.typology = t;
        this.typologySelected = true;
        this.mapProducts(t.products);
      }
    } else {
      this.chartForm.get('typology')?.patchValue(this.allOptionCategory.value); // Set category to all
      this.typologySelected = false;
      this.chartForm.get('products')?.patchValue(null);
      this.updateData();
    }
  }

  mapProducts(products: any[]) {
    this.productsOptions = []; // Reset array
    this.productsOption = []; // Reset array

    products.forEach((item) => {
      this.productsOption.push({
        label: item.name,
        value: item.id
      });
    });
    this.chartForm
      .get('products')
      ?.patchValue(this.productsOption.map((el) => el.value));
    // Concat products
    // this.productsOptions = this.productsOptions.concat(
    //   products.map((product) => {
    //     return {
    //       type: 'checkbox',
    //       checked: true,
    //       id: product.id,
    //       value: product.id,
    //       text: product.name,
    //       buttonBorderSize: 0
    //     };
    //   })
    // );
    if (this.productsOptions.length == 1) {
      this.allSelectedProducts = this.productsOptions[0].text || '';
    }
    if (this.productsOption.length == 1) {
      this.allSelectedProducts = this.productsOption[0].label || '';
    }
    this.updateData();
    this.forceRefreshSelectProducts();
  }

  /**
   * Handle selection
   */

  selectCategory(event: any) {
    if (event !== 'all') {
      const c = this.categories.find((c: Category) => c.name === event);
      if (c) {
        this.category = c;
        this.categorySelected = true;
        this.mapTypologies(c.typologies);
      }
    } else {
      this.categorySelected = false;
      this.productsSelected = false;
      this.chartForm.get('typology')?.patchValue(null);
      this.chartForm.get('products')?.patchValue(null);
      this.updateData();
    }
  }

  selectTypology(event: any) {
    if (event !== 'all') {
      const t: any = this.category.typologies.find(
        (t: Typology) => t.name === event
      );
      if (t) {
        this.typology = t;
        this.typologySelected = true;
        this.mapProducts(t.products);
      }
    } else {
      this.typologySelected = false;
      this.chartForm.get('products')?.patchValue(''); // Reset products
      this.updateData();
    }

    this.productsSelected = false; // Set to false to hide chips
  }

  selectProducts(event: any) {
    this.productsSelected =
      this.chartForm.get('products')?.value.length &&
      this.chartForm.get('products')?.value.length != this.productsOption.length
        ? true
        : false;
    this.productsSelectedChip = [];
    if (event && event.length) {
      this.chartForm.get('products')?.value.forEach((item: any) => {
        let tmp = this.productsOption.find((el) => el.value == item);
        if (tmp) this.productsSelectedChip.push(tmp);
      });
    } else {
      this.productsSelectedChip = [];
    }
    this.updateData();
    const detail = event.detail as AruChosenInterface;
    //const selectedInputs = detail.selectedInputs || [];

    // this.productsSelected =
    //   (detail.inputGroupInputs?.length || 0) !== selectedInputsLength;

    // if (selectedInputsLength !== 0) {
    //   this.chartForm
    //     .get('products')
    //     ?.patchValue(
    //       selectedInputs.map((i) => ({value: i.value, name: i.text}))
    //     );
    //   this.updateData();
    // } else {
    //   this.productsSelected = false;
    //   this.chartForm.get('products')?.patchValue('');
    //   this.updateData();
    // }

    // this.allSelectedProducts = '';
    // if (this.productsOptions?.length === 0) {
    //   this.allSelectedProducts = '';
    // } else if (
    //   selectedInputsLength === this.productsOptions?.length &&
    //   this.productsOptions.length > 1
    // ) {
    //   this.allSelectedProducts = this.allOptionProducts.text || '';
    // } else {
    //   selectedInputs.forEach(
    //     (item) => (this.allSelectedProducts += item.text + ', ')
    //   );
    //   this.allSelectedProducts = this.allSelectedProducts.slice(
    //     0,
    //     this.allSelectedProducts.length - 2
    //   );
    // }
    this.updateData();
  }

  selectAllProducts(event: any) {
    // const detail = event.detail as AruChosenInterface;
    // this.productsSelected = false;
    // let values: any = [];
    // if (event.currentTarget.filteredInputs[0].checked) {
    //   this.productsOptions.forEach((item) => (item.checked = true));
    //   values = detail.inputGroupInputs?.map((i) => ({
    //     value: i.value,
    //     name: i.text
    //   }));
    //   this.allSelectedProducts = this.allOptionProducts.text || '';
    // } else {
    //   this.productsOptions.forEach((item) => (item.checked = false));
    //   this.allSelectedProducts = '';
    // }
    // this.chartForm.get('products')?.patchValue(values);
    this.updateData();
  }

  removeProduct(index: ListItem) {
    this.chartForm
      .get('products')
      ?.value.splice(
        this.chartForm.get('products')?.value.indexOf(index.value),
        1
      );
    this.chartForm
      .get('products')
      ?.patchValue(this.chartForm.get('products')?.value);
    // this.allSelectedProducts = '';
    // this.productsOptions[index].checked = false;
    // const values = this.productsOptions.filter((i) => i.checked);
    // this.productsSelected =
    //   values.length != 0 && this.productsOptions.length != values.length;
    // values.forEach(
    //   (element) => (this.allSelectedProducts += element.text + ', ')
    // );
    // this.allSelectedProducts = this.allSelectedProducts.slice(
    //   0,
    //   this.allSelectedProducts.length - 2
    // );
    // this.chartForm.get('products')?.patchValue(values);
    this.updateData();
  }

  removeDateChip() {
    this.chartForm.get('interval')?.setValue('D');
    this.showDateChip = false;
    this.selectInterval();
  }

  selectInterval() {
    if (this.chartForm.get('interval')?.value) {
      this.sliderInterval = false;
      this.chartForm.get('sliderInterval')?.setValue(false);
      this.disableRightArrow = true;
      this.disableLeftArrow = false;
      this.chartForm.get('date')?.setValue({from: '', to: ''});
      switch (this.chartForm.get('interval')?.value) {
        case 'D': {
          this.startDate = moment()
            .subtract(23, 'hour')
            .utcOffset(this.timezone)
            .format();
          this.endDate = moment().utcOffset(this.timezone).format();
          break;
        }
        case 'W': {
          this.startDate = moment()
            .subtract(1, 'week')
            .startOf('day')
            .utcOffset(this.timezone)
            .format();
          this.endDate = moment().endOf('day').format();
          break;
        }
        case 'M': {
          this.startDate = moment()
            .subtract(1, 'month')
            .startOf('day')
            .utcOffset(this.timezone)
            .format();
          this.endDate = moment().endOf('day').format();
          break;
        }
      }
      this.showDateChip = false;
      this.updateData();
    }
  }

  changeIntervalSlider(button: string) {
    this.sliderInterval = true;
    this.chartForm.get('sliderInterval')?.setValue(true);
    if (button == 'left') {
      this.chartForm.get('sliderButtonRight')?.setValue(false);
      if (this.chartForm.get('interval')?.value == 'D') {
        this.startDate = moment(this.startDate)
          .subtract(1, 'day')
          .utcOffset(this.timezone)
          .format();
        this.endDate = moment(this.endDate)
          .subtract(1, 'day')
          .utcOffset(this.timezone)
          .format();
      } else if (this.chartForm.get('interval')?.value == 'W') {
        this.startDate = moment(this.startDate)
          .subtract(8, 'day')
          .utcOffset(this.timezone)
          .format();
        this.endDate = moment(this.endDate)
          .subtract(8, 'day')
          .utcOffset(this.timezone)
          .format();
      } else if (this.chartForm.get('interval')?.value == 'M') {
        this.startDate = moment(this.startDate)
          .subtract(1, 'month')
          .subtract(1, 'day')
          .utcOffset(this.timezone)
          .format();
        this.endDate = moment(this.endDate)
          .subtract(1, 'month')
          .subtract(1, 'day')
          .utcOffset(this.timezone)
          .format();
      }
      //      this.startDate = moment(this.startDate).subtract(1, this.chartForm.get('interval')?.value == 'D' ? 'day' : this.chartForm.get('interval')?.value == 'W' ? 'week' : 'month').format();
      if (
        moment(this.startDate).isSameOrBefore(
          moment(this.minSelect, 'DD/MM/YYYY')
        )
      ) {
        this.startDate = moment(this.minSelect, 'DD/MM/YYYY')
          .utcOffset(this.timezone)
          .format();
        this.disableLeftArrow = true;
      }
      this.disableRightArrow = false;
    } else {
      if (
        moment(this.startDate).isSameOrBefore(
          moment(this.minSelect, 'DD/MM/YYYY')
        )
      ) {
        this.startDate = moment(this.endDate).format();
      } else {
        if (this.chartForm.get('interval')?.value == 'D') {
          this.startDate = moment(this.startDate)
            .add(1, 'day')
            .utcOffset(this.timezone)
            .format();
        } else if (this.chartForm.get('interval')?.value == 'W') {
          this.startDate = moment(this.startDate)
            .add(8, 'day')
            .utcOffset(this.timezone)
            .format();
        } else if (this.chartForm.get('interval')?.value == 'M') {
          this.startDate = moment(this.startDate)
            .add(1, 'month')
            .add(1, 'day')
            .utcOffset(this.timezone)
            .format();
        }
      }
      if (this.chartForm.get('interval')?.value == 'D') {
        this.endDate = moment(this.endDate)
          .add(1, 'day')
          .utcOffset(this.timezone)
          .format();
      } else if (this.chartForm.get('interval')?.value == 'W') {
        this.endDate = moment(this.endDate)
          .add(8, 'day')
          .utcOffset(this.timezone)
          .format();
      } else if (this.chartForm.get('interval')?.value == 'M') {
        this.endDate = moment(this.endDate)
          .add(1, 'month')
          .add(1, 'day')
          .utcOffset(this.timezone)
          .format();
      }
      if (
        moment(this.endDate).isSameOrAfter(moment(this.maxSelect, 'DD/MM/YYYY'))
      ) {
        this.endDate = moment().utcOffset(this.timezone).format();
        this.chartForm.get('sliderButtonRight')?.setValue(true);
        this.disableRightArrow = true;
      } else {
        this.chartForm.get('sliderButtonRight')?.setValue(false);
      }
      this.disableLeftArrow = false;
    }
    this.updateData();
  }

  /**
   * Functions bar methods
   */

  toggleMenu(checked?: any) {
    if (checked) {
      this.chartOptions = this.chartOptions.map((btn) => ({
        ...btn,
        checked: true
      }));
    }
    this.toggleHandleChartMenu();

    // Work because we have only one chart
    // In case we hane multiple chart pass chartOptions add values to the array
    this.toggleChart.emit(this.chartOptions[0].checked);
  }

  formatDate(): string {
    return moment().format('DD/MM/YYYY - HH:mm:ss').toString();
  }

  resetFilters() {
    this.chartForm.get('interval')?.setValue('D');
    this.chartForm.get('date')?.setValue({from: '', to: ''});
    this.chartForm.get('category')?.setValue('');
    this.chartForm.get('typology')?.setValue('');
    this.chartForm.get('products')?.setValue('');
    this.startDate = moment().subtract(23, 'hour').format();
    this.endDate = moment().format();
    this.sliderInterval = false;
    this.chartForm.get('sliderInterval')?.setValue(false);
    this.showDateChip = false;
    this.productsSelected = false;
    this.setFiltersData();
  }

  updateCalendarData() {
    this.showDateChip = true;
    this.sliderInterval = false;
    this.chartForm.get('sliderInterval')?.setValue(false);
    this.disableLeftArrow = true;
    this.disableRightArrow = true;
    this.startDate = '';
    this.endDate = '';
    this.updateData();
  }

  updateData() {
    this.updateDate = this.formatDate();
    this.chartForm
      .get('sliderIntervalDate')
      ?.setValue({from: this.startDate, to: this.endDate});

    if (this.showDateChip) {
      if (
        this.chartForm.get('date')?.value.from.length &&
        this.chartForm.get('date')?.value.to.length
      ) {
        this.chartForm.get('date')?.setValue({
          from: moment(this.chartForm.get('date')?.value.from)
            .hour(0)
            .minute(0)
            .second(0)
            .utcOffset(this.timezone)
            .format(),
          to: moment(this.chartForm.get('date')?.value.to)
            .hour(23)
            .minute(59)
            .second(59)
            .format()
        });
        this.dateChips =
          moment(this.chartForm.get('date')?.value.from, 'YYYY-MM-DD').format(
            'DD/MM/YYYY'
          ) +
          '-' +
          moment(this.chartForm.get('date')?.value.to, 'YYYY-MM-DD').format(
            'DD/MM/YYYY'
          );
        this.chartForm.get('interval')?.setValue('');
      }
    } else {
      this.chartForm.get('date')?.setValue({from: '', to: ''});
    }
    // Emit form data
    if (this.chartForm) this.submitFormData.emit(this.chartForm.getRawValue());
  }

  toggleHandleChartMenu() {
    if (this.handleChartMenuEl?.nativeElement) {
      // checks if handleChartMenu has a native element
      const menu = this.handleChartMenuEl.nativeElement; // gets the native element as an AruMenu
      // const navbar = this.navbarMenuEnd.nativeElement as AruMenu; // gets the native element as an AruMenu
      if (menu.menuItemRefs?.length) {
        // checks if navbar has any menu item references
        [...menu.menuItemRefs].forEach((menu: any) => {
          if (menu?.shadowRoot) {
            // checks if menu has a shadow root
            const buttonMenu = menu.shadowRoot.querySelector('aru-button-menu'); // gets the aru-button-menu element inside the shadow root
            if (buttonMenu?.isActive) {
              // checks if the button menu is active
              buttonMenu.togglePanel(); // toggles the panel of the button menu
            }
          }
        });
      }
    }
  }

  forceRefreshSelectProducts() {
    setTimeout(() => {
      if (this.productsInput) {
        // Check and get inputChoiceGroup inside inputLookup
        const inputChoiceGroup: AruInputChoiceGroup | null | undefined =
          this.productsInput.nativeElement?.shadowRoot?.querySelector(
            'aru-input-choice-group'
          );
        if (inputChoiceGroup) {
          // Call onSelect with customEvent to force the check on the selectAll checkbox
          inputChoiceGroup.onSelect({
            detail: this.productsOption[0]
          } as CustomEvent);
          if (this.productsOption.length == 1) {
            this.allSelectedProducts = this.productsOption[0].label || '';
          } else {
            this.allSelectedProducts = this.allOptionProduct.label || '';
          }
        }
      }
    }, 1);
  }
}
