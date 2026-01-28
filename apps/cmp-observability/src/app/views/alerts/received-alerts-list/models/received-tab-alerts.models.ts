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

export const tabConfig = {
  entity: 'tab-received-alerts',
  api: {
    endpoint: '/metrics/alerts/search?api-version=1.0',
    verb: 'get',
    service: 'monitoringservice',
    parameters: {
      page: 0,
      limit: 8,
      filters: [], //[{ "Filter": "chargeData", "Function": "between", "Values": { "From": '2024-01-01T00:00:00.000+01', "To": '2024-05-16T00:00:00+02:00' } }, { "Filter": "projectionType", "Function": "eq", "Values": "table" }],
      orders: [],
      search: '',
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
        key: 'state',
        name: 'ALERTS.ALERT_LIST.TABLE.STATE',
        path: 'state',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'meteringservice',
            endpoint: "/metrics/alerts/select?field='state'&api-version=1.0",
            data: [
              {
                key: null,
                name: null,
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
      },
      {
        key: 'serviceNumber',
        name: 'serviceNumber',
        path: 'serviceNumber',
        type: 'number_array_count',
        nameTranslate: true,
        filter_type: 'fromToNumber',
        filter_options: {
          items: {
            data: [
              {
                nameTranslate: false,
                disabled: false,
                manageType: {
                  operation: 1,
                  values: []
                }
              }
            ]
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: ''
        },
        readFE: true
      },
      {
        key: 'component',
        name: 'ALERTS.ALERT_LIST.TABLE.COMPONENT',
        path: 'component',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'meteringservice',
            endpoint:
              "/metrics/alerts/select?field='component'&api-version=1.0",
            data: [
              {
                key: null,
                name: null,
                nameTranslate: false,
                disabled: false,
                manageType: {
                  operation: 0,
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
      },
      {
        key: 'resourceTypology',
        name: 'ALERTS.ALERT_LIST.TABLE.RESOURCE',
        path: 'resourceTypology',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'meteringservice',
            endpoint:
              "/metrics/alerts/select?field='resourceTypology'&api-version=1.0",
            data: [
              {
                key: null,
                name: null,
                nameTranslate: false,
                disabled: false,
                manageType: {
                  operation: 0,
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
      },
      {
        key: 'metric',
        name: 'ALERTS.ALERT_LIST.TABLE.METRIC',
        path: 'metric',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'meteringservice',
            endpoint: "/metrics/alerts/select?field='metric'&api-version=1.0",
            data: [
              {
                key: null,
                name: null,
                nameTranslate: false,
                disabled: false,
                manageType: {
                  operation: 0,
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
      },
      {
        key: 'lastReception',
        name: 'ALERTS.ALERT_LIST.TABLE.LAST_RECEPTION',
        path: 'lastReception',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_function: 'between',
        filter_options: {
          items: {
            endPoint: null,
            data: [
              {
                key: '1',
                name: 'calendar',
                nameTranslate: false,
                disabled: true,
                manageType: null,
                type: 'calendar',
                minDate: '',
                maxDate: ''
              }
            ]
          },
          valueSelected: null,
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'FILTER_TABLE.DATE_PLACEHOLDER',
          state: 'default',
          singleDatePicker: false,
          isDisabled: false
        },
        readFE: true
      },
      {
        key: 'lastActivation',
        name: 'ALERTS.ALERT_LIST.TABLE.LAST_ACTIVATION',
        path: 'lastActivation',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_function: 'between',
        filter_options: {
          items: {
            endPoint: null,
            data: [
              {
                key: '1',
                name: 'calendar',
                nameTranslate: false,
                disabled: true,
                manageType: null,
                type: 'calendar',
                minDate: '',
                maxDate: ''
              }
            ]
          },
          valueSelected: null,
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'FILTER_TABLE.DATE_PLACEHOLDER',
          state: 'default',
          singleDatePicker: false,
          isDisabled: false
        },
        readFE: true
      },
      {
        key: 'creationDate',
        name: 'ALERTS.ALERT_LIST.TABLE.CREATION_DATE',
        path: 'creationDate',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_function: 'between',
        filter_options: {
          items: {
            endPoint: null,
            data: [
              {
                key: '1',
                name: 'calendar',
                nameTranslate: false,
                disabled: true,
                manageType: null,
                type: 'calendar',
                minDate: '',
                maxDate: ''
              }
            ]
          },
          valueSelected: null,
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'FILTER_TABLE.DATE_PLACEHOLDER',
          state: 'default',
          singleDatePicker: false,
          isDisabled: false
        },
        readFE: true
      },
      {
        key: 'lastEdit',
        name: 'ALERTS.ALERT_LIST.TABLE.LAST_EDIT',
        path: 'lastEdit',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_function: 'between',
        filter_options: {
          items: {
            endPoint: null,
            data: [
              {
                key: '1',
                name: 'calendar',
                nameTranslate: false,
                disabled: true,
                manageType: null,
                type: 'calendar',
                minDate: '',
                maxDate: ''
              }
            ]
          },
          valueSelected: null,
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'FILTER_TABLE.DATE_PLACEHOLDER',
          state: 'default',
          singleDatePicker: false,
          isDisabled: false
        },
        readFE: true
      }
    ],
    search: {
      keys: [''],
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
      label: 'ALERTS.ALERT_LIST.TABLE.CREATED_ALERT_NAME',
      flexGrow: 2,
      width: 100,
      frozenLeft: true,
      frozenRight: false,
      key: 'eventName',
      refactorValue: null,
      sort: true,
      type: 'optionalLink',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: [],
      endPoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.ALERT_ID',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'id',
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
      label: 'ALERTS.ALERT_LIST.TABLE.SERVICE_NAME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'serviceName',
      refactorValue: null,
      sort: true,
      type: 'optionalLink',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.COMPONENT',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'component',
      refactorValue: null,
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
      label: 'ALERTS.ALERT_LIST.TABLE.RESOURCE',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'resourceTypology',
      refactorValue: null,
      sort: true,
      type: 'resourceTypology',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.METRIC',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'metric',
      refactorValue: null,
      sort: true,
      type: 'resourceTypology',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.RECEPTION_DATE_TIME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'lastReception',
      refactorValue: null,
      sort: true,
      type: 'date',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null,
      optionsType: {
        format: 'L LTS'
      }
    },
    {
      flexGrow: 1,
      width: 100,
      frozenLeft: false,
      frozenRight: true,
      key: '',
      sort: false,
      type: 'moreCTAs',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [
        {
          key: 'detail',
          icon: 'arrow-right',
          endpoint: '{id}'
        }
      ]
    }
  ],
  actions: [],
  emptyTemplate: {
    titles: [
      {
        label: 'ALERTS.ALERT_LIST.EMPTY_TEMPLATE.RECEIVED_ROW1',
        classCustom: 'fw-bold'
      },
      {
        label: 'ALERTS.ALERT_LIST.EMPTY_TEMPLATE.RECEIVED_ROW2',
        classCustom: ''
      }
    ],
    buttons: [],
    icon: 'statistics'
  },
  modal: {}
};
