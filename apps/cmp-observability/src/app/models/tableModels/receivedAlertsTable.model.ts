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
    columns: [
      {
        label: 'ALERTS.ALERT_LIST.TABLE.ALERT_NAME',
        flexGrow: 2,
        width: 200,
        frozenLeft: true,
        frozenRight: false,
        key: 'alertName',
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
        label: 'ALERTS.ALERT_LIST.TABLE.ALERT_ID',
        flexGrow: 2,
        width: 200,
        frozenLeft: false,
        frozenRight: false,
        key: 'alertId',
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
        label: 'ALERTS.ALERT_LIST.TABLE.RESOURCE',
        flexGrow: 2,
        width: 200,
        frozenLeft: false,
        frozenRight: false,
        key: 'resource',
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
        label: 'ALERTS.ALERT_LIST.TABLE.CREATION_DATE_TIME',
        flexGrow: 2,
        width: 200,
        frozenLeft: false,
        frozenRight: false,
        key: 'creationdatetime',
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
        flexGrow: 1,
        width: 100,
        frozenLeft: false,
        frozenRight: true,
        key: '',
        sort: false,
        type: 'more',
        show: {
          value: true,
          disabled: false
        },
        tags: [],
        more: [{}, {}]
      }
    ],
    actions: [
      {
        name: 'Gestisci',
        key: 'detail',
        endpoint: '{id}'
      },
      {
        name: 'Attiva/Disattiva',
        key: 'modify',
        endpoint: '{id}'
      },
      {
        name: 'Elimina',
        key: 'delete',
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
      label: 'ALERTS.ALERTS_LIST.TABLE.ALERTS_RECEIVED_ID',
      flexGrow: 2,
      width: 200,
      frozenLeft: true,
      frozenRight: false,
      key: 'alertsReceivedId',
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: true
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
      label: 'ALERTS.ALERT_LIST.TABLE.RESOURCE',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'resource',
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
      key: 'receptionDatetime',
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
      label: 'ALERTS.ALERT_LIST.TABLE.RULE',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'rule',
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
      key: 'thresholdExceeded',
      sort: true,
      type: 'default',
      show: {
        value: false,
        disabled: false
      },
      tags: [],
      more: []
    }
  ],

  columns: [
    {
      label: 'ALERTS.ALERT_LIST.TABLE.CREATED_ALERT_NAME',
      flexGrow: 2,
      width: 200,
      frozenLeft: true,
      frozenRight: false,
      key: 'alertName',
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
      label: 'ALERTS.ALERT_LIST.TABLE.ALERT_ID',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'alertId',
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
      label: 'ALERTS.ALERT_LIST.TABLE.RESOURCE',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'resource',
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
      label: 'ALERTS.ALERT_LIST.TABLE.CREATION_DATE_TIME',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'creationdatetime',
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
      flexGrow: 1,
      width: 100,
      frozenLeft: false,
      frozenRight: true,
      key: '',
      sort: false,
      type: 'more',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [{}, {}]
    }
  ],
  actions: [
    {
      name: 'Gestisci',
      key: 'detail',
      endpoint: '{id}'
    },
    {
      name: 'Attiva/Disattiva',
      key: 'modify',
      endpoint: '{id}'
    },
    {
      name: 'Elimina',
      key: 'delete',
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
      {
        key: 'state',
        name: 'ALERTS.ALERT_LIST.TABLE.STATE',
        path: 'state',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_options: {
          items: {
            endpoint: 'state',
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
        key: 'serviceCategory',
        name: 'ALERTS.ALERT_LIST.TABLE.SERVICE_CATEGORY',
        path: 'serviceCategory',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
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
        key: 'serviceNumber',
        name: 'ALERTS.ALERT_LIST.TABLE.SERVICE_NUMBER',
        path: 'serviceNumber',
        type: 'mumber_array_count',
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
        key: 'resource',
        name: 'ALERTS.ALERT_LIST.TABLE.RESOURCE',
        path: 'resource',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_options: {
          items: {
            endpoint: 'resource',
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
        key: 'metric ',
        name: 'ALERTS.ALERT_LIST.TABLE.METRIC',
        path: 'metric',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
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
        name: 'ALERTS.ALERT_LIST.TABLE.LAST_RECEPTION',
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
          placeholder: 'ALERTS.ALERT_LIST.TABLE.CALENDAR_PLACEHOLDER'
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
        filter_options: {
          items: {
            endpoint: '',
            data: [
              {
                key: '2',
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
          placeholder: 'ALERTS.ALERT_LIST.TABLE.CALENDAR_PLACEHOLDER'
        },
        readFE: true
      },
      {
        key: 'creationdate',
        name: 'ALERTS.ALERT_LIST.TABLE.CREATION_DATE',
        path: 'creationdate',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_options: {
          items: {
            endpoint: '',
            data: [
              {
                key: '3',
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
          placeholder: 'ALERTS.ALERT_LIST.TABLE.CALENDAR_PLACEHOLDER'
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
        filter_options: {
          items: {
            endpoint: '',
            data: [
              {
                key: '4',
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
          placeholder: 'ALERTS.ALERT_LIST.TABLE.CALENDAR_PLACEHOLDER'
        },
        readFE: true
      }
    ],
    search: {keys: ['']},
    manageColumns: true
  }
};
