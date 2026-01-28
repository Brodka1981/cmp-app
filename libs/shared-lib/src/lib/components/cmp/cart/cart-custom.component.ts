import {
  CUSTOM_ELEMENTS_SCHEMA,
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
import {PageModel} from '../../../core/models/page.model';
import {User} from '../../../core/models/user.model';
import {ProfileService} from '../../../services/profile/profile.service';
import {ButtonComponent} from '../../button/button.component';
import {TableComponent} from '../../table-master/table/table.component';
import {CmpCartSummaryComponent} from './cart-summary/cart-summary.component';
import {ManageModeEnum} from './enum/mange-mode-enum';
import {tableCartCreate, tableCartEdit} from './model/config-cart.model';

@Component({
  selector: 'cmp-cart',
  templateUrl: './cart-custom.component.html',
  styleUrls: ['./cart-custom.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    TranslocoModule,
    ButtonComponent,
    CmpCartSummaryComponent,
    TableComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpCartComponent implements OnInit, OnChanges {
  private translocoService = inject(TranslocoService);
  private cdRef = inject(ChangeDetectorRef);
  private profileService = inject(ProfileService);

  // --SET DEFAULT PROVISIONING--
  @Input() defaultTableProvisioning: boolean = false;
  @Input() defaultSummaryProvisioning: boolean = false;
  @Input() parsingMode: string = '';
  @Input() typologyId: string = '';
  @Input() unpay = false;
  @Input() show: boolean = false;
  //-----------------------------

  @Input() tableConf: any;
  @Input() data: any;
  @Input() enable = false;
  @Input() showDetail: boolean = true;
  @Input() readTransloco: any = 'SHELL_FILE';
  @Output() cartConfirm = new EventEmitter();
  @Output() cartCancel = new EventEmitter();

  btnDetailsLabel: string = 'CART.MORE_INFO';
  loaded = false;
  onEdit = false;
  isOpen = false;
  rows: any[] = [];
  columns: any[] = [];
  page = new PageModel();
  pageLimitOptions = [
    {value: 8, name: 8},
    {value: 15, name: 15},
    {value: 25, name: 25},
    {value: 50, name: 50}
  ];

  user: User;

  constructor() {
    this.user = this.profileService.userProfile;
    this.page.pageNumber = 0;
    this.page.size = 1000;
  }

  ngOnInit(): void {
    //this.initCartDataTable();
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
      this.btnDetailsLabel = 'CART.MORE_INFO';
    } else {
      this.isOpen = true;
      this.btnDetailsLabel = 'CART.LESS_INFO';
    }
  }

  hideDetails() {
    this.isOpen = false;
    return (this.btnDetailsLabel = 'CART.MORE_INFO');
  }

  initCartDataTable() {
    if (this.defaultTableProvisioning) this.setDefaultProvisioning();
    else this.setDefault();
  }

  setDefault() {
    this.columns = this.tableConf.columns;
    this.rows = this.setCartCurrency();
    this.page.totalElements = this.rows.length || 0;
    this.loaded = true;
  }

  setDefaultProvisioning() {
    this.onEdit = this.parsingMode === ManageModeEnum.Edit;
    this.columns = this.onEdit
      ? tableCartEdit.columns
      : tableCartCreate.columns;
    if (this.unpay) {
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
        currency: this.user?.currency || 'EUR',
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
}
