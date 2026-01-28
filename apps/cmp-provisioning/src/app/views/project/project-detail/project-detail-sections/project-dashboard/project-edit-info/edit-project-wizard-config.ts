import {DynamicInputTypeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/dynamic-input-type.enum';
import {WidgetLayoutEnum} from '@/apps/cmp-provisioning/src/app/core/enums/widget-layout.enum';
import {WizardSummaryType} from '@/apps/cmp-provisioning/src/app/core/enums/wizard-summary-type.enum';

export const editProjectWizardConfig = {
  widget: [
    {
      layout: WidgetLayoutEnum.Form,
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
              url: '/web/projects/validate?id={{ deploymentId }}',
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
            label:
              'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.DEFAULT_PROJECT.LABEL',
            description:
              'PROVISIONING_FILE.PROJECT.CREATE.ACCORDIONS.1.FORM_FIELDS.DEFAULT_PROJECT.DESCRIPTION',
            params: {name: '{{ projectName }}'}
          }
        }
      ]
    }
  ]
};
