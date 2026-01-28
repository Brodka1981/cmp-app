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

//Auditing generic section

export const configGeneralUser = {
  entity: 'auditingGeneralUser',
  api: {
    endpoint:
      '/web/audit/search?operationsType=userOperations&timezone={timezone}&api-version=1.0',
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
        key: 'event.value',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_E',
        path: 'event.value',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=event.value&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.resourceCategory',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY_RES',
        path: 'properties.cloud.resourceCategory',
        type: 'objectId_single_value',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=properties.cloud.resourceCategory&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.resourceTypology',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_RES',
        path: 'properties.cloud.resourceTypology',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=properties.cloud.resourceTypology&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.resourceName',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.NAME',
        path: 'properties.cloud.resourceName',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=properties.cloud.resourceName&api-version=1.0',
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
      },
      {
        key: 'Timestamp',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
        path: 'Timestamp',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_function: 'between',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=properties.cloud.ticket&api-version=1.0',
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
          placeholder:
            'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.DATE_PLACEHOLDER',
          state: 'default',
          singleDatePicker: null,
          isDisabled: null
        },
        readFE: true
      },
      {
        key: 'severityLevel',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CRITICALITY',
        path: 'severityLevel',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=severityLevel&api-version=1.0',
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
      },
      {
        key: 'status.value',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.OUTCOME',
        path: 'status.value',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=status.value&api-version=1.0',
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
      },
      {
        key: 'channel',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHANNEL',
        path: 'channel',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=channel&api-version=1.0',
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
      },
      {
        key: 'origin',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.ORIGIN',
        path: 'origin',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=origin&api-version=1.0',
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
      },
      {
        key: 'identity.caller.subject',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.USERNAME',
        path: 'identity.caller.subject',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=identity.caller.subject&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.incognitoImpersonator',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.SDO',
        path: 'properties.cloud.incognitoImpersonator',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=properties.cloud.incognitoImpersonator&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.ticket',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TICKET',
        path: 'properties.cloud.ticket',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=properties.cloud.ticket&api-version=1.0',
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
      keys: ['operation.value'],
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY_E',
      flexGrow: 2,
      width: 150,
      frozenLeft: true,
      frozenRight: false,
      key: 'operation.value',
      refactorValue: null,
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: []
    },
    {
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_E',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'event.value',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.resourceCategory',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.resourceTypology',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.NAME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.resourceName',
      refactorValue: false,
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.IMPACTED_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'linkedResource',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'Timestamp',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CRITICALITY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'severityLevel',
      refactorValue: false,
      sort: true,
      type: 'state',
      optionsType: {
        state: {
          text: 'severityLevelDetails.state.text',
          skin: 'severityLevelDetails.state.skin',
          translate: false
        }
      },
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.OUTCOME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'status.value',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CODE_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'status.code',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHANNEL',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'channel',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.ORIGIN',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'origin',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.USERNAME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'identity.caller.subject',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.SDO',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.incognitoImpersonator',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TICKET',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.ticket',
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
    icon: 'activity_log.svg',
    titles: [
      {
        label: 'AUDITING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_1',
        classCustom: 'fw-bold'
      },
      {
        label: 'AUDITING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_2',
        classCustom: ''
      }
    ],
    buttons: []
  },
  modal: {}
};

export const configGeneralSystem = {
  entity: 'auditingGeneralSystem',
  api: {
    endpoint:
      '/web/audit/search?operationsType=systemOperations&timezone={timezone}&api-version=1.0',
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
        key: 'event.value',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_E',
        path: 'event.value',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=event.value&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.resourceCategory',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY_RES',
        path: 'properties.cloud.resourceCategory',
        type: 'objectId_single_value',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=properties.cloud.resourceCategory&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.resourceTypology',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_RES',
        path: 'properties.cloud.resourceTypology',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=properties.cloud.resourceTypology&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.resourceName',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.NAME',
        path: 'properties.cloud.resourceName',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=properties.cloud.resourceName&api-version=1.0',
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
      },
      {
        key: 'Timestamp',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
        path: 'Timestamp',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_function: 'between',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=userOperations&field=properties.cloud.ticket&api-version=1.0',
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
          placeholder:
            'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.DATE_PLACEHOLDER',
          state: 'default',
          singleDatePicker: null,
          isDisabled: null
        },
        readFE: true
      },
      {
        key: 'severityLevel',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CRITICALITY',
        path: 'severityLevel',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=severityLevel&api-version=1.0',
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
      },
      {
        key: 'status.value',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.OUTCOME',
        path: 'status.value',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=status.value&api-version=1.0',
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
      },
      {
        key: 'channel',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHANNEL',
        path: 'channel',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=channel&api-version=1.0',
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
      },
      {
        key: 'origin',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.ORIGIN',
        path: 'origin',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=origin&api-version=1.0',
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
      },
      {
        key: 'identity.caller.subject',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.USERNAME',
        path: 'identity.caller.subject',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=identity.caller.subject&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.incognitoImpersonator',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.SDO',
        path: 'properties.cloud.incognitoImpersonator',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=properties.cloud.incognitoImpersonator&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.ticket',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TICKET',
        path: 'properties.cloud.ticket',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?operationsType=systemOperations&field=properties.cloud.ticket&api-version=1.0',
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
      keys: ['operation.value'],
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY_E',
      flexGrow: 2,
      width: 150,
      frozenLeft: true,
      frozenRight: false,
      key: 'operation.value',
      refactorValue: null,
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: []
    },
    {
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_E',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'event.value',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.resourceCategory',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.resourceTypology',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.NAME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.resourceName',
      refactorValue: false,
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.IMPACTED_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'linkedResource',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'Timestamp',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CRITICALITY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'severityLevel',
      refactorValue: false,
      sort: true,
      type: 'state',
      optionsType: {
        state: {
          text: 'severityLevelDetails.state.text',
          skin: 'severityLevelDetails.state.skin',
          translate: false
        }
      },
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.OUTCOME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'status.value',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CODE_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'status.code',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHANNEL',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'channel',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.ORIGIN',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'origin',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.USERNAME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'identity.caller.subject',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.SDO',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.incognitoImpersonator',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TICKET',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.ticket',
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
    icon: 'activity_log.svg',
    titles: [
      {
        label: 'AUDITING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_1',
        classCustom: 'fw-bold'
      },
      {
        label: 'AUDITING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_2',
        classCustom: ''
      }
    ],
    buttons: []
  },
  modal: {}
};

export const configTabs = {
  entity: 'auditingTableTab',
  api: {
    endpoint:
      '/web/audit/search?typology={typology}&resourceId={resourceId}&timezone={timezone}&api-version=1.0',
    verb: 'get',
    service: 'deployment',
    parameters: {
      page: 0,
      limit: 8,
      filters: [],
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
        key: 'operation.value',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY_E',
        path: 'operation.value',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resourceId={resourceId}&resource={typology}&field=operation.value&api-version=1.0',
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
      },
      {
        key: 'event.value',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_E',
        path: 'event.value',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resourceId={resourceId}&resource={typology}&field=event.value&api-version=1.0',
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
      },
      {
        key: 'Timestamp',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
        path: 'Timestamp',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_function: 'between',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resourceId={resourceId}&resource={typology}&field=properties.cloud.ticket&api-version=1.0',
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
          placeholder:
            'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.DATE_PLACEHOLDER',
          state: 'default',
          singleDatePicker: null,
          isDisabled: null
        },
        readFE: true
      },
      {
        key: 'severityLevel',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CRITICALITY',
        path: 'severityLevel',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resourceId={resourceId}&resource={typology}&field=severityLevel&api-version=1.0',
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
      },
      {
        key: 'status.value',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.OUTCOME',
        path: 'status.value',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resourceId={resourceId}&resource={typology}&field=status.value&api-version=1.0',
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
      },
      {
        key: 'channel',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHANNEL',
        path: 'channel',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resourceId={resourceId}&resource={typology}&field=channel&api-version=1.0',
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
      },
      {
        key: 'origin',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.ORIGIN',
        path: 'origin',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resourceId={resourceId}&resource={typology}&field=origin&api-version=1.0',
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
      },
      {
        key: 'identity.caller.subject',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.USERNAME',
        path: 'identity.caller.subject',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resourceId={resourceId}&resource={typology}&field=identity.caller.subject&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.incognitoImpersonator',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.SDO',
        path: 'properties.cloud.incognitoImpersonator',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resourceId={resourceId}&resource={typology}&field=properties.cloud.incognitoImpersonator&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.ticket',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TICKET',
        path: 'properties.cloud.ticket',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resourceId={resourceId}&resource={typology}&field=properties.cloud.ticket&api-version=1.0',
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
      keys: ['event.type'],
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_OP',
      flexGrow: 2,
      width: 150,
      frozenLeft: true,
      frozenRight: false,
      key: 'event.type',
      refactorValue: null,
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: []
    },
    {
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY_E',
      flexGrow: 2,
      width: 200,
      frozenLeft: false,
      frozenRight: false,
      key: 'operation.value',
      refactorValue: null,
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_E',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'event.value',
      refactorValue: null,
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.IMPACTED_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'linkedResource',
      refactorValue: null,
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'Timestamp',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CRITICALITY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'severityLevel',
      refactorValue: false,
      sort: true,
      type: 'state',
      optionsType: {
        state: {
          text: 'severityLevelDetails.state.text',
          skin: 'severityLevelDetails.state.skin',
          translate: false
        }
      },
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.OUTCOME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'status.value',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CODE_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'status.code',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHANNEL',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'channel',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.ORIGIN',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'origin',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.USERNAME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'identity.caller.subject',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.SDO',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.incognitoImpersonator',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TICKET',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.ticket',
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
    icon: 'activity_log.svg',
    titles: [
      {
        label: 'AUDITING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_1',
        classCustom: 'fw-bold'
      },
      {
        label: 'AUDITING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_2',
        classCustom: ''
      }
    ],
    buttons: []
  },
  modal: {}
};

export const configBlockStorageTab = {
  entity: 'auditingTableTabBlockStorage',
  api: {
    endpoint:
      '/web/audit/search?typology=blockStorage&timezone={timezon}&api-version=1.0',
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
        key: 'operation.value',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY_E',
        path: 'operation.value',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resource=blockStorage&field=operation.value&api-version=1.0',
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
      },
      {
        key: 'event.value',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_E',
        path: 'event.value',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resource=blockStorage&field=properties.cloud.ticket&api-version=1.0',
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
      },
      {
        key: 'Timestamp',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
        path: 'Timestamp',
        type: 'datetime',
        nameTranslate: true,
        filter_type: 'calendar',
        filter_function: 'between',
        filter_options: {
          items: {
            verb: null,
            service: null,
            endpoint: null,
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
          placeholder:
            'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.DATE_PLACEHOLDER',
          state: 'default',
          singleDatePicker: null,
          isDisabled: null
        },
        readFE: true
      },
      {
        key: 'severityLevel',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CRITICALITY',
        path: 'severityLevel',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resource=blockStorage&field=severityLevel&api-version=1.0',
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
      },
      {
        key: 'status.value',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.OUTCOME',
        path: 'status.value',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resource=blockStorage&field=status.value&api-version=1.0',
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
      },
      {
        key: 'channel',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHANNEL',
        path: 'channel',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resource=blockStorage&field=channel&api-version=1.0',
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
      },
      {
        key: 'origin',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.ORIGIN',
        path: 'origin',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resource=blockStorage&field=origin&api-version=1.0',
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
      },
      {
        key: 'identity.caller.subject',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.USERNAME',
        path: 'identity.caller.subject',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resource=blockStorage&field=identity.caller.subject&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.incognitoImpersonator',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.SDO',
        path: 'properties.cloud.incognitoImpersonator',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resource=blockStorage&field=properties.cloud.incognitoImpersonator&api-version=1.0',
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
      },
      {
        key: 'properties.cloud.ticket',
        name: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TICKET',
        path: 'properties.cloud.ticket',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_function: 'eq',
        filter_options: {
          items: {
            verb: 'get',
            service: 'deployment',
            endpoint:
              '/web/audit/select?resource=blockStorage&field=properties.cloud.ticket&api-version=1.0',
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
      keys: ['event.type'],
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_OP',
      flexGrow: 2,
      width: 150,
      frozenLeft: true,
      frozenRight: false,
      key: 'event.type',
      refactorValue: null,
      sort: true,
      type: 'default',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: []
    },
    {
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CATEGORY_E',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'operation.value',
      refactorValue: null,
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TIPOLOGY_E',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'event.value',
      refactorValue: null,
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.NAME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.resourceName',
      refactorValue: null,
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.IMPACTED_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'linkedResource',
      refactorValue: null,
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHARGE_DATA',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'Timestamp',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CRITICALITY',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'severityLevel',
      refactorValue: false,
      sort: true,
      type: 'state',
      optionsType: {
        state: {
          text: 'severityLevelDetails.state.text',
          skin: 'severityLevelDetails.state.skin',
          translate: false
        }
      },
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      endPoint: null
    },
    {
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.OUTCOME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'status.value',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CODE_RES',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'status.code',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.CHANNEL',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'channel',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.ORIGIN',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'origin',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.USERNAME',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'identity.caller.subject',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.SDO',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.incognitoImpersonator',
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
      label: 'AUDITING.CHARGE.LIST_TABLE.HEADER_COLUMN.TICKET',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'properties.cloud.ticket',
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
    icon: 'activity_log.svg',
    titles: [
      {
        label: 'AUDITING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_1',
        classCustom: 'fw-bold'
      },
      {
        label: 'AUDITING.CHARGE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_2',
        classCustom: ''
      }
    ],
    buttons: []
  },
  modal: {}
};
