export const modalExcelOptions = [
  {
    id: 1,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_RESOURCE_FILTERED',
    nameTranslate: true,
    checked: false
  },
  {
    id: 2,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_RESOURCE_SELECTED',
    nameTranslate: true,
    checked: false
  },
  {
    id: 3,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_ROW_ALL',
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

export const config = {
  entity: 'services',
  api: {
    endpoint: '/services/search?projection=table&active=true&api-version=1.0',
    verb: 'get',
    service: 'billingservice',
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
        key: 'category',
        name: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.CATEGORY',
        path: 'category',
        type: 'objectId_single_value',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint: '/services/select?field=category&api-version=1.0',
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
        key: 'typology',
        name: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY',
        path: 'typology',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint: '/services/select?field=typology&api-version=1.0',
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
        key: 'billingFrequency',
        name: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.BILLING_FREQUENCY',
        path: 'billingFrequency',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint: '/services/select?field=billingFrequency&api-version=1.0',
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
        key: 'firstActivation',
        name: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.FIRST_ACTIVATION',
        path: 'firstActivation',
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
      keys: ['category'],
      name: 'FILTER_TABLE.SEARCH_PLACEHOLDER'
    },
    manageColumns: true
  },
  multipleActions: [
    {
      name: 'BILLING.XLS',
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
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.NAME',
      flexGrow: 2,
      width: 100,
      frozenLeft: true,
      frozenRight: false,
      key: 'name',
      refactorValue: null,
      sort: true,
      type: 'link',
      optionsType: {opaKey: 'resourceDetail'},
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: []
    },
    {
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.CATEGORY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'category',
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
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'typology',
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
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.BILLING_FREQUENCY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'billingFrequency',
      refactorValue: null,
      sort: true,
      type: 'date',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.FIRST_ACTIVATION',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'firstActivation',
      refactorValue: null,
      sort: true,
      type: 'date',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    }
  ],
  actions: [
    {name: 'BILLING_FILE.DETAIL', key: 'detail', deploymentParentId: false}
  ],
  emptyTemplate: {
    titles: [
      {
        label:
          'BILLING.SERVICE.EMPTY_TEMPLATE_TABLE.ACTIVE_SERVICES.TITLE.ROW_1',
        classCustom: 'fw-bold'
      },
      {
        label:
          'BILLING.SERVICE.EMPTY_TEMPLATE_TABLE.ACTIVE_SERVICES.TITLE.ROW_2',
        classCustom: ''
      }
    ]
  },
  modal: {}
};

export const configAll = {
  entity: 'servicesAll',
  api: {
    endpoint: '/services/search?projection=table&active=false&api-version=1.0',
    verb: 'get',
    service: 'billingservice',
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
        key: 'category',
        name: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.CATEGORY',
        path: 'category',
        type: 'objectId_single_value',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint: '/services/select?field=category&api-version=1.0',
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
        key: 'typology',
        name: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY',
        path: 'typology',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint: '/services/select?field=typology&api-version=1.0',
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
        key: 'billingFrequency',
        name: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.BILLING_FREQUENCY',
        path: 'billingFrequency',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint: '/services/select?field=billingFrequency&api-version=1.0',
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
        key: 'firstActivation',
        name: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.FIRST_ACTIVATION',
        path: 'firstActivation',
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
        key: 'validUntil',
        name: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.VALID_UNTIL',
        path: 'validUntil',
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
        key: 'state',
        name: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.BILLING_FREQUENCY',
        path: 'state',
        type: 'mumber_array_count',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint: '/services/select?field=state&api-version=1.0',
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
      }
    ],
    search: {
      keys: ['category'],
      name: 'FILTER_TABLE.SEARCH_PLACEHOLDER'
    },
    manageColumns: true
  },
  multipleActions: [
    {
      name: 'BILLING.XLS',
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
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.NAME',
      flexGrow: 2,
      width: 100,
      frozenLeft: true,
      frozenRight: false,
      key: 'name',
      refactorValue: null,
      sort: true,
      type: 'link',
      optionsType: {opaKey: 'resourceDetail'},
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: [],
      endPoint: '{id}'
    },
    {
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.CATEGORY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'category',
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
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'typology',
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
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.BILLING_FREQUENCY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'billingFrequency',
      refactorValue: null,
      sort: true,
      type: 'date',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.FIRST_ACTIVATION',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'firstActivation',
      refactorValue: null,
      sort: true,
      type: 'date',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.VALID_UNTIL',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'validUntil',
      refactorValue: null,
      sort: true,
      type: 'date',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'BILLING.SERVICE.LIST_TABLE.HEADER_COLUMN.STATE',
      flexGrow: 2,
      width: 100,
      frozenLeft: false,
      frozenRight: false,
      key: 'state',
      refactorValue: null,
      sort: false,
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
  actions: [
    {
      name: 'BILLING_FILE.DETAIL',
      key: 'resourceDetail',
      deploymentParentId: false
    }
  ],
  emptyTemplate: {
    titles: [
      {
        label: 'BILLING.SERVICE.EMPTY_TEMPLATE_TABLE.ALL_SERVICES.TITLE.ROW_1',
        classCustom: 'fw-bold'
      },
      {
        label: 'BILLING.SERVICE.EMPTY_TEMPLATE_TABLE.ALL_SERVICES.TITLE.ROW_2',
        classCustom: ''
      }
    ]
  },
  modal: {}
};
