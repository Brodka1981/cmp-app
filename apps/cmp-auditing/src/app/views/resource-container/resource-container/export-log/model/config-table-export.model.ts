import {disable} from '@rxweb/reactive-form-validators';

export const modalExcelOptions = [
  {
    id: 1,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_CHARGE_FILTERED',
    nameTranslate: true,
    checked: false
  },
  {
    id: 2,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_CHARGE_SELECTED',
    nameTranslate: true,
    checked: false
  },
  {
    id: 3,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_ROW_ALL_AMOUNT',
    nameTranslate: true,
    checked: true
  }
];

export const modalExcelColumnOptions = [
  {
    id: 4,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_SHOW_COLUMNS',
    nameTranslate: true,
    checked: false
  },
  {
    id: 5,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_ALL_COLUMNS',
    nameTranslate: true,
    checked: true
  }
];

//Da vedere OPA data actions

export const config = {
  entity: 'export-data-push',
  api: {
    endpoint: '/web/audit/jobs/search?api-version=1.0',
    verb: 'get',
    service: 'deployment',
    parameters: {
      page: 0,
      limit: 8,
      filters: [],
      orders: [],
      search: '',
      externalPaging: true,
      externalSorting: true,
      dataLimits: [
        {
          name: '8',
          value: 8
        },
        {
          name: '15',
          value: 15
        },
        {
          name: '25',
          value: 25
        },
        {
          name: '50',
          value: 50
        }
      ]
    }
  },
  filters: {
    data: [
      {
        key: 'typology',
        name: 'AUDITING.PUSH.EXPORT_LIST.VALUES.SERVICE_TYPOLOGY',
        path: 'typology',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint: '/web/audit/jobs/select?field=typology&api-version=1.0',
            data: [
              {
                key: '',
                name: '',
                nameTranslate: false,
                disabled: false,
                manageType: {
                  operation: 1,
                  value: null,
                  values: [],
                  rangeValues: null
                },
                type: null
              }
            ]
          },
          valueSelected: null,
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'FILTER_TABLE.SELECT_FILTER',
          state: null,
          singleDatePicker: null,
          isDisabled: null
        },
        readFE: true
      }
    ],
    search: {
      keys: ['serviceCategory'],
      name: 'FILTER_TABLE.SEARCH_PLACEHOLDER'
    },
    manageColumns: true
  },
  multipleActions: [
    {
      name: 'RECEIVED_ALERTS.XLS',
      key: 'export',
      endpoint:
        '/api/v1/user/deployments/typology/{typologyId}/export-deployments',
      service: 'deployment',
      verb: 'get',
      tame: null,
      disabled: false,
      opaPropertyName: null
    }
  ],
  excelOptions: {
    rows: []
  },
  columns: [
    {
      label: 'AUDITING.PUSH.EXPORT_LIST.VALUES.SERVICE_CATEGORY',
      flexGrow: 2,
      width: 100,
      frozenLeft: true,
      frozenRight: false,
      key: 'category',
      refactorValue: null,
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: [],
      endPoint: '{id}'
    },
    {
      label: 'AUDITING.PUSH.EXPORT_LIST.VALUES.SERVICE_TYPOLOGY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'typology',
      refactorValue: false,
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'AUDITING.PUSH.EXPORT_LIST.VALUES.SERVICE_NAME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'name',
      refactorValue: false,
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    }
  ],
  actions: [],
  emptyTemplate: {},
  modal: {}
};
