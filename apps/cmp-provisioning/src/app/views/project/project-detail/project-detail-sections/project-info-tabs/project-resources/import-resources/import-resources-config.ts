import {DynamicInputTypeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/dynamic-input-type.enum';
import {WidgetLayoutEnum} from '@/apps/cmp-provisioning/src/app/core/enums/widget-layout.enum';

export const importResourcesTemplate = {
  widget: [
    {
      layout: WidgetLayoutEnum.Paragraph,
      description:
        'PROVISIONING_FILE.PROJECT.DETAIL.TABS.RESOURCES.MODALS.IMPORT_RESOURCE.PARAGRAPHS'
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

export const columnsResourcesTable = [
  {
    label: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.RESOURCE_NAME',
    flexGrow: 2,
    key: 'name',
    refactorValue: null,
    sort: true,
    type: 'default',
    show: {
      value: true,
      disabled: true
    },
    tags: null
  },
  {
    label: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.TIPOLOGY',
    flexGrow: 2,
    key: 'typology.name', // TODO: usare la description per gestire un'eventuale traduzione ( attualmente è presente a db ma non restituta dal be )
    refactorValue: null,
    sort: true,
    type: 'default',
    show: {
      value: true,
      disabled: false
    },
    tags: null
  },
  {
    label: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.TAG',
    flexGrow: 2,
    key: 'tag',
    refactorValue: null,
    sort: true,
    type: 'arrayToString',
    show: {
      value: true,
      disabled: false
    },
    tags: null
  }
];

export const filterResourcesTable = {
  filters: [
    {
      name: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.TIPOLOGY',
      nameTranslate: true,
      key: 'typologyDescription',
      type: 'default',
      data: null
    },
    {
      name: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.TAG',
      nameTranslate: true,
      key: 'tag',
      type: 'stringSplit',
      data: null
    },
    {
      name: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.CREATION_DATE',
      nameTranslate: true,
      key: 'date',
      type: 'date',
      data: null
    },
    {
      name: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.EXPIRATION_DATE',
      nameTranslate: true,
      key: 'date',
      type: 'date',
      data: null
    }
  ]
};
