import {
  tableCartCreate,
  tableCartEdit
} from '@/apps/cmp-provisioning/src/app/components/cart-custom/model/config-cart.model';
import {ManageModeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/mange-mode-enum';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {PageModel, ProfileService, SharedLibModule} from 'shared-lib';
import {CartSummaryComponent} from './cart-summary/cart-summary.component';

@Component({
  selector: 'aru-cart-custom',
  templateUrl: './cart-custom.component.html',
  styleUrls: ['./cart-custom.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslocoModule, SharedLibModule, CartSummaryComponent]
})
export class CartCustomComponent implements OnInit, OnChanges {
  private profileService = inject(ProfileService);
  private translocoService = inject(TranslocoService);
  private cdRef = inject(ChangeDetectorRef);

  @Input() unpay = false;
  @Input() readTransloco: any;
  @Input() data: any;
  @Input() typologyId: string = '';
  @Input() enable = false;
  @Input() parsingMode: string = '';
  @Input() show: boolean = false;
  @Output() cartConfirm = new EventEmitter();
  @Output() cartCancel = new EventEmitter();

  btnDetailsLabel: string = 'PROVISIONING.CART.MORE_INFO';
  loaded = false;
  onEdit = false;
  isOpen = false;
  rows: Array<any> = [];
  page = new PageModel();
  pageLimitOptions = [
    {value: 8, name: 8},
    {value: 15, name: 15},
    {value: 25, name: 25},
    {value: 50, name: 50}
  ];
  columns: any[] = [];

  constructor() {
    this.page.pageNumber = 0;
    this.page.size = 1000;
  }

  ngOnInit(): void {
    this.initCartDataTable();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this.loaded = false;
      this.cdRef.detectChanges();
      this.initCartDataTable();
    }
  }

  emitConfirm(): void {
    this.cartConfirm.emit();
  }
  emitCancel(): void {
    this.cartCancel.emit();
  }

  openDetails() {
    if (this.isOpen) {
      this.isOpen = false;
      this.btnDetailsLabel = 'PROVISIONING.CART.MORE_INFO';
    } else {
      this.isOpen = true;
      this.btnDetailsLabel = 'PROVISIONING.CART.LESS_INFO';
    }
  }

  hideDetails() {
    this.isOpen = false;
    return (this.btnDetailsLabel = 'PROVISIONING.CART.MORE_INFO');
  }

  initCartDataTable() {
    this.onEdit = this.parsingMode === ManageModeEnum.Edit;

    this.columns = this.onEdit
      ? tableCartEdit.columns
      : tableCartCreate.columns;

    //Mock - Non Eliminare WIP
    /*     this.data = {
      addons: [
        {
          name: 'ProductPlanPhase Name 1', // caso in grigino no edit
          quantity: {
            amount: 1,
            gap: 0
          },
          unitPrice: 13.2,
          totalPrice: 13.2,
          editPrice: 13.2 // ADD - N.B Se non modificato uguale al totalPrice
        },
        {
          name: 'ProductPlanPhase Name 2',
          quantity: {
            amount: 5,
            gap: 3
          },
          unitPrice: 13.2,
          totalPrice: 13.2,
          editPrice: 10.1
        },
        {
          name: 'ProductPlanPhase Name 2',
          quantity: {
            amount: 5,
            gap: -2
          },
          unitPrice: 13.2,
          totalPrice: 13.2,
          editPrice: 10.1
        },
        {
          name: 'ProductPlanPhase Name 2',
          quantity: {
            amount: 1,
            gap: 1
          },
          unitPrice: 13.2,
          totalPrice: 13.2,
          editPrice: 10.1
        }
      ],
      total: 26.4,
      editTotal: 23.3, //Add
      pricing: 'Month',
      currency: 'EUR'
    }; */

    if (this.unpay) {
      const currency = this.profileService.userProfile.currency || 'EUR';
      this.columns.map((obj) => {
        if (obj.key === 'pricing') delete obj.optionsType;
      });
      this.data = {
        addons: [
          {
            name: this.translocoService.translate(
              `PROVISIONING_FILE.PROVISIONING.CART.TYPOLOGY.${this.typologyId.toUpperCase()}`
            ),
            quantity: {amount: 1},
            unitPrice: 0,
            totalPrice: 0,
            editPrice: 0
          },
          {
            name: this.translocoService.translate(
              'PROVISIONING_FILE.PROVISIONING.CART.FINAL_COST'
            ),
            quantity: false,
            unitPrice: null,
            totalPrice: 0,
            editPrice: 0
          }
        ],
        total: 0,
        currency,
        pricing: ''
      };
      this.rows = this.setCartCurrency();
      this.page.totalElements = this.rows.length || 0;
    } else {
      if (this.data) {
        const summaryRow = {
          name: this.translocoService.translate(
            'PROVISIONING_FILE.PROVISIONING.CART.FINAL_COST'
          ),
          quantity: false,
          unitPrice: null,
          totalPrice: this.data?.total,
          editPrice: this.onEdit ? this.data?.editTotal : this.data?.total // Mod dopo BE
        };
        this.data?.addons.push(summaryRow);
        this.rows = this.setCartCurrency();
        this.page.totalElements = this.rows.length || 0;
      }
    }
    this.loaded = true;
  }

  setCartCurrency() {
    if (this.data.addons)
      this.data.addons.map((row: any) => {
        row.currency = this.data.currency;
        if (row.quantity) row.pricing = this.data.pricing;
        return row;
      });

    return this.data.addons || [];
  }

  handleSubmitOpenCart() {
    this.profileService.openCart();
  }
}
