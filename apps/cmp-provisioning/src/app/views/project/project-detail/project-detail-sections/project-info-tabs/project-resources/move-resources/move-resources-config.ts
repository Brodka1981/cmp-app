import {DynamicInputTypeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/dynamic-input-type.enum';
import {WidgetLayoutEnum} from '@/apps/cmp-provisioning/src/app/core/enums/widget-layout.enum';

export const moveResourcesTemplate = {
  widget: [
    {
      layout: WidgetLayoutEnum.Paragraph,
      description:
        'PROVISIONING_FILE.PROJECT.DETAIL.TABS.RESOURCES.MODALS.MOVE_RESOURCE.DESCRIPTION',
      listStyle: 'dots',
      list: []
    },
    {
      layout: WidgetLayoutEnum.Paragraph,
      description:
        'PROVISIONING_FILE.PROJECT.DETAIL.TABS.RESOURCES.MODALS.MOVE_RESOURCE.PARAGRAPHS'
    },
    {
      layout: WidgetLayoutEnum.Form,
      elements: [
        {
          label:
            'PROVISIONING_FILE.PROJECT.DETAIL.TABS.RESOURCES.MODALS.IMPORT_RESOURCE.FORM_FIELDS.PROJECTS.LABEL',
          input: {
            key: 'project',
            type: DynamicInputTypeEnum.Select,
            required: true,
            placeholder:
              'PROVISIONING_FILE.PROJECT.DETAIL.TABS.RESOURCES.MODALS.IMPORT_RESOURCE.FORM_FIELDS.PROJECTS.PLACEHOLDER',
            onModal: true,
            api: {
              service: 'project',
              verb: 'get',
              url: '/api/v1/user/projects'
            }
          }
        }
      ]
    }
  ]
};
