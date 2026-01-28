export const modalExcelOptions = [
  {
    id: 1,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_CLUSTER_FILTERED',
    nameTranslate: true,
    checked: false
  },
  {
    id: 2,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_CLUSTER_SELECTED',
    nameTranslate: true,
    checked: false
  },
  {
    id: 3,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_CLUSTER_ALL',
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
  idTemplate: 'k8s',
  api: {
    endpoint: 'categories/{categoryId}/request',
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
        name: 'PROVISIONING.DEPLOYMENT_TABLE.COLUMN.TAG',
        path: 'tag',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_options: {
          items: {
            endpoint: 'categories/{categoryId}/tags',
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
        name: 'PROJECT.LIST_TABLE.HEADER_COLUMN.CREATION_DATE',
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
      },
      {
        key: 'nodesPool',
        name: 'PROVISIONING.DEPLOYMENT_TABLE.COLUMN.TAG',
        path: 'nodesPool',
        type: 'mumber_array_count',
        nameTranslate: true,
        filter_type: 'select',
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
          searchable: true,
          clearable: true,
          multiple: true,
          placeholder: 'FILTER_TABLE.SELECT_FILTER'
        }
      }
    ],
    search: {
      keys: ['name', 'tag']
    }
  },
  multipleActions: [
    {
      name: 'PROVISIONING.DEPLOYMENT_TABLE.MULTIPLE_ACTION.DOWNLOAD_CONFIG',
      key: 'fileConfig',
      endpoint: 'massive-download/kubeconfigFile',
      disabled: false
    },
    {
      name: 'PROVISIONING.DEPLOYMENT_TABLE.MULTIPLE_ACTION.XLS',
      key: 'xls',
      endpoint: 'categories/{categoryId}/export-deployments',
      disabled: false
    },
    {
      name: 'PROVISIONING.DEPLOYMENT_TABLE.MULTIPLE_ACTION.DELETE',
      key: 'delete',
      endpoint: 'delete-multiple',
      disabled: false
    }
  ],
  excelOptions: {
    rows: [],
    columns: []
  },
  actions: [
    {
      name: 'PROVISIONING.DEPLOYMENT_TABLE.MORE_ACTION.MANAGE',
      key: 'detail',
      endpoint: '{id}'
    },
    {
      name: 'PROVISIONING.DEPLOYMENT_TABLE.MORE_ACTION.DOWNLOAD_CONFIG',
      key: 'fileConfig',
      endpoint: '{id}/download/kubeconfigFile'
    },
    {
      name: 'PROVISIONING.DEPLOYMENT_TABLE.MORE_ACTION.DELETE',
      key: 'delete',
      endpoint: '{typology.category}/{typology.id}/{location}/{tenantId}/{id}'
    },
    {
      name: 'PROVISIONING.DEPLOYMENT_TABLE.MORE_ACTION.DUPLICATE',
      key: 'duplicate',
      endpoint: '{id}/placeholders'
    }
  ],
  columns: [
    {
      label: 'PROJECT.LIST_TABLE.HEADER_COLUMN.PROJECT_NAME',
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
      label: 'PROVISIONING.DEPLOYMENT_TABLE.COLUMN.DATE',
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
      label: 'PROVISIONING.DEPLOYMENT_TABLE.COLUMN.STATUS',
      flexGrow: 2,
      width: 150,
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
      label: 'PROVISIONING.DEPLOYMENT_TABLE.COLUMN.TAG',
      flexGrow: 2,
      width: 250,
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
      label: 'PROVISIONING.DEPLOYMENT_TABLE.COLUMN.NODEPOOL',
      flexGrow: 2,
      width: 100,
      frozenLeft: false,
      frozenRight: false,
      key: 'nodesPool',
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
      label: 'PROVISIONING.DEPLOYMENT_TABLE.COLUMN.LOCATION',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'location',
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
      label: 'PROVISIONING.DEPLOYMENT_TABLE.COLUMN.VERSION',
      flexGrow: 2,
      width: 100,
      frozenLeft: false,
      frozenRight: false,
      key: 'version',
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
  ]
};

export const mockTemaplateViewIP = {
  typologyId: 'ip',
  properties: [
    {
      layout: 'header',
      title: 'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.IP',
      actions: [
        {
          action: {
            type: 'create'
          },
          label: 'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.BUTTON.IP'
        }
      ]
    },
    {
      layout: 'message',
      description:
        'PROVISIONING_FILE.PROVISIONING.LAYOUT.MESSAGE.TITLE.IP.MAX_NUMBER_ADDRESSES',
      type: 'info'
    },
    {
      layout: 'space',
      padding: '10px',
      margin: ''
    },
    {
      layout: 'table',
      actions: {
        delete: {
          toastTitle:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.CONTAINER.ACTION_MESSAGES.DELETE.MESSAGE'
        },
        deleteMultiple: {
          toastTitle:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.CONTAINER.ACTION_MESSAGES.MULTIPLE_DELETE.MESSAGE'
        }
      }
    }
  ]
};
