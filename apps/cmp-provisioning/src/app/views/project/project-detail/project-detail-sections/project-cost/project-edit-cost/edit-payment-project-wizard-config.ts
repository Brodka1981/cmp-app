import {DebitModeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/debit-mode.enum';
import {WidgetLayoutEnum} from '@/apps/cmp-provisioning/src/app/core/enums/widget-layout.enum';
import {WizardSummaryType} from '@/apps/cmp-provisioning/src/app/core/enums/wizard-summary-type.enum';

export const editPaymentProjectWizardConfig = {
  widget: [
    {
      layout: WidgetLayoutEnum.Cards,
      elements: [
        {
          summaryType: WizardSummaryType.Inputlabel,
          label:
            'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.2.DEBIT_MODE.WALLET.LABEL',
          description:
            'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.2.DEBIT_MODE.WALLET.INFO',
          icon: 'assets/icons/debit-mode-wallet.svg',
          input: {
            value: DebitModeEnum.Wallet,
            name: 'debitMode',
            required: true,
            checked: true
          }
        },
        {
          summaryType: WizardSummaryType.Inputlabel,
          label:
            'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.2.DEBIT_MODE.FINAL_BALANCE.LABEL',
          description:
            'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.2.DEBIT_MODE.FINAL_BALANCE.INFO',
          icon: 'assets/icons/debit-mode-final-balance.svg',
          input: {
            value: DebitModeEnum.FinalBalance,
            name: 'debitMode',
            required: true
          }
        }
      ]
    }
  ]
};
