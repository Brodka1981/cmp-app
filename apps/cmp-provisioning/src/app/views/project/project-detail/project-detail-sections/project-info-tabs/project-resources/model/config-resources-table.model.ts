/*export const filterResourcesTable = {
  filters: [
    {
      name: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.TIPOLOGY',
      nameTranslate: true,
      key: 'typology.Id',
      type: 'select',
      data: [
        {
          name: 'Cloud Server VPS',
          value: ['vps'],
          nameTranslate: false,
          manageType: {
            operation: 0,
            type: 1
          }
        },
        {
          name: 'Cluster Kubernetes',
          value: ['k8s'],
          nameTranslate: false,
          manageType: {
            operation: 0,
            type: 1
          }
        }
      ],
      dataValueTranslate: false
    },
    {
      name: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.TAG',
      nameTranslate: true,
      key: 'tag',
      type: 'select',
      multiple: true,
      data: null
    },
    {
      name: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.CREATION_DATE',
      nameTranslate: true,
      key: 'creationDate',
      type: 'select',
      data: [
        {
          name: 'Ultimi 7 gg',
          value: ['7'],
          nameTranslate: false,
          manageType: {
            operation: 2,
            type: 2
          }
        },
        {
          name: 'Ultimi 30 gg',
          value: ['30'],
          nameTranslate: false,
          manageType: {
            operation: 2,
            type: 2
          }
        },
        {
          name: 'Calendar',
          type: 'calendar',
          value: [],
          disabled: true,
          nameTranslate: false,
          manageType: {
            operation: 1,
            type: 2
          }
        }
      ]
    }
  ]
};*/

export const modalExcelOptions = [
  {
    id: 1,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_RESOURCES_FILTERED',
    nameTranslate: true,
    checked: false
  },
  {
    id: 2,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_RESOURCES_SELECTED',
    nameTranslate: true,
    checked: false
  },
  {
    id: 3,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_RESOURCES_ALL',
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

export const mock = {
  idTemplate: 'project_detail_resources',
  api: {
    endpoint: '{projectId}/deployments/request',
    parameters: {
      page: 0,
      limit: 8,
      filters: [],
      orders: [],
      search: ''
    }
  },
  filters: {
    data: [
      {
        key: 'tag',
        name: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.TAG',
        path: 'tag',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_options: {
          items: {
            endpoint: '{projectId}/deployments/tags',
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
          searchable: true,
          clearable: true,
          multiple: true,
          placeholder: 'FILTER_TABLE.SELECT_FILTER'
        }
      },
      {
        key: 'creationDate',
        name: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.CREATION_DATE',
        path: 'creationDate',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_options: {
          items: {
            data: [
              {
                key: '1',
                name: 'calendar',
                nameTranslate: false,
                disabled: true,
                type: 'calendar'
              }
            ]
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'FILTER_TABLE.CALENDAR_PLACEHOLDER',
          state: 'default',
          singleDatePicker: false,
          isDisabled: false
        }
      }
    ],
    search: {
      keys: ['name', 'tag']
    }
  },
  multipleActions: [
    {
      name: 'Esporta XLS',
      key: 'export',
      endpoint: 'export-resources-to-excel',
      disabled: false
    },
    {
      name: 'Sposta risorse',
      key: 'moveresource',
      endpoint: 'move-resources',
      disabled: false
    }
  ],
  excelOptions: {
    rows: [],
    columns: []
  },
  actions: [
    {
      name: 'PROJECT.DETAIL.RESOURCES.TABLE.MORE_ACTION.SHOW_DETAIL',
      key: 'detail',
      endpoint: ''
    },
    {
      name: 'PROJECT.DETAIL.RESOURCES.TABLE.MORE_ACTION.MOVE_RESOURCE',
      key: 'moveresource',
      endpoint: 'move-resources'
    }
  ],
  columns: [
    {
      label: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.RESOURCE_NAME',
      flexGrow: 2,
      width: 100,
      frozenLeft: true,
      frozenRight: false,
      key: 'name',
      sort: true,
      type: 'link',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.TIPOLOGY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'typology.description',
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
      label: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.STATE',
      flexGrow: 2,
      width: 100,
      frozenLeft: false,
      frozenRight: false,
      key: 'state',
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
      label: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.TAG',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'tag',
      sort: true,
      type: 'arrayToString',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.CREATION_DATE',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'creationDate',
      sort: true,
      type: 'date',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'PROJECT.DETAIL.RESOURCES.TABLE.HEADER_LABEL.RENEWAL',
      flexGrow: 2,
      width: 100,
      frozenLeft: false,
      frozenRight: false,
      key: 'renewal',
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
      more: []
    }
  ]
};
