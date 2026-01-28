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

export const config = {
  entity: 'chargeTab',
  api: {
    endpoint:
      '/charges/search?projection=table&project={resourceId}&api-version=1.0',
    verb: 'get',
    service: 'billingservice',
    parameters: {
      page: 0,
      limit: 8,
      filters: [
        {
          Filter: 'chargeData',
          Function: 'between',
          Values: {
            From: '2024-01-01T00:00:00+02:00',
            To: '2024-05-16T00:00:00+02:00'
          }
        }
      ],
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
        name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.CATEGORY',
        path: 'category',
        type: 'objectId_single_value',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint:
              '/charges/select?field=category&project={resourceId}&api-version=1.0',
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
        name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.TIPOLOGY',
        path: 'typology',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint:
              '/charges/select?field=typology&project={resourceId}&api-version=1.0',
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
        key: 'dataCenter',
        name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.POSITION',
        path: 'dataCenter',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint:
              '/charges/select?field=dataCenter&project={resourceId}&api-version=1.0',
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
        key: 'chargeData',
        name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.DATE',
        path: 'chargeData',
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
    manageColumns: true,
    loadContext: true,
    selectionType: 'none'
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
      label: 'BILLING.CHARGE.LIST_TABLE.HEADER_COLUMN.NAME',
      flexGrow: 2,
      width: 100,
      frozenLeft: true,
      frozenRight: false,
      key: 'name',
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
      label: 'BILLING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY',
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
      label: 'BILLING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'tipology',
      refactorValue: null,
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null,
      optionsType: {
        crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
      }
    },
    {
      label: 'BILLING.CHARGE.LIST_TABLE.HEADER_COLUMN.DATA_CENTER',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'dataCenter',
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
      label: 'BILLING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'chargeData',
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
      label: 'BILLING.CHARGE.LIST_TABLE.HEADER_COLUMN.QUANTITY',
      flexGrow: 2,
      width: 100,
      frozenLeft: false,
      frozenRight: false,
      key: 'quantity',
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
    },
    {
      label: 'BILLING.CHARGE.LIST_TABLE.HEADER_COLUMN.TOTAL_PRICE',
      flexGrow: 2,
      width: 100,
      frozenLeft: false,
      frozenRight: false,
      key: 'totalPrice',
      refactorValue: null,
      sort: false,
      type: 'currency',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null,
      optionsType: {
        currency: 'currency'
      }
    },
    {
      label: null,
      flexGrow: 1,
      width: 100,
      frozenLeft: false,
      frozenRight: true,
      key: '',
      refactorValue: null,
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
          icon: 'arrow-right'
        }
      ],
      endPoint: null
    }
  ],
  actions: [
    {
      name: 'PROVISIONING.VPC_TABLE.MORE_ACTION.MANAGE',
      key: 'detail',
      opaPropertyName: null,
      icon: 'arrow-right'
    }
  ],
  emptyTemplate: {
    titles: [
      {
        label: 'BILLING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_1',
        classCustom: 'fw-bold'
      },
      {
        label: 'BILLING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_2'
      }
    ],
    buttons: [],
    icon: 'wallet.svg'
  },
  modal: {}
};
