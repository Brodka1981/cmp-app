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
  entity: 'charge-detail',
  api: {
    endpoint:
      '/charges/search?projection=tableDetail&filter=name:eq({name})&filter=category:eq({category})&filter=dateCharge:eq({dataCharge})&api-version=1.0',
    verb: 'get',
    service: 'billingservice',
    parameters: {
      page: 0,
      limit: 8,
      filters: [
        /* {
          Filter: 'chargeData',
          Function: 'between',
          Values: {
            From: '2024-01-01T00:00:00+02:00',
            To: '2024-05-16T00:00:00+02:00'
          }
        } */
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
        key: 'project',
        name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PROJECT',
        path: 'project',
        type: 'objectId_single_value',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint:
              '/charges/select?field=project&Detail=true&Name={name}&Category={category}&DateCharges={dataCharge}&api-version=1.0',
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
        key: 'billingTiming',
        name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.BILLING_TIMING',
        path: 'billingTiming',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint:
              '/charges/select?field=billingTiming&Detail=true&Name={name}&Category={category}&DateCharges={dataCharge}&api-version=1.0',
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
        key: 'paymentMethod',
        name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PAYMENT_METHOD',
        path: 'paymentMethod',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint:
              '/charges/select?field=paymentMethod&Detail=true&Name={name}&Category={category}&DateCharges={dataCharge}&api-version=1.0',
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
        key: 'billingPeriod',
        name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.BILLING_PERIOD',
        path: 'billingPeriod',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint:
              '/charges/select?field=billingPeriod&Detail=true&Name={name}&Category={category}&DateCharges={dataCharge}&api-version=1.0',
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
        key: 'paymentStatus',
        name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PAYMENT_STATUS',
        path: 'paymentStatus',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'billingservice',
            endpoint:
              '/charges/select?field=paymentStatus&Detail=true&Name={name}&Category={category}&DateCharges={dataCharge}&api-version=1.0',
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
      label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.ID',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'id',
      sort: true,
      type: 'default',
      show: {
        value: false,
        disabled: false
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
        value: false,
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
      key: 'tipology',
      refactorValue: null,
      sort: true,
      type: 'default',
      show: {
        value: false,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.UNIT_PRICE',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'unitPrice',
      sort: true,
      type: 'currency',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      optionsType: {currency: 'currency'}
    },
    {
      label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PROJECT',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'projectName',
      sort: true,
      type: 'default',
      show: {
        value: false,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.BILLING_TIMING',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'billingTiming',
      sort: true,
      type: 'default',
      optionsType: {
        crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
      },
      show: {
        value: false,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PAYMENT_METHOD',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'paymentMethod',
      sort: true,
      type: 'default',
      optionsType: {
        crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
      },
      show: {
        value: false,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.BILLING_PERIOD',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'billingPeriod',
      sort: true,
      type: 'default',
      optionsType: {
        crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
      },
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'chargeData',
      sort: true,
      type: 'date',
      show: {
        value: false,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.HOUR',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'chargeHour',
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PAYMENT_STATUS',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'paymentStatus',
      sort: true,
      type: 'default',
      optionsType: {
        crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
      },
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    }
  ],
  actions: [],
  emptyTemplate: {
    icon: 'wallet',
    titles: [
      {
        label: 'BILLING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_1',
        classCustom: 'fw-bold'
      },
      {
        label: 'BILLING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_2',
        classCustom: ''
      }
    ],
    buttons: []
  },
  modal: {}
};

// export const config = {
//   configTemplateTable: {
//     entity: 'charge-detail',
//     api: {
//       endpoint: 'request',
//       parameters: {
//         page: 0,
//         limit: 5,
//         filters: [],
//         orders: [],
//         search: ''
//       }
//     },
//     filters: {
//       data: [],
//       search: {}
//     },
//     multipleActions: [
//       {
//         name: 'EXPORT_XLS',
//         key: 'export',
//         endpoint: 'export-projects-to-excel',
//         disabled: false
//       }
//     ],
//     excelOptions: {
//       rows: [],
//       columns: []
//     },
//     actions: [],
//     columns: [],
//     emptyTemplate: {
//       icon: 'wallet.svg',
//       titles: [
//         {
//           label: 'BILLING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_1',
//           classCustom: 'fw-bold'
//         },
//         {
//           label: 'BILLING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_2',
//           classCustom: ''
//         }
//       ],
//       buttons: []
//     }
//   },
//   columnsTemp: [
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.ID',
//       flexGrow: 2,
//       width: 300,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'id',
//       sort: true,
//       type: 'default',
//       show: {
//         value: false,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.NAME',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: true,
//       frozenRight: false,
//       key: 'name',
//       sort: true,
//       type: 'default',
//       show: {
//         value: true,
//         disabled: true
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.CATEGORY',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'category',
//       sort: true,
//       type: 'default',
//       show: {
//         value: false,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.TIPOLOGY',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'tipology',
//       sort: true,
//       type: 'default',
//       optionsType: {
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
//        },
//       show: {
//         value: false,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.UNIT_PRICE',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'unitPrice',
//       sort: true,
//       type: 'currency',
//       show: {
//         value: true,
//         disabled: false
//       },
//       tags: [],
//       more: [],
//       optionsType: {currency: 'currency'}
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PROJECT',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'projectName',
//       sort: true,
//       type: 'default',
//       show: {
//         value: false,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.BILLING_TIMING',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'billingTiming',
//       sort: true,
//       type: 'default',
//       optionsType: {
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
//        },
//       show: {
//         value: false,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PAYMENT_METHOD',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'paymentMethod',
//       sort: true,
//       type: 'default',
//       optionsType: {
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
//        },
//       show: {
//         value: false,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.BILLING_PERIOD',
//       flexGrow: 2,
//       width: 250,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'billingPeriod',
//       sort: true,
//       type: 'default',
//       optionsType: {
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
//        },
//       show: {
//         value: true,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'chargeData',
//       sort: true,
//       type: 'date',
//       show: {
//         value: false,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.HOUR',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'chargeHour',
//       sort: true,
//       type: 'default',
//       show: {
//         value: true,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PAYMENT_STATUS',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'paymentStatus',
//       sort: true,
//       type: 'default',
//       optionsType: {
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
//        },
//       show: {
//         value: true,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     }
//   ],
//   columns: [
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.NAME',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: true,
//       frozenRight: false,
//       key: 'name',
//       sort: true,
//       type: 'default',
//       show: {
//         value: true,
//         disabled: true
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.UNIT_PRICE',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'unitPrice',
//       sort: true,
//       type: 'currency',
//       show: {
//         value: true,
//         disabled: false
//       },
//       tags: [],
//       more: [],
//       optionsType: {currency: 'currency'}
//     },
// /*     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PROJECT',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'projectName',
//       sort: true,
//       type: 'default',
//       show: {
//         value: false,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     }, */
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.BILLING_PERIOD',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'billingPeriod',
//       sort: true,
//       type: 'default',
//       optionsType: {
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
//        },
//       show: {
//         value: true,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.HOUR',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'chargeHour',
//       sort: true,
//       type: 'default',
//       show: {
//         value: true,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     },
//     {
//       label: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PAYMENT_STATUS',
//       flexGrow: 2,
//       width: 200,
//       frozenLeft: false,
//       frozenRight: false,
//       key: 'paymentStatus',
//       sort: true,
//       type: 'default',
//       optionsType: {
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES'
//        },
//       show: {
//         value: true,
//         disabled: false
//       },
//       tags: [],
//       more: []
//     }
//   ],
//   pageNumber: 0,
//   size: 8,
//   filterData: {
//     sorts: [],
//     filters: [],
//     search: '',
//     externalPaging: true,
//     externalSorting: true
//   },
//   filtersComponent: {
//     data: [
//       {
//         key: 'project',
//         name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PROJECT',
//         path: 'project',
//         nameTranslate: true,
//         filter_type: 'select',
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES',
//         filter_options: {
//           items: {
//             data: []
//           },
//           searchable: false,
//           clearable: false,
//           multiple: false,
//           placeholder: 'FILTER_TABLE.SELECT_FILTER'
//         },
//         readFE: true
//       },
//       {
//         key: 'billingTiming',
//         name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.BILLING_TIMING',
//         path: 'billingTiming',
//         nameTranslate: true,
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES',
//         filter_type: 'select',
//         filter_options: {
//           items: {
//             data: []
//           },
//           searchable: false,
//           clearable: false,
//           multiple: false,
//           placeholder: 'FILTER_TABLE.SELECT_FILTER'
//         },
//         readFE: true
//       },
//       {
//         key: 'paymentMethod',
//         name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PAYMENT_METHOD',
//         path: 'paymentMethod',
//         nameTranslate: true,
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES',
//         filter_type: 'select',
//         filter_options: {
//           items: {
//             data: []
//           },
//           searchable: false,
//           clearable: false,
//           multiple: false,
//           placeholder: 'FILTER_TABLE.SELECT_FILTER'
//         },
//         readFE: true
//       },
//       {
//         key: 'billingPeriod',
//         name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.BILLING_PERIOD',
//         path: 'billingPeriod',
//         nameTranslate: true,
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES',
//         filter_type: 'select',
//         filter_options: {
//           items: {
//             data: []
//           },
//           searchable: false,
//           clearable: false,
//           multiple: false,
//           placeholder: 'FILTER_TABLE.SELECT_FILTER'
//         },
//         readFE: true
//       },
//     /* {
//         key: 'promo',
//         name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PROMO',
//         path: 'promo',
//         nameTranslate: true,
//         filter_type: 'select',
//         filter_options: {
//           items: {
//             data: []
//           },
//           searchable: false,
//           clearable: false,
//           multiple: false,
//           placeholder: 'FILTER_TABLE.SELECT_FILTER'
//         },
//         readFE: true
//       }, */
//       {
//         key: 'paymentStatus',
//         name: 'BILLING.CHARGE_DETAIL.LIST_TABLE.HEADER_COLUMN.PAYMENT_STATUS',
//         path: 'paymentStatus',
//         nameTranslate: true,
//         crowdinBase: 'BILLING_FILE.BILLING.CHARGE_DETAIL.LIST_TABLE.VALUES',
//         filter_type: 'select',
//         filter_options: {
//           items: {
//             data: []
//           },
//           searchable: false,
//           clearable: false,
//           multiple: false,
//           placeholder: 'FILTER_TABLE.SELECT_FILTER'
//         },
//         readFE: true
//       }
//     ],
//     search: {keys: ['category']},
//     manageColumns: true
//   }
// };
