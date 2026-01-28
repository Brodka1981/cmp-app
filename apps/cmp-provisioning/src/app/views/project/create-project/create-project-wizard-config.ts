import {DynamicInputTypeEnum} from '../../../core/enums/dynamic-input-type.enum';
import {WidgetLayoutEnum} from '../../../core/enums/widget-layout.enum';
import {WizardSummaryType} from '../../../core/enums/wizard-summary-type.enum';

export const createProjectWizardConfig = {
  title: 'PROVISIONING_FILE.PROJECT.CREATE.PAGE.TITLE',
  steps: [
    {
      title: 'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.INFO.TITLE',
      hideIndex: true,
      widget: [
        {
          layout: WidgetLayoutEnum.Form,
          description:
            'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.INFO.DESCRIPTION',
          elements: [
            {
              summaryType: WizardSummaryType.InputValue,
              label:
                'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.PROJECT.LABEL',
              input: {
                key: 'name',
                type: DynamicInputTypeEnum.Text,
                required: true,
                placeholder:
                  'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.PROJECT.PLACEHOLDER',
                minLength: 4,
                maxLength: 50,
                pattern: [
                  {pattern: '^[a-z\\d-]{0,50}$'},
                  {startEndWith: '^(?!-).*[^-]$'},
                  {lowerCaseLetter: '[a-z]'}
                ],
                patternInfo:
                  'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.PROJECT.FILL_INFO',
                validationBE: {
                  verb: 'post',
                  service: 'deployment',
                  url: '/web/projects/validate',
                  body: 'provisioning',
                  filterErrorByKey: 'Name'
                },
                errors: {
                  required:
                    'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.PROJECT.ERRORS_MESSAGE.REQUIRED',
                  pattern:
                    'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.PROJECT.ERRORS_MESSAGE.PATTERN',
                  startEndWith:
                    'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.PROJECT.ERRORS_MESSAGE.STARTENDWITH',
                  lowerCaseLetter:
                    'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.PROJECT.ERRORS_MESSAGE.LOWERCASELETTER',
                  minlength:
                    'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.PROJECT.ERRORS_MESSAGE.MINLENGTH',
                  alreadyExist:
                    'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.PROJECT.ERRORS_MESSAGE.ALREADY_EXIST'
                }
              }
            },
            {
              label:
                'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.DESCRIPTION.LABEL',
              optionLabel:
                'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.OPTIONAL_LABEL',
              input: {
                key: 'description',
                type: DynamicInputTypeEnum.TextArea,
                required: false,
                placeholder:
                  'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.DESCRIPTION.PLACEHOLDER',
                minLength: 4,
                maxLength: 1200,
                patternInfo:
                  'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.DESCRIPTION.FILL_INFO',
                errors: {
                  minlength:
                    'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.DESCRIPTION.ERRORS_MESSAGE.MINLENGTH'
                },
                rows: 3
              }
            },
            {
              summaryType: WizardSummaryType.LengthWithLabel,
              label:
                'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.TAG.LABEL',
              optionLabel:
                'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.OPTIONAL_LABEL',
              input: {
                key: 'tag',
                type: DynamicInputTypeEnum.Tag,
                placeholder:
                  'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.TAG.PLACEHOLDER2',
                secondaryPlaceholder:
                  'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.TAG.PLACEHOLDER',
                maxItems: 5,
                minLength: 4,
                maxLength: 20,
                separatorKeysCode: [32] /* spazio */,
                pattern: '^[A-Za-z\\d-]+$',
                patternInfo:
                  'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.TAG.FILL_INFO',
                validationBE: {
                  verb: 'post',
                  service: 'deployment',
                  url: '/web/projects/validate',
                  body: 'provisioning',
                  filterErrorByKey: 'Tag'
                },
                errors: {
                  pattern:
                    'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.TAG.ERRORS_MESSAGE.PATTERN',
                  minlength:
                    'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.TAG.ERRORS_MESSAGE.MINLENGTH'
                }
              }
            },
            {
              summaryType: WizardSummaryType.CustomLabel,
              customLabel:
                'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.DEFAULT_PROJECT.RECAP_LABEL',
              input: {
                key: 'defaultProject',
                type: DynamicInputTypeEnum.Checkbox,
                params: {name: '{{ projectName }}'},

                value: false,
                label:
                  'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.DEFAULT_PROJECT.LABEL',
                description:
                  'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.DEFAULT_PROJECT.DESCRIPTION'
              }
            }
          ]
        },
        {
          layout: WidgetLayoutEnum.Message,
          type: 'info',
          title:
            'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.ALERT_MESSAGE.TITLE',
          description:
            'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.ALERT_MESSAGE.DESCRIPTION',
          direction: 'vertical'
        }
      ],
      nextbuttonlabel: 'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.BTN.NEXT'
    }
    // {
    //   title: 'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.2.INFO.TITLE',
    //   widget: [
    //     {
    //       layout: WidgetLayoutEnum.Paragraph,
    //       description:
    //         'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.2.INFO.DESCRIPTION',
    //     },
    //     {
    //       layout: WidgetLayoutEnum.Cards,
    //       elements: [
    //         {
    //           summaryType: WizardSummaryType.Inputlabel,
    //           label:
    //             'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.2.DEBIT_MODE.WALLET.LABEL',
    //           description:
    //             'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.2.DEBIT_MODE.WALLET.INFO',
    //           icon: 'assets/icons/debit-mode-wallet.svg',
    //           input: {
    //             value: DebitModeEnum.Wallet,
    //             key: 'debitMode',
    //             required: true,
    //             checked: true,
    //           },
    //         },
    //         {
    //           summaryType: WizardSummaryType.Inputlabel,
    //           label:
    //             'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.2.DEBIT_MODE.FINAL_BALANCE.LABEL',
    //           description:
    //             'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.2.DEBIT_MODE.FINAL_BALANCE.INFO',
    //           icon: 'assets/icons/debit-mode-final-balance.svg',
    //           input: {
    //             value: DebitModeEnum.FinalBalance,
    //             key: 'debitMode',
    //             required: true,
    //           },
    //         },
    //       ],
    //     },
    //   ],
    //   nextbuttonlabel: {
    //     it: 'Prosegui',
    //     en: 'Continue',
    //   },
    // },
  ],
  recap: {
    savebuttonlabel: 'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.BTN.CREATE'
  }
};
