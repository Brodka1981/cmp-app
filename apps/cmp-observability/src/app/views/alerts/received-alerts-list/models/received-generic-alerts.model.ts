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
  configTemplateTable: {
    entity: 'alert',
    api: {
      endpoint: 'request',
      parameters: {
        page: 0,
        limit: 5,
        filters: [],
        orders: [],
        search: ''
      }
    },
    filters: {
      data: [],
      search: {keys: ['']},
      manageColumns: true
    },
    multipleActions: [
      {
        name: 'EXPORT_XLS',
        key: 'export',
        endpoint: 'export-projects-to-excel',
        disabled: false
      }
    ],
    excelOptions: {
      rows: [],
      columns: []
    },
    columns: [],
    actions: [
      {
        name: 'ALERTS.ALERT_LIST.TABLE.MANAGE',
        key: 'detail',
        endpoint: '{id}'
      }
    ],
    emptyTemplate: {
      icon: 'statistics.svg',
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
      buttons: []
    }
  },
  columnsTemp: [
    {
      label: 'ALERTS.ALERT_LIST.TABLE.CREATED_ALERT_NAME',
      flexGrow: 2,
      width: 200,
      frozenLeft: true,
      frozenRight: false,
      key: 'eventName',
      sort: true,
      type: 'optionalLink',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.RECEIVED_ALERT_ID',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'id',
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.SERVICE_CATEGORY',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'serviceCategory',
      optionsType: {
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.CATEGORY'
      },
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
      label: 'ALERTS.ALERT_LIST.TABLE.SERVICE_TYPOLOGY',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      optionsType: {
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.TYPOLOGY'
      },
      key: 'serviceTypology',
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
      label: 'ALERTS.ALERT_LIST.TABLE.SERVICE_NAME',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'serviceName',
      sort: true,
      type: 'optionalLink',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.COMPONENT',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'component',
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
      label: 'ALERTS.ALERT_LIST.TABLE.RESOURCE',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'resourceTypology',
      optionsType: {
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.RESOURCE'
      },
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
      label: 'ALERTS.ALERT_LIST.TABLE.METRIC',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'metric',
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
      label: 'ALERTS.ALERT_LIST.TABLE.RECEPTION_DATE_TIME',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'lastReception',
      sort: true,
      type: 'default',
      optionsType: {
        format: 'L LTS'
      },
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.RULE',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'rule',
      sort: true,
      type: 'default',
      optionsType: {
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM'
      },
      show: {
        value: false,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.THESHOLD',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'theshold',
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
      label: 'ALERTS.ALERT_LIST.TABLE.DURATION',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'duration',
      optionsType: {
        crowdinBase:
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.TIME'
      },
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
      label: 'ALERTS.ALERT_LIST.TABLE.THRESHOLD_EXCEEDED',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'thesholdExceedence',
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
  tabColumnsTemp: [
    {
      label: 'ALERTS.ALERT_LIST.TABLE.CREATED_ALERT_NAME',
      flexGrow: 2,
      width: 200,
      frozenLeft: true,
      frozenRight: false,
      key: 'eventName',
      sort: true,
      type: 'optionalLink',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.RECEIVED_ALERT_ID',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'id',
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.SERVICE_NAME',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'serviceName',
      sort: true,
      type: 'optionalLink',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.COMPONENT',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'component',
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
      label: 'ALERTS.ALERT_LIST.TABLE.RESOURCE',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'resourceTypology',
      optionsType: {
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.RESOURCE'
      },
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
      label: 'ALERTS.ALERT_LIST.TABLE.METRIC',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'metric',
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
      label: 'ALERTS.ALERT_LIST.TABLE.RECEPTION_DATE_TIME',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'lastReception',
      sort: true,
      type: 'default',
      optionsType: {
        format: 'L LTS'
      },
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.RULE',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'rule',
      sort: true,
      type: 'default',
      optionsType: {
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM'
      },
      show: {
        value: false,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.THESHOLD',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'theshold',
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
      label: 'ALERTS.ALERT_LIST.TABLE.DURATION',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'duration',
      optionsType: {
        crowdinBase:
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.TIME'
      },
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
      label: 'ALERTS.ALERT_LIST.TABLE.THRESHOLD_EXCEEDED',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'thesholdExceedence',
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
  columns: [
    {
      label: 'ALERTS.ALERT_LIST.TABLE.CREATED_ALERT_NAME',
      flexGrow: 2,
      width: 200,
      frozenLeft: true,
      frozenRight: false,
      key: 'eventName',
      sort: true,
      type: 'optionalLink',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.RECEIVED_ALERT_ID',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'id',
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
      label: 'ALERTS.ALERT_LIST.TABLE.SERVICE_TYPOLOGY',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'serviceTypology',
      sort: true,
      optionsType: {
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.TYPOLOGY'
      },
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.SERVICE_NAME',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'serviceName',
      sort: true,
      type: 'optionalLink',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.COMPONENT',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'component',
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.RESOURCE',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'resourceTypology',
      sort: true,
      optionsType: {
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.RESOURCE'
      },
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.METRIC',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'metric',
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
      label: 'ALERTS.ALERT_LIST.TABLE.RECEPTION_DATE_TIME',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'lastReception',
      sort: true,
      type: 'date',
      optionsType: {
        format: 'L LTS'
      },
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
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
  tabColumns: [
    {
      label: 'ALERTS.ALERT_LIST.TABLE.CREATED_ALERT_NAME',
      flexGrow: 2,
      width: 200,
      frozenLeft: true,
      frozenRight: false,
      key: 'eventName',
      sort: true,
      type: 'optionalLink',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.RECEIVED_ALERT_ID',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'id',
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
      label: 'ALERTS.ALERT_LIST.TABLE.SERVICE_NAME',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'serviceName',
      sort: true,
      type: 'optionalLink',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.COMPONENT',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'component',
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.RESOURCE',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'resourceTypology',
      sort: true,
      optionsType: {
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.RESOURCE'
      },
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'ALERTS.ALERT_LIST.TABLE.METRIC',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'metric',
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
      label: 'ALERTS.ALERT_LIST.TABLE.RECEPTION_DATE_TIME',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'lastReception',
      sort: true,
      type: 'date',
      optionsType: {
        format: 'L LTS'
      },
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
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
  actions: [
    {
      name: 'ALERTS.ALERT_LIST.TABLE.MANAGE',
      key: 'detail',
      endpoint: '{id}'
    }
  ],
  pageNumber: 0,
  size: 8,
  filterData: {
    sorts: [],
    filters: [],
    search: '',
    externalPaging: true,
    externalSorting: true
  },
  filtersComponent: {
    data: [
      // {
      //   key: 'alertName',
      //   name: 'ALERTS.ALERT_LIST.TABLE.CREATED_ALERT_NAME',
      //   path: 'alertName',
      //   type: 'string_array',
      //   nameTranslate: true,
      //   filter_type: 'select',
      //   filter_options: {
      //     items: {
      //       endpoint: 'alertName',
      //       data: []
      //     },
      //     searchable: false,
      //     clearable: false,
      //     multiple: false,
      //     placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
      //   },
      //   readFE: true
      // },
      {
        key: 'serviceCategory',
        name: 'ALERTS.ALERT_LIST.TABLE.SERVICE_CATEGORY',
        path: 'serviceCategory',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.CATEGORY',
        filter_options: {
          items: {
            endpoint: 'serviceCategory',
            data: []
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
        },
        readFE: true
      },
      {
        key: 'serviceTypology',
        name: 'ALERTS.ALERT_LIST.TABLE.SERVICE_TYPOLOGY',
        path: 'serviceTypology',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.TYPOLOGY',
        filter_options: {
          items: {
            endpoint: 'serviceTypology',
            data: []
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
        },
        readFE: true
      },
      {
        key: 'serviceName',
        name: 'ALERTS.ALERT_LIST.TABLE.SERVICE_NAME',
        path: 'serviceName',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_options: {
          items: {
            endpoint: 'serviceName',
            data: []
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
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
        filter_options: {
          items: {
            endpoint: 'component',
            data: []
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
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
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.RESOURCE',
        filter_options: {
          items: {
            endpoint: 'resourceTypology',
            data: []
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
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
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.METRIC',
        filter_options: {
          items: {
            endpoint: 'metric',
            data: []
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
        },
        readFE: true
      },
      {
        key: 'lastReception',
        name: 'ALERTS.ALERT_LIST.TABLE.RECEPTION_DATE_TIME',
        path: 'lastReception',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_options: {
          items: {
            endpoint: '',
            data: [
              {
                key: '1',
                name: 'calendar',
                nameTranslate: false,
                disabled: true,
                manageType: null,
                type: 'calendar'
              }
            ]
          },
          searchable: false,
          clearable: false,
          multiple: false,
          state: 'default',
          placeholder: 'ALERTS.ALERT_LIST.TABLE.CALENDAR_PLACEHOLDER'
        },
        readFE: true
      }
    ],
    search: {keys: ['']},
    manageColumns: true
  },
  tabFiltersComponent: {
    data: [
      // {
      //   key: 'alertName',
      //   name: 'ALERTS.ALERT_LIST.TABLE.CREATED_ALERT_NAME',
      //   path: 'alertName',
      //   type: 'string_array',
      //   nameTranslate: true,
      //   filter_type: 'select',
      //   filter_options: {
      //     items: {
      //       endpoint: 'alertName',
      //       data: []
      //     },
      //     searchable: false,
      //     clearable: false,
      //     multiple: false,
      //     placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
      //   },
      //   readFE: true
      // },
      {
        key: 'serviceName',
        name: 'ALERTS.ALERT_LIST.TABLE.SERVICE_NAME',
        path: 'serviceName',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_options: {
          items: {
            endpoint: 'serviceName',
            data: []
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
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
        filter_options: {
          items: {
            endpoint: 'component',
            data: []
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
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
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.RESOURCE',
        filter_options: {
          items: {
            endpoint: 'resourceTypology',
            data: []
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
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
        crowdinBase: 'OBSERVABILITY_FILE.ALERTS.METRIC',
        filter_options: {
          items: {
            endpoint: 'metric',
            data: []
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'ALERTS.ALERT_LIST.TABLE.SELECT_FILTER'
        },
        readFE: true
      },
      {
        key: 'lastReception',
        name: 'ALERTS.ALERT_LIST.TABLE.RECEPTION_DATE_TIME',
        path: 'lastReception',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_options: {
          items: {
            endpoint: '',
            data: [
              {
                key: '1',
                name: 'calendar',
                nameTranslate: false,
                disabled: true,
                manageType: null,
                type: 'calendar'
              }
            ]
          },
          searchable: false,
          clearable: false,
          multiple: false,
          state: 'default',
          placeholder: 'ALERTS.ALERT_LIST.TABLE.CALENDAR_PLACEHOLDER'
        },
        readFE: true
      }
    ],
    search: {keys: ['']},
    manageColumns: true
  }
};
