import {DebitModeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/debit-mode.enum';
import {WidgetLayoutEnum} from '@/apps/cmp-provisioning/src/app/core/enums/widget-layout.enum';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  UntypedFormBuilder
} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';
import {WidgetHostDirective} from '../../../../../../core/directive/widget-host/widget-host.directive';
import {editPaymentProjectWizardConfig} from './edit-payment-project-wizard-config';

@Component({
  selector: 'aru-project-edit-cost',
  templateUrl: './project-edit-cost.component.html',
  styleUrls: ['./project-edit-cost.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [
    TranslocoModule,
    FormsModule,
    ReactiveFormsModule,
    WidgetHostDirective,
    SharedLibModule
  ]
})
export class ProjectEditCostComponent implements OnInit {
  private fb = inject(UntypedFormBuilder);

  @Input() projectDetail: any;
  @Output() editFormValue = new EventEmitter();
  @Output() disabledConfirm = new EventEmitter();

  readonly DebitModeEnum = DebitModeEnum;
  selectedPayment!: DebitModeEnum;
  template = editPaymentProjectWizardConfig.widget;
  formData!: any;
  showAlert = false;

  constructor() {
    this.formData = this.fb.group({});
  }

  ngOnInit(): void {
    if (this.projectDetail.debitMode === DebitModeEnum.FinalBalance) {
      this.selectedPayment = DebitModeEnum.FinalBalance;
    } else if (this.projectDetail.debitMode === DebitModeEnum.Wallet) {
      this.selectedPayment = DebitModeEnum.Wallet;
    }
    const card = this.template.find((w) => w.layout == WidgetLayoutEnum.Cards);
    if (card) {
      card.elements.forEach((element) => {
        if (element.input.value === this.projectDetail.debitMode) {
          element.input.checked = true;
        } else {
          element.input.checked = false;
        }
      });
    }
  }

  updateSelectedPayment(value: any) {
    if (this.projectDetail.debitMode !== value) {
      this.showAlert = true;
      this.disabledConfirm.emit('btn-primary');
    } else {
      this.showAlert = false;
      this.disabledConfirm.emit('btn-primary btn-disabled');
    }
    this.selectedPayment = value;
    this.editFormValue.emit(this.formData.value[0]);
  }
}
