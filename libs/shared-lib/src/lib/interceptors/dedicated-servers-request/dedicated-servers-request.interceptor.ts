import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {catchError, map, Observable, of} from 'rxjs';

@Injectable()
export class DedicatedServersRequestInterceptor implements HttpInterceptor {
  tableResponse = {
    headers: {
      normalizedNames: {},
      lazyUpdate: null
    },
    status: 200,
    statusText: 'OK',
    url: 'http://localhost:8080/api/deploymentservice/web/notifications/search?filter=read:eq(false)&sort=creationDate:desc&limit=10&offset=0&api-version=1.0',
    ok: true,
    type: 4,
    body: [
      {
        id: '66e95cb3135ed7297f1227f2',
        label:
          'SHELL_FILE.SHARED.NOTIFICATION_MESSAGES.CLOUDSERVER.DISABLE.SUCCESS.NOCREDIT',
        params: {
          deploymentId: '66e9541c391c21247fb37a6d',
          deploymentName: 'test-nocredit3',
          deploymentState: 'Disabled'
        },
        category: 'ServiceNotifications',
        readStatus: false,
        deliveryDate: '2024-09-17T10:40:50.858+00:00'
      },
      {
        id: '66e95c9e135ed7297f1227f1',
        label:
          'SHELL_FILE.SHARED.NOTIFICATION_MESSAGES.CLOUDSERVER.DISABLING.SUCCESS.NOCREDIT',
        params: {
          deploymentId: '66e9541c391c21247fb37a6d',
          deploymentName: 'test-nocredit3',
          deploymentState: 'Disabling'
        },
        category: 'ServiceNotifications',
        readStatus: false,
        deliveryDate: '2024-09-17T10:40:27.838+00:00'
      },
      {
        id: '66e9546d135ed7297f1226da',
        label:
          'SHELL_FILE.SHARED.NOTIFICATION_MESSAGES.CLOUDSERVER.CREATE.SUCCESS',
        params: {
          deploymentId: '66e9541c391c21247fb37a6d',
          deploymentName: 'test-nocredit3',
          deploymentState: 'Active'
        },
        category: 'ServiceNotifications',
        readStatus: false,
        deliveryDate: '2024-09-17T10:05:32.854+00:00'
      },
      {
        id: '66e95172135ed7297f12268b',
        label:
          'SHELL_FILE.SHARED.NOTIFICATION_MESSAGES.CLOUDSERVER.DISABLE.SUCCESS.NOCREDIT',
        params: {
          deploymentId: '66e94d7d3f2416694fed4e2a',
          deploymentName: 'test-nocredit2',
          deploymentState: 'Disabled'
        },
        category: 'ServiceNotifications',
        readStatus: false,
        deliveryDate: '2024-09-17T09:52:49.073+00:00'
      },
      {
        id: '66e94dd2135ed7297f122612',
        label:
          'SHELL_FILE.SHARED.NOTIFICATION_MESSAGES.CLOUDSERVER.CREATE.SUCCESS',
        params: {
          deploymentId: '66e94d7d3f2416694fed4e2a',
          deploymentName: 'test-nocredit2',
          deploymentState: 'Active'
        },
        category: 'ServiceNotifications',
        readStatus: false,
        deliveryDate: '2024-09-17T09:37:21.92+00:00'
      },
      {
        id: '66e94bb1135ed7297f1225be',
        label:
          'SHELL_FILE.SHARED.NOTIFICATION_MESSAGES.CLOUDSERVER.CREATE.DANGER.KUBERNETESOPERATOR',
        params: {
          deploymentId: '66e94baa245788bd3dd84f1c',
          deploymentName: 'test-nocredit',
          deploymentState: 'Failed'
        },
        category: 'ServiceNotifications',
        readStatus: false,
        deliveryDate: '2024-09-17T09:28:16.116+00:00'
      },
      {
        id: '66e939b4135ed7297f122344',
        label:
          'SHELL_FILE.SHARED.NOTIFICATION_MESSAGES.CLOUDSERVER.DISABLE.SUCCESS.SPAMMING',
        params: {
          deploymentId: '66e935a1fa0ba364f1ac4a45',
          deploymentName: 'gb-test-reenable',
          deploymentState: 'Disabled'
        },
        category: 'ServiceNotifications',
        readStatus: false,
        deliveryDate: '2024-09-17T08:11:31.614+00:00'
      },
      {
        id: '66e935f4dd198b38845936c7',
        label:
          'SHELL_FILE.SHARED.NOTIFICATION_MESSAGES.CLOUDSERVER.CREATE.SUCCESS',
        params: {
          deploymentId: '66e935a1fa0ba364f1ac4a45',
          deploymentName: 'gb-test-reenable',
          deploymentState: 'Active'
        },
        category: 'ServiceNotifications',
        readStatus: false,
        deliveryDate: '2024-09-17T07:55:31.459+00:00'
      },
      {
        id: '66e84cb9db0cd3043b659785',
        label:
          'SHELL_FILE.SHARED.NOTIFICATION_MESSAGES.CLOUDSERVER.DELETE.SUCCESS',
        params: {
          deploymentId: '66c73a1dc125f1f0a2449d8c',
          deploymentName: 'gbtest1',
          deploymentState: 'Deleted'
        },
        category: 'ServiceNotifications',
        readStatus: false,
        deliveryDate: '2024-09-16T15:20:25.341+00:00'
      },
      {
        id: '66e84ca6db0cd3043b659784',
        label:
          'SHELL_FILE.SHARED.NOTIFICATION_MESSAGES.CLOUDSERVER.DELETE.SUCCESS',
        params: {
          deploymentId: '66d82527374971590876d255',
          deploymentName: 'asdasdasd',
          deploymentState: 'Deleted'
        },
        category: 'ServiceNotifications',
        readStatus: false,
        deliveryDate: '2024-09-16T15:20:06.046+00:00'
      }
    ]
  };

  actionsResponse = {
    headers: {
      normalizedNames: {},
      lazyUpdate: null
    },
    status: 200,
    statusText: 'OK',
    url: 'http://localhost:8080/api/deploymentservice/web/kms/actions?api-version=1.0',
    ok: true,
    type: 4,
    body: {
      actions: [
        {
          key: 'create',
          disabled: false,
          executable: true
        }
      ],
      limitsForRegion: []
    }
  };

  selectResponse = {
    headers: {
      normalizedNames: {},
      lazyUpdate: null
    },
    status: 200,
    statusText: 'OK',
    url: 'http://localhost:8080/api/deploymentservice/web/kms/select?field=tag&api-version=1.0',
    ok: true,
    type: 4,
    body: [
      {
        key: 'thales',
        name: 'thales',
        disabled: false,
        default: false,
        id: 'thales'
      },
      {
        key: 'Thales',
        name: 'Thales',
        disabled: false,
        default: false,
        id: 'Thales'
      },
      {
        key: 'wewww',
        name: 'wewww',
        disabled: false,
        default: false,
        id: 'wewww'
      },
      {
        key: 'test',
        name: 'test',
        disabled: false,
        default: false,
        id: 'test'
      }
    ]
  };

  tableServer = [
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'server1',
      model: 'model ABC',
      processor: 'CPU 9999',
      status: 'Active',
      region: {
        name: 'xxxxxx'
      },
      operatingSystem: 'Linux',
      dueDate: '2024-09-17T10:40:50.858+00:00'
    },
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'server2',
      model: 'model YYY',
      processor: 'CPU 1111',
      status: 'Active',
      region: {
        name: 'xxxxxx'
      },
      operatingSystem: 'Linux',
      dueDate: '2024-09-17T10:40:50.858+00:00'
    }
  ];

  tableServerIpAddress = [
    {
      id: '6704900b6c3f1e3e0491a080',
      ip: 'address1',
      description: 'address 123',
      dns: 'Active',
      domain: 'domain abc',
      typology: {
        id: 'serverIpAddress',
        name: 'kms'
      }
    },
    {
      id: '6704900b6c3f1e3e0491a080',
      ip: 'address2',
      description: 'address zxc',
      dns: 'failed',
      domain: 'domain zxc',
      typology: {
        id: 'serverIpAddress',
        name: 'kms'
      }
    }
  ];

  tableServerSearchPage = {
    typologyId: 'server',
    properties: [
      {
        layout: 'header',
        title: 'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.SERVER',
        actions: [
          {
            action: {
              type: 'create'
            },
            label: 'PROVISIONING_FILE.PROVISIONING.SERVER.SPEC.TITLE'
          }
        ]
      },
      {
        layout: 'space',
        padding: '10px',
        margin: ''
      },
      {
        layout: 'table'
      },
      {
        layout: 'space',
        padding: '10px',
        margin: ''
      },
      {
        layout: 'text',
        labels: [
          {
            text: 'PROVISIONING_FILE.PROVISIONING.SERVER.LIST.CARDS.TITLE',
            weight: 'bold',
            dimension: 'xl'
          }
        ]
      },
      {
        layout: 'containerCard',
        api: {
          verb: 'get',
          service: 'deployment',
          url: '/web/templates/cards?groupId=servers&items=3'
        },
        classData: 'col-xl-4 col-lg-6 col-sm-12'
      }
    ],
    userCreationBy: '',
    userUpdateBy: '',
    creationDate: '0001-01-01T00:00:00+00:00',
    updateDate: '0001-01-01T00:00:00+00:00'
  };

  serverCardsSearchPage = [
    {
      id: 'cloudServer',
      title: 'TEST - PATH',
      bodyCustom: {
        description:
          'PROVISIONING_FILE.PROVISIONING.LAYOUT.CARD.DESCRIPTION.CLOUD_SERVER'
        //bodyButtons: []
      },
      icon: 'business-line-cloud',
      hasSeparator: false,
      footerButtons: [
        {
          id: 'Path',
          text: 'Vai ai Cloud Server',
          skin: 'primary',
          hasBackground: true,
          kind: 'outline',
          isLink: false,
          href: null,
          openPath: '',
          contentEnd: {},
          payload: {
            path: '/provisioning/project'
          }
        }
      ]
    },
    {
      id: 'kaas',
      title: 'TEST - LIST',
      bodyCustom: {
        description:
          'PROVISIONING_FILE.PROVISIONING.LAYOUT.CARD.DESCRIPTION.CLOUD_SERVER'
        //bodyButtons: []
      },
      icon: 'business-line-cloud',
      hasSeparator: false,
      footerButtons: [
        {
          id: 'List',
          text: 'Vai ai Cloud Server',
          skin: 'primary',
          hasBackground: true,
          kind: 'outline',
          isLink: false,
          href: null,
          openPath: '',
          contentEnd: {},
          payload: {}
        }
      ]
    }
  ];

  tableTemplateServer = {
    _id: {
      $oid: '66e84678df3af9bc02ebde20'
    },
    entity: 'server',
    emptyTemplate: {
      icon: 'business-line-server-dedicati',
      titles: [
        {
          label:
            'PROVISIONING_FILE.PROVISIONING.SERVER.LIST.EMPTY_TEMPLATE_TABLE.ROW_1',
          classCustom: 'fw-bold'
        },
        {
          label:
            'PROVISIONING_FILE.PROVISIONING.SERVER.LIST.EMPTY_TEMPLATE_TABLE.ROW_2',
          classCustom: ''
        }
      ],
      buttons: [
        {
          id: 'create',
          label:
            'PROVISIONING_FILE.PROVISIONING.SERVER.LIST.EMPTY_TEMPLATE_TABLE.BTN',
          opaKey: 'create',
          morningstar: true,
          contentEnd: {
            symbol: 'arrow-right'
          }
        }
      ]
    },
    api: {
      verb: 'get',
      service: 'deployment',
      endpoint: '/web/{typologyId}/search',
      parameters: {
        page: 0,
        limit: 8,
        filters: [],
        orders: [],
        search: '',
        dataLimits: [
          {
            name: '8',
            Value: 8
          },
          {
            name: '15',
            Value: 15
          },
          {
            name: '25',
            Value: 25
          },
          {
            name: '50',
            Value: 50
          }
        ]
      }
    },
    filters: {
      data: [
        {
          key: 'model',
          name: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.MODEL',
          path: 'model',
          type: 'string_array',
          nameTranslate: true,
          filter_type: 'select',
          filter_function: 'eq',
          filter_options: {
            items: {
              endpoint: '/web/servers/select?field=model',
              verb: 'get',
              service: 'deployment',
              data: []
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
          key: 'processor',
          name: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.PROCESSOR',
          path: 'processor',
          type: 'string_array',
          nameTranslate: true,
          filter_type: 'select',
          filter_function: 'eq',
          filter_options: {
            items: {
              endpoint: '/web/servers/select?field=processor',
              verb: 'get',
              service: 'deployment',
              data: []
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
          key: 'status',
          name: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.STATUS',
          path: 'status',
          type: 'string_array',
          nameTranslate: true,
          filter_function: 'eq',
          filter_type: 'select',
          filter_options: {
            items: {
              endpoint: '/web/servers/select?field=status',
              verb: 'get',
              service: 'deployment',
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
          readFE: true,
          crowdinBase:
            'PROVISIONING_FILE.PROVISIONING.DEPLOYMENT_TABLE.REFACTOR_VALUE'
        },
        {
          key: 'location',
          name: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.LOCATION',
          path: 'location',
          type: 'string_array',
          nameTranslate: true,
          filter_type: 'select',
          filter_function: 'eq',
          filter_options: {
            items: {
              endpoint: '/web/servers/select?field=location',
              verb: 'get',
              service: 'deployment',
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
          key: 'project',
          name: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.PROJECT',
          path: 'project',
          type: 'objectId_single_value',
          nameTranslate: true,
          filter_type: 'select',
          filter_function: 'eq',
          filter_options: {
            items: {
              endpoint: '/web/storageVolumes/select?field=project',
              verb: 'get',
              service: 'deployment',
              data: [
                {
                  disabled: false,
                  key: null,
                  manageType: {
                    operation: 0,
                    value: null,
                    values: [],
                    rangeValues: null
                  },
                  name: null,
                  nameTranslate: false,
                  type: null
                }
              ]
            },
            clearable: false,
            multiple: false,
            searchable: false,
            valueSelected: null,
            placeholder: 'FILTER_TABLE.SELECT_FILTER',
            singleDatePicker: null,
            state: null,
            isDisabled: null
          },
          readFE: true
        },
        {
          key: 'dueDate',
          name: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.DUE_DATE',
          path: 'dueDate',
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
                  type: 'calendar'
                }
              ]
            },
            valueSelected: null,
            searchable: false,
            clearable: false,
            multiple: false,
            placeholder: 'FILTER_TABLE.CALENDAR_PLACEHOLDER',
            state: 'default',
            singleDatePicker: null,
            isDisabled: false
          },
          readFE: true
        }
      ],
      search: {
        keys: ['name'],
        name: 'FILTER_TABLE.SEARCH_PLACEHOLDER_KMS'
      },
      manageColumns: true
    },
    multipleActions: [
      {
        name: 'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MULTIPLE_ACTION.XLS',
        key: 'export',
        endpoint: '/typology/{typologyId}/export-deployments',
        verb: 'get',
        service: 'deployment',
        tame: null,
        disabled: false,
        opaPropertyName: null
      }
    ],
    excelOptions: {
      rows: [
        {
          id: 1,
          name: 'FILTER_TABLE.EXPORT_DATA.RADIO_KMS_FILTERED',
          nameTranslate: true,
          checked: false
        },
        {
          id: 2,
          name: 'FILTER_TABLE.EXPORT_DATA.RADIO_KMS_SELECTED',
          nameTranslate: true,
          checked: false
        },
        {
          id: 3,
          name: 'FILTER_TABLE.EXPORT_DATA.RADIO_KMS_ALL',
          nameTranslate: true,
          checked: true
        }
      ],
      colums: [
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
      ]
    },
    columns: [
      {
        label: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.NAME',
        flexGrow: 1,
        width: 100,
        frozenLeft: true,
        frozenRight: false,
        key: 'name',
        refactorValue: null,
        sort: true,
        type: 'link',
        show: {
          value: true,
          disabled: true
        },
        tags: [],
        more: [],
        endpoint: ''
      },
      {
        label: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.MODEL',
        flexGrow: 1,
        width: 100,
        frozenLeft: false,
        frozenRight: false,
        key: 'model',
        refactorValue: null,
        sort: true,
        type: 'default',
        show: {
          value: true,
          disabled: false
        },
        tags: [],
        more: [],
        endpoint: null
      },
      {
        label: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.PROCESSOR',
        flexGrow: 1,
        width: 100,
        frozenLeft: false,
        frozenRight: false,
        key: 'processor',
        refactorValue: null,
        sort: true,
        type: 'default',
        show: {
          value: true,
          disabled: false
        },
        tags: [],
        more: [],
        endpoint: null
      },
      {
        label: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.STATUS',
        flexGrow: 1,
        width: 100,
        frozenLeft: false,
        frozenRight: false,
        key: 'status',
        refactorValue: null,
        sort: true,
        type: 'default',
        show: {
          value: true,
          disabled: false
        },
        tags: [],
        more: [],
        endpoint: null,
        optionsType: {
          crowdinBase:
            'PROVISIONING_FILE.PROVISIONING.DEPLOYMENT_TABLE.REFACTOR_VALUE'
        }
      },
      {
        label: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.LOCATION',
        flexGrow: 1,
        width: 100,
        frozenLeft: false,
        frozenRight: false,
        key: 'region.name',
        refactorValue: null,
        sort: true,
        type: 'default',
        show: {
          value: true,
          disabled: false
        },
        tags: [],
        more: [],
        endpoint: null,
        optionsType: {
          icon: 'region.flag'
        }
      },
      {
        label:
          'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.OPERATING_SYSTEM',
        flexGrow: 1,
        width: 100,
        frozenLeft: false,
        frozenRight: false,
        key: 'operatingSystem',
        refactorValue: null,
        sort: true,
        type: 'default',
        show: {
          value: true,
          disabled: true
        },
        tags: [],
        more: [],
        endpoint: null,
        optionsType: {}
      },
      {
        label: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.PROJECT',
        key: 'projectName',
        width: 150,
        frozenLeft: false,
        frozenRight: false,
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
        label: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.COLUMN.EXPIRATION_DATE',
        flexGrow: 2,
        width: 150,
        frozenLeft: false,
        frozenRight: false,
        key: 'dueDate',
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
        label: null,
        flexGrow: 1,
        width: 100,
        frozenLeft: false,
        frozenRight: true,
        key: '',
        refactorValue: null,
        sort: false,
        type: 'more',
        show: {
          value: true,
          disabled: false
        },
        tags: [],
        more: [],
        endpoint: null
      }
    ],
    actions: [
      {
        name: 'PROVISIONING.SERVER.LIST.TEMPLATE_TABLE.MORE_ACTION.MANAGE',
        key: 'detail',
        endpoint: '{id}',
        verb: 'get',
        service: 'deployment',
        opaPropertyName: null,
        alias: null,
        icon: null
      }
    ]
  };

  detailDataSource = {
    id: '6707e3c093770d823774ff9a',
    name: 'Nome b5b-48ce-9b21-9abe2f',
    uri: '/projects/6698da34c82181554163c80b/providers/Aruba.Baremetal/servers/6707e3c093770d823774ff9a',
    tag: [],
    creationDate: '2024-10-10T14:25:04.489+00:00',
    projectName: 'defaultproject',
    state: 'Active',
    badge: 'success',
    createdBy: 'aru-24468',
    changed: false,
    component: [
      {
        testName: "test1",
        testQuantity: "1"
      },
      {
        testName: "test2",
        testQuantity: "2"
      },
      {
        testName: "test3",
        testQuantity: "3"
      }
    ],
    region: {
      name: 'Bergamo - Nord Italia',
      value: 'ITBG-Bergamo',
      flag: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAAcACgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAgKCQUH/8QALhAAAAQEAwYFBQAAAAAAAAAAAAIFBgEDBAcICTgZVnR2trcREhZTk5WW1NbX/8QAFwEBAAMAAAAAAAAAAAAAAAAACQcICv/EADMRAAEDAwEDBw0BAAAAAAAAAAECAwQFBhEABxITCAkXIXaUtTE1Njc4VFVxdXe0ttTV/9oADAMBAAIRAxEAPwDsB48uLV/bHgn72+c4RwPHlxav7Y8E/e3znBu7P/TuzO1Vv+KxNV5o3nel/UIf5DeqdRJrmya0nvyrb/pWgFZQk1zZNaT35Vt/0rQCeuWj6pKd22o/hVe0zvNYe0jW/tRc/wCxWdrNkAAAr9aGdMwHjy4tX9seCfvb5zh2tmrYveu7P11n/og9zwzYILUWnvkzXm3XBcOtVEyQ45dPTrSs26mgOVRbC2nT4zpVC002oNEkioOeV5KqXAs2BTHhMJCJDX+si0qlFvK05Lj8Itx7koj6whx8rKGqlFcUEhUZKSop6kgqSCfKQOvWFulUqQ3VKc4pbJCJ0RRAUvOA+2TjLYGfmRrSgSa5smtJ78q2/wClaAWDel0/3qz5JH44xsxdYBrPXyv863w7HJcpOVqhNbKeenbqw16ROhJTW+mSZBiyVJmq9TCacp4xmmjVmIY0IRISXDxhGaOVrR5VwbMYECG4w08m76VIKpSnEN7jdMraVDLTTyt4lwYG5jAOVDqys/Nu3TT7N2+1mr1RmY/GXszuGGEQG2HX+K9X7TcSopkSIrfDAZUFHilQJThJBJEswBQRso8O++d6PuJj/wA6ADe6Mq973SO8Tf4NOd0+Wf8ADbl7nS/9nX//2Q=='
    },
    totalPrice: 0,
    category: {
      id: '66e41915e044fb24a79deefd',
      name: 'Baremetal'
    },
    actions: [
      {
        key: 'renew',
        disabled: false,
        executable: true
      },
      {
        key: 'upgrade',
        disabled: false,
        executable: true
      },
      {
        key: 'upgrade-renew',
        disabled: false,
        executable: true
      },
      {
        key: 'edit',
        disabled: false,
        executable: true
      },
      {
        key: 'restart',
        disabled: false,
        executable: true
      }
    ],
    originServerId: '1ca68076-5fd8-4742-bcbc-ac9c4ff9d28b',
    note: 'NOtes',
    serverName: 'f05ed0a4-0af6-4915-843a-0b359fc629aa',
    processor: {
      model: 'Model 4',
      description: 'Model Name 4',
      name: 'Name 4'
    },
    pleskLicense: {
      code: 'Code 488',
      description: 'Description 488',
      activationDate: '2024-10-10T14:25:04.488+00:00',
      serverIp: '10.20.90.2',
      activationCode: '0a1f6603-ee76-4852-9da5-ee75ff9dcaf0'
    },
    operatingSystem: 'Windows',
    ram: '16GB',
    port: 4488,
    ip: '127.9.8.1',
    island: 'Isola 4',
    hdd: 'Hard disk 60gb',
    dueDate: '2025-04-10T14:25:04.488+00:00',
    deployment: {
      typology: {
        id: 'server'
      },
      actions: [
        {
          key: 'renew',
          disabled: false,
          executable: true
        },
        {
          key: 'upgrade',
          disabled: false,
          executable: true
        },
        {
          key: 'upgrade-renew',
          disabled: false,
          executable: true
        },
        {
          key: 'edit',
          disabled: false,
          executable: true
        },
        {
          key: 'restart',
          disabled: false,
          executable: true
        }
      ]
    }
  };
  serverFamiliesTableTemplate = [
      {
          "id": "0",
          "name": "AV - 101",
          "cpu": "Intel Xeon E3x o sup {core} Core",
          "cpuIcon": "icon-1",
          "processor": "Intel Xeon",
          "cores": 8,
          "ram": 16,
          "ramString": "RAM_VALUE_FROM",
          "ramFrom": "16",
          "hddGB": 960,
          "hddType": "HddSas",
          "hdd": "2x480 GB",
          "connectivity": "Unlimited",
          "locations": [
              {
                  "value": "DEFRA-Frankfurt",
                  "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzgwNykiPgo8bWFzayBpZD0ibWFzazBfMjVfODA3IiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV84MDcpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjRTAwMDAwIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAxMEgyMVYxNUgwVjEwWiIgZmlsbD0iI0ZGQ0YwMCIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEgyMVY1SDBWMFoiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik0xOSAwLjVIMkMxLjE3MTU3IDAuNSAwLjUgMS4xNzE1NyAwLjUgMlYxM0MwLjUgMTMuODI4NCAxLjE3MTU3IDE0LjUgMiAxNC41SDE5QzE5LjgyODQgMTQuNSAyMC41IDEzLjgyODQgMjAuNSAxM1YyQzIwLjUgMS4xNzE1NyAxOS44Mjg0IDAuNSAxOSAwLjVaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8yNV84MDciPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
              }
          ],
          "priceString": "PROVISIONING_FILE.PROVISIONING.SERVER_FAMILIES.TABLE.REFACTOR_VALUE.PRICE_VALUE_FROM",
          "priceFrom": 10,
          "priceSetup": 44.9,
          "offer": "1 mese gratis",
          "useCase": "Caso d'uso 1",
          "family": "Famiglia 1"
      },
      {
          "id": "1",
          "name": "RS - 102",
          "cpu": "AMD Ryzen {7} 7{7}00x o sup {core} Core",
          "cpuIcon": "icon-1",
          "processor": "AMD Ryzen",
          "cores": 16,
          "ram": 32,
          "ramString": "RAM_VALUE_TO",
          "ramFrom": "32",
          "ramTo": "128",
          "hddGB": 1000,
          "hddType": "HddPas",
          "hddFrom": "2x500 GB",
          "connectivity": "1 GB/s",
          "locations": [
              {
                  "value": "DEFRA-Frankfurt",
                  "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzgwNykiPgo8bWFzayBpZD0ibWFzazBfMjVfODA3IiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV84MDcpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjRTAwMDAwIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAxMEgyMVYxNUgwVjEwWiIgZmlsbD0iI0ZGQ0YwMCIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEgyMVY1SDBWMFoiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik0xOSAwLjVIMkMxLjE3MTU3IDAuNSAwLjUgMS4xNzE1NyAwLjUgMlYxM0MwLjUgMTMuODI4NCAxLjE3MTU3IDE0LjUgMiAxNC41SDE5QzE5LjgyODQgMTQuNSAyMC41IDEzLjgyODQgMjAuNSAxM1YyQzIwLjUgMS4xNzE1NyAxOS44Mjg0IDAuNSAxOSAwLjVaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8yNV84MDciPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
              },
              {
                  "value": "UKLON-Londra",
                  "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1Xzk1MCkiPgo8bWFzayBpZD0ibWFzazBfMjVfOTUwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV85NTApIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjMjI0MzhCIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMyAxTDAuOTczOTk5IDEuMDI2TDAuOTk5OTk5IDNMMTcuOTgyIDE0LjAyOEwyMC4wMTkgMTMuOTkxTDE5Ljk4MSAxMi4wMjlMMyAxWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yIDFMMSAyTDE5IDE0TDIwIDEzTDIgMVoiIGZpbGw9IiNDNzE1MkEiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xOCAxSDIwVjNDMjAgMyA4LjI1IDEwLjM5NiAzLjAxOCAxNC4wMjhDMi45NTUgMTQuMDcyIDEuMDIgMTQuMDMxIDEuMDIgMTQuMDMxTDAuODY1IDEyLjEzTDE4IDFaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTE5LjA0MyAwLjk3MkwyMCAyTDIgMTRMMSAxM0wxOS4wNDMgMC45NzJaIiBmaWxsPSIjQzcxNTJBIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNOCAxSDEzVjVIMjBWMTBIMTNWMTRIOFYxMEgxVjVIOFYxWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05IDFIMTJWNkgyMFY5SDEyVjE0SDlWOUgxVjZIOVYxWiIgZmlsbD0iI0M3MTUyQSIvPgo8cGF0aCBkPSJNMTkgMC41SDJDMS4xNzE1NyAwLjUgMC41IDEuMTcxNTcgMC41IDJWMTNDMC41IDEzLjgyODQgMS4xNzE1NyAxNC41IDIgMTQuNUgxOUMxOS44Mjg0IDE0LjUgMjAuNSAxMy44Mjg0IDIwLjUgMTNWMkMyMC41IDEuMTcxNTcgMTkuODI4NCAwLjUgMTkgMC41WiIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L2c+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMjVfOTUwIj4KPHJlY3Qgd2lkdGg9IjIxIiBoZWlnaHQ9IjE1IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo="
              },
              {
                  "value": "PLWAR-Warsaw",
                  "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzE2MDgpIj4KPG1hc2sgaWQ9Im1hc2swXzI1XzE2MDgiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyMSIgaGVpZ2h0PSIxNSI+CjxwYXRoIGQ9Ik0xOSAwSDJDMC44OTU0MyAwIDAgMC44OTU0MyAwIDJWMTNDMCAxNC4xMDQ2IDAuODk1NDMgMTUgMiAxNUgxOUMyMC4xMDQ2IDE1IDIxIDE0LjEwNDYgMjEgMTNWMkMyMSAwLjg5NTQzIDIwLjEwNDYgMCAxOSAwWiIgZmlsbD0id2hpdGUiLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzI1XzE2MDgpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjREYwQTM3Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDIxVjhIMFYwWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZD0iTTE5IDAuNUgyQzEuMTcxNTcgMC41IDAuNSAxLjE3MTU3IDAuNSAyVjEzQzAuNSAxMy44Mjg0IDEuMTcxNTcgMTQuNSAyIDE0LjVIMTlDMTkuODI4NCAxNC41IDIwLjUgMTMuODI4NCAyMC41IDEzVjJDMjAuNSAxLjE3MTU3IDE5LjgyODQgMC41IDE5IDAuNVoiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI1XzE2MDgiPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
              },
              {
                  "value": "FRPAR-Paris Saint-Denis",
                  "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzkzNikiPgo8bWFzayBpZD0ibWFzazBfMjVfOTM2IiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV85MzYpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEg3VjE1SDBWMFoiIGZpbGw9IiMwMDFDOTgiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNCAwSDIxVjE1SDE0VjBaIiBmaWxsPSIjRjAyNTMyIi8+CjxwYXRoIGQ9Ik0xOSAwLjVIMkMxLjE3MTU3IDAuNSAwLjUgMS4xNzE1NyAwLjUgMlYxM0MwLjUgMTMuODI4NCAxLjE3MTU3IDE0LjUgMiAxNC41SDE5QzE5LjgyODQgMTQuNSAyMC41IDEzLjgyODQgMjAuNSAxM1YyQzIwLjUgMS4xNzE1NyAxOS44Mjg0IDAuNSAxOSAwLjVaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8yNV85MzYiPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
              },
              {
                  "value": "CZPT-Ktis",
                  "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzgwMCkiPgo8bWFzayBpZD0ibWFzazBfMjVfODAwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV84MDApIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjRDkwRDA4Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDIxVjdIMFYwWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDBMMTAgNy41TDAgMTVWMFoiIGZpbGw9IiMwQjQzODAiLz4KPHBhdGggZD0iTTE5IDAuNUgyQzEuMTcxNTcgMC41IDAuNSAxLjE3MTU3IDAuNSAyVjEzQzAuNSAxMy44Mjg0IDEuMTcxNTcgMTQuNSAyIDE0LjVIMTlDMTkuODI4NCAxNC41IDIwLjUgMTMuODI4NCAyMC41IDEzVjJDMjAuNSAxLjE3MTU3IDE5LjgyODQgMC41IDE5IDAuNVoiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI1XzgwMCI+CjxyZWN0IHdpZHRoPSIyMSIgaGVpZ2h0PSIxNSIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K"
              },
              {
                  "value": "ITBG-Bergamo",
                  "flag": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAAcACgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAgKCQUH/8QALhAAAAQEAwYFBQAAAAAAAAAAAAIFBgEDBAcICTgZVnR2trcREhZTk5WW1NbX/8QAFwEBAAMAAAAAAAAAAAAAAAAACQcICv/EADMRAAEDAwEDBw0BAAAAAAAAAAECAwQFBhEABxITCAkXIXaUtTE1Njc4VFVxdXe0ttTV/9oADAMBAAIRAxEAPwDsB48uLV/bHgn72+c4RwPHlxav7Y8E/e3znBu7P/TuzO1Vv+KxNV5o3nel/UIf5DeqdRJrmya0nvyrb/pWgFZQk1zZNaT35Vt/0rQCeuWj6pKd22o/hVe0zvNYe0jW/tRc/wCxWdrNkAAAr9aGdMwHjy4tX9seCfvb5zh2tmrYveu7P11n/og9zwzYILUWnvkzXm3XBcOtVEyQ45dPTrSs26mgOVRbC2nT4zpVC002oNEkioOeV5KqXAs2BTHhMJCJDX+si0qlFvK05Lj8Itx7koj6whx8rKGqlFcUEhUZKSop6kgqSCfKQOvWFulUqQ3VKc4pbJCJ0RRAUvOA+2TjLYGfmRrSgSa5smtJ78q2/wClaAWDel0/3qz5JH44xsxdYBrPXyv863w7HJcpOVqhNbKeenbqw16ROhJTW+mSZBiyVJmq9TCacp4xmmjVmIY0IRISXDxhGaOVrR5VwbMYECG4w08m76VIKpSnEN7jdMraVDLTTyt4lwYG5jAOVDqys/Nu3TT7N2+1mr1RmY/GXszuGGEQG2HX+K9X7TcSopkSIrfDAZUFHilQJThJBJEswBQRso8O++d6PuJj/wA6ADe6Mq973SO8Tf4NOd0+Wf8ADbl7nS/9nX//2Q=="
              },
              {
                  "value": "ITAR-Arezzo",
                  "flag": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAAcACgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAgKCQUH/8QALhAAAAQEAwYFBQAAAAAAAAAAAAIFBgEDBAcICTgZVnR2trcREhZTk5WW1NbX/8QAFwEBAAMAAAAAAAAAAAAAAAAACQcICv/EADMRAAEDAwEDBw0BAAAAAAAAAAECAwQFBhEABxITCAkXIXaUtTE1Njc4VFVxdXe0ttTV/9oADAMBAAIRAxEAPwDsB48uLV/bHgn72+c4RwPHlxav7Y8E/e3znBu7P/TuzO1Vv+KxNV5o3nel/UIf5DeqdRJrmya0nvyrb/pWgFZQk1zZNaT35Vt/0rQCeuWj6pKd22o/hVe0zvNYe0jW/tRc/wCxWdrNkAAAr9aGdMwHjy4tX9seCfvb5zh2tmrYveu7P11n/og9zwzYILUWnvkzXm3XBcOtVEyQ45dPTrSs26mgOVRbC2nT4zpVC002oNEkioOeV5KqXAs2BTHhMJCJDX+si0qlFvK05Lj8Itx7koj6whx8rKGqlFcUEhUZKSop6kgqSCfKQOvWFulUqQ3VKc4pbJCJ0RRAUvOA+2TjLYGfmRrSgSa5smtJ78q2/wClaAWDel0/3qz5JH44xsxdYBrPXyv863w7HJcpOVqhNbKeenbqw16ROhJTW+mSZBiyVJmq9TCacp4xmmjVmIY0IRISXDxhGaOVrR5VwbMYECG4w08m76VIKpSnEN7jdMraVDLTTyt4lwYG5jAOVDqys/Nu3TT7N2+1mr1RmY/GXszuGGEQG2HX+K9X7TcSopkSIrfDAZUFHilQJThJBJEswBQRso8O++d6PuJj/wA6ADe6Mq973SO8Tf4NOd0+Wf8ADbl7nS/9nX//2Q=="
              }
          ],
          "priceString": "PROVISIONING_FILE.PROVISIONING.SERVER_FAMILIES.TABLE.REFACTOR_VALUE.PRICE_VALUE",
          "price": 9.99,
          "priceSetup": 44.9,
          "offer": "2 mese gratis",
          "useCase": "Caso d'uso 2",
          "family": "Famiglia 2"
      }
      // {
      //     "id": "2",
      //     "name": "RD103",
      //     "cpu": "Intel Raptor Lake {9} o sup {core} Core",
      //     "cpuIcon": "icon-1",
      //     "processor": "Intel Raptor Lake",
      //     "cores": 24,
      //     "ram": 64,
      //     "ramFrom": "64",
      //     "hddGB": 2048,
      //     "hddType": "HddSas",
      //     "hdd": "3 x 2TB",
      //     "connectivity": "Unlimited",
      //     "locations": [
      //         {
      //             "value": "PLWAR-Warsaw",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzE2MDgpIj4KPG1hc2sgaWQ9Im1hc2swXzI1XzE2MDgiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyMSIgaGVpZ2h0PSIxNSI+CjxwYXRoIGQ9Ik0xOSAwSDJDMC44OTU0MyAwIDAgMC44OTU0MyAwIDJWMTNDMCAxNC4xMDQ2IDAuODk1NDMgMTUgMiAxNUgxOUMyMC4xMDQ2IDE1IDIxIDE0LjEwNDYgMjEgMTNWMkMyMSAwLjg5NTQzIDIwLjEwNDYgMCAxOSAwWiIgZmlsbD0id2hpdGUiLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzI1XzE2MDgpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjREYwQTM3Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDIxVjhIMFYwWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZD0iTTE5IDAuNUgyQzEuMTcxNTcgMC41IDAuNSAxLjE3MTU3IDAuNSAyVjEzQzAuNSAxMy44Mjg0IDEuMTcxNTcgMTQuNSAyIDE0LjVIMTlDMTkuODI4NCAxNC41IDIwLjUgMTMuODI4NCAyMC41IDEzVjJDMjAuNSAxLjE3MTU3IDE5LjgyODQgMC41IDE5IDAuNVoiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI1XzE2MDgiPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
      //         }
      //     ],
      //     "priceFrom": 19.99,
      //     "priceSetup": 44.9,
      //     "offer": "48 ore gratis",
      //     "useCase": "Caso d'uso 3",
      //     "family": "Famiglia 3"
      // },
      // {
      //     "id": "3",
      //     "name": "AV - 104",
      //     "cpu": "AMD Epyc 731{5} o sup {core} Core",
      //     "cpuIcon": "icon-1",
      //     "processor": "AMD Epyc",
      //     "cores": 32,
      //     "ram": 16,
      //     "ramFrom": "16",
      //     "ramTo": "256",
      //     "hddGB": 4096,
      //     "hddType": "HddPas",
      //     "hddFrom": "2x 4TB",
      //     "connectivity": "1 GB/s",
      //     "locations": [
      //         {
      //             "value": "DEFRA-Frankfurt",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzgwNykiPgo8bWFzayBpZD0ibWFzazBfMjVfODA3IiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV84MDcpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjRTAwMDAwIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAxMEgyMVYxNUgwVjEwWiIgZmlsbD0iI0ZGQ0YwMCIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEgyMVY1SDBWMFoiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik0xOSAwLjVIMkMxLjE3MTU3IDAuNSAwLjUgMS4xNzE1NyAwLjUgMlYxM0MwLjUgMTMuODI4NCAxLjE3MTU3IDE0LjUgMiAxNC41SDE5QzE5LjgyODQgMTQuNSAyMC41IDEzLjgyODQgMjAuNSAxM1YyQzIwLjUgMS4xNzE1NyAxOS44Mjg0IDAuNSAxOSAwLjVaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8yNV84MDciPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
      //         },
      //         {
      //             "value": "UKLON-Londra",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1Xzk1MCkiPgo8bWFzayBpZD0ibWFzazBfMjVfOTUwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV85NTApIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjMjI0MzhCIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMyAxTDAuOTczOTk5IDEuMDI2TDAuOTk5OTk5IDNMMTcuOTgyIDE0LjAyOEwyMC4wMTkgMTMuOTkxTDE5Ljk4MSAxMi4wMjlMMyAxWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yIDFMMSAyTDE5IDE0TDIwIDEzTDIgMVoiIGZpbGw9IiNDNzE1MkEiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xOCAxSDIwVjNDMjAgMyA4LjI1IDEwLjM5NiAzLjAxOCAxNC4wMjhDMi45NTUgMTQuMDcyIDEuMDIgMTQuMDMxIDEuMDIgMTQuMDMxTDAuODY1IDEyLjEzTDE4IDFaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTE5LjA0MyAwLjk3MkwyMCAyTDIgMTRMMSAxM0wxOS4wNDMgMC45NzJaIiBmaWxsPSIjQzcxNTJBIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNOCAxSDEzVjVIMjBWMTBIMTNWMTRIOFYxMEgxVjVIOFYxWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05IDFIMTJWNkgyMFY5SDEyVjE0SDlWOUgxVjZIOVYxWiIgZmlsbD0iI0M3MTUyQSIvPgo8cGF0aCBkPSJNMTkgMC41SDJDMS4xNzE1NyAwLjUgMC41IDEuMTcxNTcgMC41IDJWMTNDMC41IDEzLjgyODQgMS4xNzE1NyAxNC41IDIgMTQuNUgxOUMxOS44Mjg0IDE0LjUgMjAuNSAxMy44Mjg0IDIwLjUgMTNWMkMyMC41IDEuMTcxNTcgMTkuODI4NCAwLjUgMTkgMC41WiIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L2c+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMjVfOTUwIj4KPHJlY3Qgd2lkdGg9IjIxIiBoZWlnaHQ9IjE1IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo="
      //         },
      //         {
      //             "value": "PLWAR-Warsaw",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzE2MDgpIj4KPG1hc2sgaWQ9Im1hc2swXzI1XzE2MDgiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyMSIgaGVpZ2h0PSIxNSI+CjxwYXRoIGQ9Ik0xOSAwSDJDMC44OTU0MyAwIDAgMC44OTU0MyAwIDJWMTNDMCAxNC4xMDQ2IDAuODk1NDMgMTUgMiAxNUgxOUMyMC4xMDQ2IDE1IDIxIDE0LjEwNDYgMjEgMTNWMkMyMSAwLjg5NTQzIDIwLjEwNDYgMCAxOSAwWiIgZmlsbD0id2hpdGUiLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzI1XzE2MDgpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjREYwQTM3Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDIxVjhIMFYwWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZD0iTTE5IDAuNUgyQzEuMTcxNTcgMC41IDAuNSAxLjE3MTU3IDAuNSAyVjEzQzAuNSAxMy44Mjg0IDEuMTcxNTcgMTQuNSAyIDE0LjVIMTlDMTkuODI4NCAxNC41IDIwLjUgMTMuODI4NCAyMC41IDEzVjJDMjAuNSAxLjE3MTU3IDE5LjgyODQgMC41IDE5IDAuNVoiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI1XzE2MDgiPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
      //         },
      //         {
      //             "value": "FRPAR-Paris Saint-Denis",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzkzNikiPgo8bWFzayBpZD0ibWFzazBfMjVfOTM2IiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV85MzYpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEg3VjE1SDBWMFoiIGZpbGw9IiMwMDFDOTgiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNCAwSDIxVjE1SDE0VjBaIiBmaWxsPSIjRjAyNTMyIi8+CjxwYXRoIGQ9Ik0xOSAwLjVIMkMxLjE3MTU3IDAuNSAwLjUgMS4xNzE1NyAwLjUgMlYxM0MwLjUgMTMuODI4NCAxLjE3MTU3IDE0LjUgMiAxNC41SDE5QzE5LjgyODQgMTQuNSAyMC41IDEzLjgyODQgMjAuNSAxM1YyQzIwLjUgMS4xNzE1NyAxOS44Mjg0IDAuNSAxOSAwLjVaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8yNV85MzYiPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
      //         },
      //         {
      //             "value": "CZPT-Ktis",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzgwMCkiPgo8bWFzayBpZD0ibWFzazBfMjVfODAwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV84MDApIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjRDkwRDA4Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDIxVjdIMFYwWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDBMMTAgNy41TDAgMTVWMFoiIGZpbGw9IiMwQjQzODAiLz4KPHBhdGggZD0iTTE5IDAuNUgyQzEuMTcxNTcgMC41IDAuNSAxLjE3MTU3IDAuNSAyVjEzQzAuNSAxMy44Mjg0IDEuMTcxNTcgMTQuNSAyIDE0LjVIMTlDMTkuODI4NCAxNC41IDIwLjUgMTMuODI4NCAyMC41IDEzVjJDMjAuNSAxLjE3MTU3IDE5LjgyODQgMC41IDE5IDAuNVoiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI1XzgwMCI+CjxyZWN0IHdpZHRoPSIyMSIgaGVpZ2h0PSIxNSIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K"
      //         },
      //         {
      //             "value": "ITBG-Bergamo",
      //             "flag": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAAcACgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAgKCQUH/8QALhAAAAQEAwYFBQAAAAAAAAAAAAIFBgEDBAcICTgZVnR2trcREhZTk5WW1NbX/8QAFwEBAAMAAAAAAAAAAAAAAAAACQcICv/EADMRAAEDAwEDBw0BAAAAAAAAAAECAwQFBhEABxITCAkXIXaUtTE1Njc4VFVxdXe0ttTV/9oADAMBAAIRAxEAPwDsB48uLV/bHgn72+c4RwPHlxav7Y8E/e3znBu7P/TuzO1Vv+KxNV5o3nel/UIf5DeqdRJrmya0nvyrb/pWgFZQk1zZNaT35Vt/0rQCeuWj6pKd22o/hVe0zvNYe0jW/tRc/wCxWdrNkAAAr9aGdMwHjy4tX9seCfvb5zh2tmrYveu7P11n/og9zwzYILUWnvkzXm3XBcOtVEyQ45dPTrSs26mgOVRbC2nT4zpVC002oNEkioOeV5KqXAs2BTHhMJCJDX+si0qlFvK05Lj8Itx7koj6whx8rKGqlFcUEhUZKSop6kgqSCfKQOvWFulUqQ3VKc4pbJCJ0RRAUvOA+2TjLYGfmRrSgSa5smtJ78q2/wClaAWDel0/3qz5JH44xsxdYBrPXyv863w7HJcpOVqhNbKeenbqw16ROhJTW+mSZBiyVJmq9TCacp4xmmjVmIY0IRISXDxhGaOVrR5VwbMYECG4w08m76VIKpSnEN7jdMraVDLTTyt4lwYG5jAOVDqys/Nu3TT7N2+1mr1RmY/GXszuGGEQG2HX+K9X7TcSopkSIrfDAZUFHilQJThJBJEswBQRso8O++d6PuJj/wA6ADe6Mq973SO8Tf4NOd0+Wf8ADbl7nS/9nX//2Q=="
      //         },
      //         {
      //             "value": "ITAR-Arezzo",
      //             "flag": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAAcACgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAgKCQUH/8QALhAAAAQEAwYFBQAAAAAAAAAAAAIFBgEDBAcICTgZVnR2trcREhZTk5WW1NbX/8QAFwEBAAMAAAAAAAAAAAAAAAAACQcICv/EADMRAAEDAwEDBw0BAAAAAAAAAAECAwQFBhEABxITCAkXIXaUtTE1Njc4VFVxdXe0ttTV/9oADAMBAAIRAxEAPwDsB48uLV/bHgn72+c4RwPHlxav7Y8E/e3znBu7P/TuzO1Vv+KxNV5o3nel/UIf5DeqdRJrmya0nvyrb/pWgFZQk1zZNaT35Vt/0rQCeuWj6pKd22o/hVe0zvNYe0jW/tRc/wCxWdrNkAAAr9aGdMwHjy4tX9seCfvb5zh2tmrYveu7P11n/og9zwzYILUWnvkzXm3XBcOtVEyQ45dPTrSs26mgOVRbC2nT4zpVC002oNEkioOeV5KqXAs2BTHhMJCJDX+si0qlFvK05Lj8Itx7koj6whx8rKGqlFcUEhUZKSop6kgqSCfKQOvWFulUqQ3VKc4pbJCJ0RRAUvOA+2TjLYGfmRrSgSa5smtJ78q2/wClaAWDel0/3qz5JH44xsxdYBrPXyv863w7HJcpOVqhNbKeenbqw16ROhJTW+mSZBiyVJmq9TCacp4xmmjVmIY0IRISXDxhGaOVrR5VwbMYECG4w08m76VIKpSnEN7jdMraVDLTTyt4lwYG5jAOVDqys/Nu3TT7N2+1mr1RmY/GXszuGGEQG2HX+K9X7TcSopkSIrfDAZUFHilQJThJBJEswBQRso8O++d6PuJj/wA6ADe6Mq973SO8Tf4NOd0+Wf8ADbl7nS/9nX//2Q=="
      //         }
      //     ],
      //     "price": 29.99,
      //     "priceSetup": 44.9,
      //     "offer": "10 giorni gratis",
      //     "useCase": "Caso d'uso 4",
      //     "family": "Famiglia 1"
      // },
      // {
      //     "id": "4",
      //     "name": "RS - 105",
      //     "cpu": "Intel Xeon E3x o sup {core} Core",
      //     "cpuIcon": "icon-1",
      //     "processor": "Intel Xeon",
      //     "cores": 8,
      //     "ram": 32,
      //     "ramFrom": "32",
      //     "hddGB": 8192,
      //     "hddType": "HddSas",
      //     "hdd": "2x 8TB",
      //     "connectivity": "Unlimited",
      //     "locations": [
      //         {
      //             "value": "CZPT-Ktis",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzgwMCkiPgo8bWFzayBpZD0ibWFzazBfMjVfODAwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV84MDApIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjRDkwRDA4Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDIxVjdIMFYwWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDBMMTAgNy41TDAgMTVWMFoiIGZpbGw9IiMwQjQzODAiLz4KPHBhdGggZD0iTTE5IDAuNUgyQzEuMTcxNTcgMC41IDAuNSAxLjE3MTU3IDAuNSAyVjEzQzAuNSAxMy44Mjg0IDEuMTcxNTcgMTQuNSAyIDE0LjVIMTlDMTkuODI4NCAxNC41IDIwLjUgMTMuODI4NCAyMC41IDEzVjJDMjAuNSAxLjE3MTU3IDE5LjgyODQgMC41IDE5IDAuNVoiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI1XzgwMCI+CjxyZWN0IHdpZHRoPSIyMSIgaGVpZ2h0PSIxNSIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K"
      //         }
      //     ],
      //     "priceFrom": 39.99,
      //     "priceSetup": 44.9,
      //     "offer": "1 mese gratis",
      //     "useCase": "Caso d'uso 5",
      //     "family": "Famiglia 2"
      // },
      // {
      //     "id": "5",
      //     "name": "RD106",
      //     "cpu": "AMD Ryzen {9} 7{9}00x o sup {core} Core",
      //     "cpuIcon": "icon-1",
      //     "processor": "AMD Ryzen",
      //     "cores": 16,
      //     "ram": 64,
      //     "ramFrom": "64",
      //     "ramTo": "256",
      //     "hddGB": 960,
      //     "hddType": "HddSas",
      //     "hddFrom": "2x480 GB",
      //     "connectivity": "1 GB/s",
      //     "locations": [
      //         {
      //             "value": "DEFRA-Frankfurt",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzgwNykiPgo8bWFzayBpZD0ibWFzazBfMjVfODA3IiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV84MDcpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjRTAwMDAwIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAxMEgyMVYxNUgwVjEwWiIgZmlsbD0iI0ZGQ0YwMCIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEgyMVY1SDBWMFoiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik0xOSAwLjVIMkMxLjE3MTU3IDAuNSAwLjUgMS4xNzE1NyAwLjUgMlYxM0MwLjUgMTMuODI4NCAxLjE3MTU3IDE0LjUgMiAxNC41SDE5QzE5LjgyODQgMTQuNSAyMC41IDEzLjgyODQgMjAuNSAxM1YyQzIwLjUgMS4xNzE1NyAxOS44Mjg0IDAuNSAxOSAwLjVaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8yNV84MDciPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
      //         },
      //         {
      //             "value": "UKLON-Londra",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1Xzk1MCkiPgo8bWFzayBpZD0ibWFzazBfMjVfOTUwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV85NTApIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjMjI0MzhCIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMyAxTDAuOTczOTk5IDEuMDI2TDAuOTk5OTk5IDNMMTcuOTgyIDE0LjAyOEwyMC4wMTkgMTMuOTkxTDE5Ljk4MSAxMi4wMjlMMyAxWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yIDFMMSAyTDE5IDE0TDIwIDEzTDIgMVoiIGZpbGw9IiNDNzE1MkEiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xOCAxSDIwVjNDMjAgMyA4LjI1IDEwLjM5NiAzLjAxOCAxNC4wMjhDMi45NTUgMTQuMDcyIDEuMDIgMTQuMDMxIDEuMDIgMTQuMDMxTDAuODY1IDEyLjEzTDE4IDFaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTE5LjA0MyAwLjk3MkwyMCAyTDIgMTRMMSAxM0wxOS4wNDMgMC45NzJaIiBmaWxsPSIjQzcxNTJBIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNOCAxSDEzVjVIMjBWMTBIMTNWMTRIOFYxMEgxVjVIOFYxWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05IDFIMTJWNkgyMFY5SDEyVjE0SDlWOUgxVjZIOVYxWiIgZmlsbD0iI0M3MTUyQSIvPgo8cGF0aCBkPSJNMTkgMC41SDJDMS4xNzE1NyAwLjUgMC41IDEuMTcxNTcgMC41IDJWMTNDMC41IDEzLjgyODQgMS4xNzE1NyAxNC41IDIgMTQuNUgxOUMxOS44Mjg0IDE0LjUgMjAuNSAxMy44Mjg0IDIwLjUgMTNWMkMyMC41IDEuMTcxNTcgMTkuODI4NCAwLjUgMTkgMC41WiIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L2c+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMjVfOTUwIj4KPHJlY3Qgd2lkdGg9IjIxIiBoZWlnaHQ9IjE1IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo="
      //         },
      //         {
      //             "value": "PLWAR-Warsaw",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzE2MDgpIj4KPG1hc2sgaWQ9Im1hc2swXzI1XzE2MDgiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyMSIgaGVpZ2h0PSIxNSI+CjxwYXRoIGQ9Ik0xOSAwSDJDMC44OTU0MyAwIDAgMC44OTU0MyAwIDJWMTNDMCAxNC4xMDQ2IDAuODk1NDMgMTUgMiAxNUgxOUMyMC4xMDQ2IDE1IDIxIDE0LjEwNDYgMjEgMTNWMkMyMSAwLjg5NTQzIDIwLjEwNDYgMCAxOSAwWiIgZmlsbD0id2hpdGUiLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzI1XzE2MDgpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjREYwQTM3Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDIxVjhIMFYwWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZD0iTTE5IDAuNUgyQzEuMTcxNTcgMC41IDAuNSAxLjE3MTU3IDAuNSAyVjEzQzAuNSAxMy44Mjg0IDEuMTcxNTcgMTQuNSAyIDE0LjVIMTlDMTkuODI4NCAxNC41IDIwLjUgMTMuODI4NCAyMC41IDEzVjJDMjAuNSAxLjE3MTU3IDE5LjgyODQgMC41IDE5IDAuNVoiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI1XzE2MDgiPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
      //         },
      //         {
      //             "value": "FRPAR-Paris Saint-Denis",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzkzNikiPgo8bWFzayBpZD0ibWFzazBfMjVfOTM2IiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV85MzYpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEg3VjE1SDBWMFoiIGZpbGw9IiMwMDFDOTgiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNCAwSDIxVjE1SDE0VjBaIiBmaWxsPSIjRjAyNTMyIi8+CjxwYXRoIGQ9Ik0xOSAwLjVIMkMxLjE3MTU3IDAuNSAwLjUgMS4xNzE1NyAwLjUgMlYxM0MwLjUgMTMuODI4NCAxLjE3MTU3IDE0LjUgMiAxNC41SDE5QzE5LjgyODQgMTQuNSAyMC41IDEzLjgyODQgMjAuNSAxM1YyQzIwLjUgMS4xNzE1NyAxOS44Mjg0IDAuNSAxOSAwLjVaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8yNV85MzYiPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
      //         },
      //         {
      //             "value": "CZPT-Ktis",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzgwMCkiPgo8bWFzayBpZD0ibWFzazBfMjVfODAwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV84MDApIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjRDkwRDA4Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDIxVjdIMFYwWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDBMMTAgNy41TDAgMTVWMFoiIGZpbGw9IiMwQjQzODAiLz4KPHBhdGggZD0iTTE5IDAuNUgyQzEuMTcxNTcgMC41IDAuNSAxLjE3MTU3IDAuNSAyVjEzQzAuNSAxMy44Mjg0IDEuMTcxNTcgMTQuNSAyIDE0LjVIMTlDMTkuODI4NCAxNC41IDIwLjUgMTMuODI4NCAyMC41IDEzVjJDMjAuNSAxLjE3MTU3IDE5LjgyODQgMC41IDE5IDAuNVoiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI1XzgwMCI+CjxyZWN0IHdpZHRoPSIyMSIgaGVpZ2h0PSIxNSIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K"
      //         },
      //         {
      //             "value": "ITBG-Bergamo",
      //             "flag": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAAcACgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAgKCQUH/8QALhAAAAQEAwYFBQAAAAAAAAAAAAIFBgEDBAcICTgZVnR2trcREhZTk5WW1NbX/8QAFwEBAAMAAAAAAAAAAAAAAAAACQcICv/EADMRAAEDAwEDBw0BAAAAAAAAAAECAwQFBhEABxITCAkXIXaUtTE1Njc4VFVxdXe0ttTV/9oADAMBAAIRAxEAPwDsB48uLV/bHgn72+c4RwPHlxav7Y8E/e3znBu7P/TuzO1Vv+KxNV5o3nel/UIf5DeqdRJrmya0nvyrb/pWgFZQk1zZNaT35Vt/0rQCeuWj6pKd22o/hVe0zvNYe0jW/tRc/wCxWdrNkAAAr9aGdMwHjy4tX9seCfvb5zh2tmrYveu7P11n/og9zwzYILUWnvkzXm3XBcOtVEyQ45dPTrSs26mgOVRbC2nT4zpVC002oNEkioOeV5KqXAs2BTHhMJCJDX+si0qlFvK05Lj8Itx7koj6whx8rKGqlFcUEhUZKSop6kgqSCfKQOvWFulUqQ3VKc4pbJCJ0RRAUvOA+2TjLYGfmRrSgSa5smtJ78q2/wClaAWDel0/3qz5JH44xsxdYBrPXyv863w7HJcpOVqhNbKeenbqw16ROhJTW+mSZBiyVJmq9TCacp4xmmjVmIY0IRISXDxhGaOVrR5VwbMYECG4w08m76VIKpSnEN7jdMraVDLTTyt4lwYG5jAOVDqys/Nu3TT7N2+1mr1RmY/GXszuGGEQG2HX+K9X7TcSopkSIrfDAZUFHilQJThJBJEswBQRso8O++d6PuJj/wA6ADe6Mq973SO8Tf4NOd0+Wf8ADbl7nS/9nX//2Q=="
      //         },
      //         {
      //             "value": "ITAR-Arezzo",
      //             "flag": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAAcACgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAgKCQUH/8QALhAAAAQEAwYFBQAAAAAAAAAAAAIFBgEDBAcICTgZVnR2trcREhZTk5WW1NbX/8QAFwEBAAMAAAAAAAAAAAAAAAAACQcICv/EADMRAAEDAwEDBw0BAAAAAAAAAAECAwQFBhEABxITCAkXIXaUtTE1Njc4VFVxdXe0ttTV/9oADAMBAAIRAxEAPwDsB48uLV/bHgn72+c4RwPHlxav7Y8E/e3znBu7P/TuzO1Vv+KxNV5o3nel/UIf5DeqdRJrmya0nvyrb/pWgFZQk1zZNaT35Vt/0rQCeuWj6pKd22o/hVe0zvNYe0jW/tRc/wCxWdrNkAAAr9aGdMwHjy4tX9seCfvb5zh2tmrYveu7P11n/og9zwzYILUWnvkzXm3XBcOtVEyQ45dPTrSs26mgOVRbC2nT4zpVC002oNEkioOeV5KqXAs2BTHhMJCJDX+si0qlFvK05Lj8Itx7koj6whx8rKGqlFcUEhUZKSop6kgqSCfKQOvWFulUqQ3VKc4pbJCJ0RRAUvOA+2TjLYGfmRrSgSa5smtJ78q2/wClaAWDel0/3qz5JH44xsxdYBrPXyv863w7HJcpOVqhNbKeenbqw16ROhJTW+mSZBiyVJmq9TCacp4xmmjVmIY0IRISXDxhGaOVrR5VwbMYECG4w08m76VIKpSnEN7jdMraVDLTTyt4lwYG5jAOVDqys/Nu3TT7N2+1mr1RmY/GXszuGGEQG2HX+K9X7TcSopkSIrfDAZUFHilQJThJBJEswBQRso8O++d6PuJj/wA6ADe6Mq973SO8Tf4NOd0+Wf8ADbl7nS/9nX//2Q=="
      //         }
      //     ],
      //     "price": 49.99,
      //     "priceSetup": 44.9,
      //     "offer": "2 mese gratis",
      //     "useCase": "Caso d'uso 1",
      //     "family": "Famiglia 3"
      // },
      // {
      //     "id": "6",
      //     "name": "AV - 107",
      //     "cpu": "Intel Raptor Lake {5} o sup {core} Core",
      //     "cpuIcon": "icon-1",
      //     "processor": "Intel Raptor Lake",
      //     "cores": 24,
      //     "ram": 16,
      //     "ramFrom": "16",
      //     "hddGB": 1000,
      //     "hddType": "HddPas",
      //     "hdd": "2x500 GB",
      //     "connectivity": "Unlimited",
      //     "locations": [
      //         {
      //             "value": "ITAR-Arezzo",
      //             "flag": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAAcACgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAgKCQUH/8QALhAAAAQEAwYFBQAAAAAAAAAAAAIFBgEDBAcICTgZVnR2trcREhZTk5WW1NbX/8QAFwEBAAMAAAAAAAAAAAAAAAAACQcICv/EADMRAAEDAwEDBw0BAAAAAAAAAAECAwQFBhEABxITCAkXIXaUtTE1Njc4VFVxdXe0ttTV/9oADAMBAAIRAxEAPwDsB48uLV/bHgn72+c4RwPHlxav7Y8E/e3znBu7P/TuzO1Vv+KxNV5o3nel/UIf5DeqdRJrmya0nvyrb/pWgFZQk1zZNaT35Vt/0rQCeuWj6pKd22o/hVe0zvNYe0jW/tRc/wCxWdrNkAAAr9aGdMwHjy4tX9seCfvb5zh2tmrYveu7P11n/og9zwzYILUWnvkzXm3XBcOtVEyQ45dPTrSs26mgOVRbC2nT4zpVC002oNEkioOeV5KqXAs2BTHhMJCJDX+si0qlFvK05Lj8Itx7koj6whx8rKGqlFcUEhUZKSop6kgqSCfKQOvWFulUqQ3VKc4pbJCJ0RRAUvOA+2TjLYGfmRrSgSa5smtJ78q2/wClaAWDel0/3qz5JH44xsxdYBrPXyv863w7HJcpOVqhNbKeenbqw16ROhJTW+mSZBiyVJmq9TCacp4xmmjVmIY0IRISXDxhGaOVrR5VwbMYECG4w08m76VIKpSnEN7jdMraVDLTTyt4lwYG5jAOVDqys/Nu3TT7N2+1mr1RmY/GXszuGGEQG2HX+K9X7TcSopkSIrfDAZUFHilQJThJBJEswBQRso8O++d6PuJj/wA6ADe6Mq973SO8Tf4NOd0+Wf8ADbl7nS/9nX//2Q=="
      //         }
      //     ],
      //     "priceFrom": 59.99,
      //     "priceSetup": 44.9,
      //     "offer": "48 ore gratis",
      //     "useCase": "Caso d'uso 2",
      //     "family": "Famiglia 1"
      // },
      // {
      //     "id": "7",
      //     "name": "RS - 108",
      //     "cpu": "AMD Epyc 731{7} o sup {core} Core",
      //     "cpuIcon": "icon-1",
      //     "processor": "AMD Epyc",
      //     "cores": 32,
      //     "ram": 32,
      //     "ramFrom": "32",
      //     "ramTo": "128",
      //     "hddGB": 2048,
      //     "hddType": "HddSas",
      //     "hddFrom": "3 x 2TB",
      //     "connectivity": "1 GB/s",
      //     "locations": [
      //         {
      //             "value": "DEFRA-Frankfurt",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzgwNykiPgo8bWFzayBpZD0ibWFzazBfMjVfODA3IiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV84MDcpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjRTAwMDAwIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAxMEgyMVYxNUgwVjEwWiIgZmlsbD0iI0ZGQ0YwMCIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEgyMVY1SDBWMFoiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik0xOSAwLjVIMkMxLjE3MTU3IDAuNSAwLjUgMS4xNzE1NyAwLjUgMlYxM0MwLjUgMTMuODI4NCAxLjE3MTU3IDE0LjUgMiAxNC41SDE5QzE5LjgyODQgMTQuNSAyMC41IDEzLjgyODQgMjAuNSAxM1YyQzIwLjUgMS4xNzE1NyAxOS44Mjg0IDAuNSAxOSAwLjVaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8yNV84MDciPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
      //         },
      //         {
      //             "value": "UKLON-Londra",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1Xzk1MCkiPgo8bWFzayBpZD0ibWFzazBfMjVfOTUwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV85NTApIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjMjI0MzhCIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMyAxTDAuOTczOTk5IDEuMDI2TDAuOTk5OTk5IDNMMTcuOTgyIDE0LjAyOEwyMC4wMTkgMTMuOTkxTDE5Ljk4MSAxMi4wMjlMMyAxWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yIDFMMSAyTDE5IDE0TDIwIDEzTDIgMVoiIGZpbGw9IiNDNzE1MkEiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xOCAxSDIwVjNDMjAgMyA4LjI1IDEwLjM5NiAzLjAxOCAxNC4wMjhDMi45NTUgMTQuMDcyIDEuMDIgMTQuMDMxIDEuMDIgMTQuMDMxTDAuODY1IDEyLjEzTDE4IDFaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTE5LjA0MyAwLjk3MkwyMCAyTDIgMTRMMSAxM0wxOS4wNDMgMC45NzJaIiBmaWxsPSIjQzcxNTJBIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNOCAxSDEzVjVIMjBWMTBIMTNWMTRIOFYxMEgxVjVIOFYxWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05IDFIMTJWNkgyMFY5SDEyVjE0SDlWOUgxVjZIOVYxWiIgZmlsbD0iI0M3MTUyQSIvPgo8cGF0aCBkPSJNMTkgMC41SDJDMS4xNzE1NyAwLjUgMC41IDEuMTcxNTcgMC41IDJWMTNDMC41IDEzLjgyODQgMS4xNzE1NyAxNC41IDIgMTQuNUgxOUMxOS44Mjg0IDE0LjUgMjAuNSAxMy44Mjg0IDIwLjUgMTNWMkMyMC41IDEuMTcxNTcgMTkuODI4NCAwLjUgMTkgMC41WiIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L2c+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMjVfOTUwIj4KPHJlY3Qgd2lkdGg9IjIxIiBoZWlnaHQ9IjE1IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo="
      //         },
      //         {
      //             "value": "PLWAR-Warsaw",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzE2MDgpIj4KPG1hc2sgaWQ9Im1hc2swXzI1XzE2MDgiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyMSIgaGVpZ2h0PSIxNSI+CjxwYXRoIGQ9Ik0xOSAwSDJDMC44OTU0MyAwIDAgMC44OTU0MyAwIDJWMTNDMCAxNC4xMDQ2IDAuODk1NDMgMTUgMiAxNUgxOUMyMC4xMDQ2IDE1IDIxIDE0LjEwNDYgMjEgMTNWMkMyMSAwLjg5NTQzIDIwLjEwNDYgMCAxOSAwWiIgZmlsbD0id2hpdGUiLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzI1XzE2MDgpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjREYwQTM3Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDIxVjhIMFYwWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZD0iTTE5IDAuNUgyQzEuMTcxNTcgMC41IDAuNSAxLjE3MTU3IDAuNSAyVjEzQzAuNSAxMy44Mjg0IDEuMTcxNTcgMTQuNSAyIDE0LjVIMTlDMTkuODI4NCAxNC41IDIwLjUgMTMuODI4NCAyMC41IDEzVjJDMjAuNSAxLjE3MTU3IDE5LjgyODQgMC41IDE5IDAuNVoiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI1XzE2MDgiPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
      //         },
      //         {
      //             "value": "FRPAR-Paris Saint-Denis",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzkzNikiPgo8bWFzayBpZD0ibWFzazBfMjVfOTM2IiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV85MzYpIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMEg3VjE1SDBWMFoiIGZpbGw9IiMwMDFDOTgiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNCAwSDIxVjE1SDE0VjBaIiBmaWxsPSIjRjAyNTMyIi8+CjxwYXRoIGQ9Ik0xOSAwLjVIMkMxLjE3MTU3IDAuNSAwLjUgMS4xNzE1NyAwLjUgMlYxM0MwLjUgMTMuODI4NCAxLjE3MTU3IDE0LjUgMiAxNC41SDE5QzE5LjgyODQgMTQuNSAyMC41IDEzLjgyODQgMjAuNSAxM1YyQzIwLjUgMS4xNzE1NyAxOS44Mjg0IDAuNSAxOSAwLjVaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8yNV85MzYiPgo8cmVjdCB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg=="
      //         },
      //         {
      //             "value": "CZPT-Ktis",
      //             "flag": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyMSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI1XzgwMCkiPgo8bWFzayBpZD0ibWFzazBfMjVfODAwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjEiIGhlaWdodD0iMTUiPgo8cGF0aCBkPSJNMTkgMEgyQzAuODk1NDMgMCAwIDAuODk1NDMgMCAyVjEzQzAgMTQuMTA0NiAwLjg5NTQzIDE1IDIgMTVIMTlDMjAuMTA0NiAxNSAyMSAxNC4xMDQ2IDIxIDEzVjJDMjEgMC44OTU0MyAyMC4xMDQ2IDAgMTkgMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNV84MDApIj4KPHBhdGggZD0iTTE5IDBIMkMwLjg5NTQzIDAgMCAwLjg5NTQzIDAgMlYxM0MwIDE0LjEwNDYgMC44OTU0MyAxNSAyIDE1SDE5QzIwLjEwNDYgMTUgMjEgMTQuMTA0NiAyMSAxM1YyQzIxIDAuODk1NDMgMjAuMTA0NiAwIDE5IDBaIiBmaWxsPSIjRDkwRDA4Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMCAwSDIxVjdIMFYwWiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDBMMTAgNy41TDAgMTVWMFoiIGZpbGw9IiMwQjQzODAiLz4KPHBhdGggZD0iTTE5IDAuNUgyQzEuMTcxNTcgMC41IDAuNSAxLjE3MTU3IDAuNSAyVjEzQzAuNSAxMy44Mjg0IDEuMTcxNTcgMTQuNSAyIDE0LjVIMTlDMTkuODI4NCAxNC41IDIwLjUgMTMuODI4NCAyMC41IDEzVjJDMjAuNSAxLjE3MTU3IDE5LjgyODQgMC41IDE5IDAuNVoiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI1XzgwMCI+CjxyZWN0IHdpZHRoPSIyMSIgaGVpZ2h0PSIxNSIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K"
      //         },
      //         {
      //             "value": "ITBG-Bergamo",
      //             "flag": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAAcACgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAgKCQUH/8QALhAAAAQEAwYFBQAAAAAAAAAAAAIFBgEDBAcICTgZVnR2trcREhZTk5WW1NbX/8QAFwEBAAMAAAAAAAAAAAAAAAAACQcICv/EADMRAAEDAwEDBw0BAAAAAAAAAAECAwQFBhEABxITCAkXIXaUtTE1Njc4VFVxdXe0ttTV/9oADAMBAAIRAxEAPwDsB48uLV/bHgn72+c4RwPHlxav7Y8E/e3znBu7P/TuzO1Vv+KxNV5o3nel/UIf5DeqdRJrmya0nvyrb/pWgFZQk1zZNaT35Vt/0rQCeuWj6pKd22o/hVe0zvNYe0jW/tRc/wCxWdrNkAAAr9aGdMwHjy4tX9seCfvb5zh2tmrYveu7P11n/og9zwzYILUWnvkzXm3XBcOtVEyQ45dPTrSs26mgOVRbC2nT4zpVC002oNEkioOeV5KqXAs2BTHhMJCJDX+si0qlFvK05Lj8Itx7koj6whx8rKGqlFcUEhUZKSop6kgqSCfKQOvWFulUqQ3VKc4pbJCJ0RRAUvOA+2TjLYGfmRrSgSa5smtJ78q2/wClaAWDel0/3qz5JH44xsxdYBrPXyv863w7HJcpOVqhNbKeenbqw16ROhJTW+mSZBiyVJmq9TCacp4xmmjVmIY0IRISXDxhGaOVrR5VwbMYECG4w08m76VIKpSnEN7jdMraVDLTTyt4lwYG5jAOVDqys/Nu3TT7N2+1mr1RmY/GXszuGGEQG2HX+K9X7TcSopkSIrfDAZUFHilQJThJBJEswBQRso8O++d6PuJj/wA6ADe6Mq973SO8Tf4NOd0+Wf8ADbl7nS/9nX//2Q=="
      //         },
      //         {
      //             "value": "ITAR-Arezzo",
      //             "flag": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAAcACgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAgKCQUH/8QALhAAAAQEAwYFBQAAAAAAAAAAAAIFBgEDBAcICTgZVnR2trcREhZTk5WW1NbX/8QAFwEBAAMAAAAAAAAAAAAAAAAACQcICv/EADMRAAEDAwEDBw0BAAAAAAAAAAECAwQFBhEABxITCAkXIXaUtTE1Njc4VFVxdXe0ttTV/9oADAMBAAIRAxEAPwDsB48uLV/bHgn72+c4RwPHlxav7Y8E/e3znBu7P/TuzO1Vv+KxNV5o3nel/UIf5DeqdRJrmya0nvyrb/pWgFZQk1zZNaT35Vt/0rQCeuWj6pKd22o/hVe0zvNYe0jW/tRc/wCxWdrNkAAAr9aGdMwHjy4tX9seCfvb5zh2tmrYveu7P11n/og9zwzYILUWnvkzXm3XBcOtVEyQ45dPTrSs26mgOVRbC2nT4zpVC002oNEkioOeV5KqXAs2BTHhMJCJDX+si0qlFvK05Lj8Itx7koj6whx8rKGqlFcUEhUZKSop6kgqSCfKQOvWFulUqQ3VKc4pbJCJ0RRAUvOA+2TjLYGfmRrSgSa5smtJ78q2/wClaAWDel0/3qz5JH44xsxdYBrPXyv863w7HJcpOVqhNbKeenbqw16ROhJTW+mSZBiyVJmq9TCacp4xmmjVmIY0IRISXDxhGaOVrR5VwbMYECG4w08m76VIKpSnEN7jdMraVDLTTyt4lwYG5jAOVDqys/Nu3TT7N2+1mr1RmY/GXszuGGEQG2HX+K9X7TcSopkSIrfDAZUFHilQJThJBJEswBQRso8O++d6PuJj/wA6ADe6Mq973SO8Tf4NOd0+Wf8ADbl7nS/9nX//2Q=="
      //         }
      //     ],
      //     "price": 69.99,
      //     "priceSetup": 44.9,
      //     "offer": "10 giorni gratis",
      //     "useCase": "Caso d'uso 3",
      //     "family": "Famiglia 2"
      // }
  ]

  serverDetailTemplate = `kind: Template_DeploymentDetail_Servers
metadata:
  version: v1

spec:

  details:
    icon: >-
      business-line-server-dedicati
    name: "{{ name }}"
    elements:
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.STATE
        type: state
        value: "{{ state }}"
        badge: "{{ badge }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.MODEL
        value: "{{ processor.model }}"
        type: text
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.PROCESSOR
        type: text
        value: "{{ processor.name }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.GPU
        type: text
        value: "{{ gpu }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.RAM
        type: text
        value: "{{ ram }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.DISK
        type: text
        value: "{{ hdd }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.POSITION
        type: location
        attributes:
          value: "{{ region.name }}"
          icon: "{{ region.flag }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.OPERATING_SYSTEM
        type: text
        value: "{{ operatingSystem }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.FOLDER
        type: text
        value: "{{ projectName }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.MAIN_IP
        type: text
        value: "{{ ip }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.INFO_LIST_LABELS.CREATION_DATE
        type: date
        value: "{{ creationDate }}"


    actions:
      sectionTitle: PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.ACTIONS.TITLE
      btn:
        - label: >-
            PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.ACTIONS.RENEW_NOW
          icon: >-
            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAnCAYAAAB9qAq4AAAAAXNSR0IArs4c6QAAAx9JREFUWAnNmN1t2zAQxzWCAdFAHzNCRvAIHSEjCBYF9C3aoNkg3cB5K2Dx5G6QbNBuoBHc/vlhfoiUpcp0G8AQI5HHH493x+MVxcq/TfX9oazF521DT4x3LX5oq3fHx5Xilw/fVIeNhGnEgXEaGKfzld/AGnEo98en5bMtGAGwPyDPM6Gi0GVNPyEDWl8wdVFgdVMrZLyr0mD9wLh4K2vxzWyxatMPxvFtrGGATs3nwaOjERIOUloTJ/PdPuXE7RxNbJvjI+NUbZse2vM129Dhqgy1ajOwaw29Mn65JRehapJuZ/osfcJ2Q1BocxIyBhiDK2t62VSnzVKoWH/GqXW1OQkZAo7h+qHc0809EGHItWsFGVFACMgaQvjQ29oP2+aULZZp+3QcqT+NNO4CYhUWjs5Y5WjAjV+oAG8UgmdXeVO4gC4c7MTrmPGfshYvztyDZ+sTgBfv1YOfczECyPduG02KBYDnXICQy3i3i2rx05fTg0/v2oPXzr7ljPfvFjKwxZzamSvb382IR88VlKsfdtNqkIZc86ySy7j4ZSARJ1cJyzG43Is3AyiTF3O0TZ6HOUgSMv2Y2FVBmHHiT0JA7te+o3TtfwfoHn1oF+6LsqbX3BqaIx9MEg6dddojj7Vt07/PEXDXPjgHjdcgP/MO6ruSTEzmxh6ciRNd/80nz7UbOuSmQGhT3qou+rG2d4FLZhKZSMPE2DExL8ULIHv3evk1E5sUOzN7QnZtM6hAi/iYzRZVUmC3V1/0Pe0prTqAWBrjVovJW9aNVYviQHrLA0Cd7kzfsm4MOL5F0qu1yQAQc7snCzrmOl10lcyBobOaG1tvMvkIoNpq/+aPVByh4VbKU2FGOOm9BJIOMUoWUpPGyhOe26cGXnmfqJRdvHU2IOYJIfWWzy+daVjpCLKKFquUkXdRXwQI+Ui7E3FLVk6VRrqdawJoq7JGV5W1gJ05jqfsS8kchzJzy8R3tK9siP0MbSZAI/HLGHnsaWqLkUKRne7vWmp14xqf9boY0OUdLkPt3bIlXZmqUP5lNX0wTpfbmGzX9KFPiGrN7ew3vzAR/Hu6qScAAAAASUVORK5CYII=
          action:
            alias: renew
            type: goto
            url: 'https://www.google.com/'
        #        - label: >-
        #            PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.ACTIONS.UPGRADE
        #          icon: >-
        #            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAAXNSR0IArs4c6QAAAOFJREFUSA3tldsNwyAMRbNDyX6doSLfYa5WdJWOknIJpNQ8bNp8goQCln0PMU48TR3jcrtfMTtC5K5K29XNLcxVHinwJOLnQiri50AY8f8gVHxeni9n86LpOtj67oSKK22N0g8TAWGd7D1YBimJow4oYLcBfFQW3q4NqYnXAF2QlngLIIJw4hygCcGn7wCx5PA0CKCjdAe5z/ed+N/KvNgUUBSHkASw+30g0PaHwOLY0GOFvRQAd4lehukBZMESwwCwWRopGiliM8A6jCoaKWIzwDqgicTWyjUnVqzm8EunegNamrde9khW8QAAAABJRU5ErkJggg==
        #          action:
        #            alias: upgrade
        #            type: goto
        #            url: dashboard
        - label: >-
            PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.ACTIONS.UPGRADE_RENEW
          icon: >-
            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAOCAYAAAAfSC3RAAAAAXNSR0IArs4c6QAAAIhJREFUOBGd0l0KgCAMAOAdIWgPPXZECYPe6kb11kNK3agjVCuFGbVGwvxBP6coACuZGUusXY/WzXJMhjGAoplLtH4RYkXrN5pPoDQ4QBuQHjLUXVdQZOSITqSCd6SCT+gTviERSugVfiGCeeWG5B01iCB9Egrqgxadi2P1C4VsBq1PP23cVWh3jdyP5/46GEoAAAAASUVORK5CYII=
          idIdentifier: change_password_btn
          action:
            alias: upgrade-renew
            type: goto
            url: dashboard
        - label: >-
            PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.ACTIONS.EDIT_NAME
          icon: >-
            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAjVBMVEUAAAAAVaoAgL8AZswAgKokbbYAcaocccYSbbYRd7sPeMMUgMQVc70Ucr4Tc74TdL0UdL0Uc7wTdL4TcrwTdLwUc7wUdL4Tc7wVdL0Udb0UdLwTdLwVdL0Udb0UdL0Uc70UdL0UdLwVdL0UdL0UdL4Udb0UdL0UdL0UdL0UdL0UdL0UdL0UdL0UdL3///872ZX7AAAALXRSTlMAAwQFBgcJCQ4PERpJTmpscHN5hpGZnJ2ur7C4ubzIyczO09be4+vu9Pj5+v4uVz44AAAAAWJLR0QuVNMQhwAAAGZJREFUGNNjYCAesIirCSDz2WR05HUFkeQVdUUZZTWY4XwpHRVtYS1pGJ9ZUoefQ1lXiQuJz8CjqcqNylfgwsFnENPhY+DVkuOE8Zm0RFD4DKy6EkLIfAZGdV1daU5kR7NzceDzIwBY4ghZvrJGCQAAAABJRU5ErkJggg==
          action:
            alias: edit
            type: manageContent
            manageParams:
              manageMode: edit
              typologyId: serverChangeName
              controllerName: servers
              deploymentId: "{{ id }}"
              enableCancelCreationModal: false
        - label: >-
            PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.ACTIONS.RESTART
          icon: >-
            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAbBJREFUaAXtmN9tgzAQxjMCko3Ux4zQEToCI2QEFBupb2WDdIN2gzxWDRi6QUdghIzQ6nBPGOIAphI20kWKjPjn+36fzz6z29GPCBABIkAEiAARIAJEYDEBJsqEyyLnsnha/BJfD/JMnblUP/hnQr1F6cfeVzxO/WryXfCGiIYdLwenl/m4WQ8bLSDOqgYFdG1VB+2GKQCO40wd7ELUiw/Ak30OBcADUVpHXKq8c0E7xIRqgnPDJgBVPzzX+ztunEAk3ue1HROAgf25cTUdATeCSPI5AkBI64Ys300RcOx9yp0rAN2wJXnrhigTvGfV1lXAmBteEnyJACQMZUc/yYsUr63W/lcADJ8uLzYiIErPsE6cusD1OgGJvhp57MjVASY+Ey5Vb0rlsrqyo/JTN80VAAnKZVkPqUMl64W8iwNcFumQuk7eAPYOYw7E2eXRRp0J9Rp0KXEvSbmsvoPbsQ0dgAD7UyPMMBUkbY7DLqjWFHAbeDs9fnlN0ilaQPxmZmn3xy319VfWqYBt1+NBlRlnsKkPpN63BWw7t+nPKjZBdI4IEAEiQASIABEgAhsi8Avg7tGiZzEcdAAAAABJRU5ErkJggg==
          action:
            verb: put
            service: deployment
            url: /web/servers/{{ id }}/restart
            type: reinit
            alias: restart
            modal:
              button:
                - label: PROVISIONING.SERVER.DETAIL.MODAL.RESTART.CONFIRM_BTN
                  skin: danger
                - label: PROVISIONING.SERVER.DETAIL.MODAL.RESTART.CANCEL_BTN
                  skin: primary
              title: PROVISIONING.SERVER.DETAIL.MODAL.RESTART.TITLE
              keyword: false
              widget:
                - layout: message
                  description: PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.MODAL.RESTART.PARAGRAPH
            messages: >-
              PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.CLOUDSERVER.ACTION_MESSAGES.REBOOT.MESSAGE

    costList:
      labelCost: PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.COSTS
      valueCost: "{{ totalPrice }}"
      iva: true
      currency: "{{ currency }}"
      labelPricing: PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.EXPIRATION_DATE
      date: "{{ dueDate }}"
      toggle:
        label: labeltest
        disabled: false
        value: "{{ automaticRenew }}"
        key: toggleManage
        action:
          #          Esempio con toggle service (senza modali)
          #          verb: put
          #          type: toggle
          #          errorMessage: PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.ERROR_MESSAGE
          #          service: deployment
          #          url: /web/server/{{id}}/testapi
          type: toggleManage
          modalData:
            value: value
          options:
            true:
              type: manageContent
              manageParams:
                manageMode: create
                typologyId: renewServersAuto
                controllerName: servers
                deploymentParentId: "{{ id }}"
                closeCallBack:
                  type: toggleOldValue
                enableCancelCreationModal: false
            false:
              type: toggle # scatena il service per il callback modal
              verb: put
              service: deployment
              #errorMessage: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.CONFIRM_PASSWORD_PLACEHOLDER.SUCCESS_MESSAGE
              url: /web/servers/{{ id }}/disableAutomaticRenew
              modal:
                button:
                  - label: PROVISIONING.SERVER.DETAIL.MODAL.STOP_AUTO_RENEW.CONFIRM_BTN
                    skin: primary
                  - label: PROVISIONING.SERVER.DETAIL.MODAL.STOP_AUTO_RENEW.CANCEL_BTN
                    skin: primary
                title: PROVISIONING.SERVER.DETAIL.MODAL.STOP_AUTO_RENEW.TITLE
                widget:
                  - layout: paragraph
                    paddingButton: 0.5
                    description: >-
                      PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.MODAL.STOP_AUTO_RENEW.PARAGRAPH
                closeCallBack:
                  type: toggleOldValue
        options:
          - value: "true"
            label: >-
              PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TOGGLE.TRUE
          - value: "false"
            label: >-
              PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TOGGLE.FALSE
      widget:
        - layout: paragraph
          paddingButton: 0.5
          description: >-
            PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TOGGLE.DESCRIPTION

    widget:
      - layout: header

      - layout: conditional
        if: "{{isAIFramework}}"
        then:
          - layout: message
            title: >-
              PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.GUIDE_BANNER.TITLE
            description: >-
              PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.GUIDE_BANNER.DESCRIPTION
            type: info
            direction: horizontal
            buttons:
              - text: >-
                  PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.GUIDE_BANNER.BTN
                href: 'https://mediacdn.aruba.it/documents/serverdedicati/ArubaServerDedicati-ComeEseguireModellidiA.pdf'

      - layout: tabs
        tabData:
          - tabKey: ip-address
            tabTitle: >-
              PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.IP_ADDRESS.TAB_TITLE
            widget:
              - layout: table
                tableTemplateId: serverIpAddress
                deploymentId: '{{ id }}'
                #data: '{{ ipAddresses }}'

          - tabKey: configuration
            tabTitle: >-
              PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.CONFIGURATION.TAB_TITLE
            widget:
              - layout: keyValue
                datasource: "{{component}}"
                model:
                  text: "{{[[name]]}}"
                  aliasText: testName
                  aliasQuantity: testQuantity
                  info: PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.CONFIGURATION.QUANTITY
                  params:
                    value: "{{[[quantity]]}}"

          - tabKey: plesk
            tabTitle: >-
              PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.TAB_TITLE
            widget:
              - layout: conditional
                if: "{{pleskLicense}}"
                then:
                  - layout: keyValue
                    card:
                      buttons:
                        - id: done
                          text: "PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.BTN_DONE"
                          kind: "outline"
                          action:
                            type: delete
                            alias: edit
                            verb: delete
                            service: deployment
                            url: >-
                              /web/servers/{{id}}/pleskLicense
                            queryParams:
                              - nested
                            modal:
                              button:
                                - label: PROVISIONING.SERVER.DETAIL.TABS.PLESK.END_MODAL.BTN_CONFIRM
                                  skin: danger
                                - label: PROVISIONING.SERVER.DETAIL.TABS.PLESK.END_MODAL.BTN_CANCEL
                                  skin: primary
                              title: PROVISIONING.SERVER.DETAIL.TABS.PLESK.END_MODAL.TITLE
                              keyword: true
                              captchaKey: PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.END_MODAL.KEYWORD
                              widget:
                                - layout: paragraph
                                  description: >-
                                    PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.END_MODAL.TEXT_CONFIRM
                                  params:
                                    value: "{{ pleskLicense.code }}"
                                  info:
                                    text: PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.END_MODAL.DISCLAIMER
                    labels:
                      - text: >-
                          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.LICENSE_CODE
                        info: "{{pleskLicense.code}}"
                      - text: >-
                          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.DESCRIPTION
                        info: "{{pleskLicense.description}}"
                      - text: >-
                          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.ACTIVATION_DATE
                        info: "{{pleskLicense.activationDate}}"
                      - text: >-
                          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.IP_SERVER
                        info: "{{pleskLicense.serverIp}}"
                      - text: >-
                          PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.ACTIVATION_CODE
                        info: "{{ pleskLicense.activationCode}}"
                else:
                  - layout: keyValue
                    card:
                      description: PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.PLESK.NO_PLESK

      - width: 1.2
  `;

  ipAddressTable = {
    "_id": {
      "$oid": "66a20313890dafd3d177da99"
    },
    "entity": "serverIpAddress",
    "api": {
      "verb": "get",
      "service": "deployment",
      "endpoint": "/web/kms/6705293bd15b2b3c38fd8ddb/services",
      "parameters": {
        "page": 0,
        "externalPaging": true,
        "limit": 8,
        "filters": [],
        "orders": [],
        "search": "",
        "dataLimits": [
          {
            "name": "8",
            "Value": 8
          },
          {
            "name": "15",
            "Value": 15
          },
          {
            "name": "25",
            "Value": 25
          },
          {
            "name": "50",
            "Value": 50
          }
        ]
      }
    },
    "filters": {
      "data": [
      ],
      "selectionType": "none",
      "search": {
        "keys": [
          "ip"
        ],
        "name": "PROVISIONING.SERVER.DETAIL.TABS.IP_ADDRESS.SEARCH_PLACEHOLDER"
      },
      "manageColumns": true
    },
    "multipleActions": [
      {
        "name": "PROVISIONING.SERVER.DETAIL.TABS.IP_ADDRESS.MULTIPLE_ACTION.XLS",
        "key": "export",
        "endpoint": "/typology/{typologyId}/export-deployments",
        "verb": "get",
        "service": "deployment",
        "tame": null,
        "disabled": false,
        "opaPropertyName": null
      }
    ],
    "modal": {},
    "columns": [
      {
        "label": "PROVISIONING.SERVER.DETAIL.TABS.IP_ADDRESS.TABLE.COLUMN.IP",
        "flexGrow": 2,
        "width": 100,
        "frozenLeft": true,
        "frozenRight": false,
        "key": "ip",
        "refactorValue": null,
        "sort": true,
        "type": "default",
        "show": {
          "value": true,
          "disabled": true
        },
        "tags": [],
        "more": [],
        "endPoint": "{id}",
        "verb": "get",
        "service": "deployment",
        "optionsType": {
          "opaKey": "detail",
          "deploymentParentId": true
        },
        "sortFieldKey": "ip"
      },
      {
        "label": "PROVISIONING.SERVER.DETAIL.TABS.IP_ADDRESS.TABLE.COLUMN.DESCRIPTION",
        "key": "description",
        "width": 150,
        "frozenLeft": false,
        "frozenRight": false,
        "refactorValue": null,
        "sort": true,
        "type": "default",
        "show": {
          "value": true,
          "disabled": false
        },
        "tags": [],
        "more": []
      },
      {
        "label": "PROVISIONING.SERVER.DETAIL.TABS.IP_ADDRESS.TABLE.COLUMN.DNS",
        "flexGrow": 2,
        "width": 100,
        "frozenLeft": false,
        "frozenRight": false,
        "key": "dns",
        "refactorValue": null,
        "sort": true,
        "type": "default",
        "show": {
          "value": true,
          "disabled": false
        },
        "tags": [],
        "more": [],
        "endPoint": null,
        "optionsType": {
          "crowdinBase": "PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.TABS.IP_ADDRESS.TABLE.STATUS"
        },
        "sortFieldKey": "dns"
      },
      {
        "label": "PROVISIONING.SERVER.DETAIL.TABS.IP_ADDRESS.TABLE.COLUMN.DOMAIN",
        "key": "domain",
        "width": 150,
        "frozenLeft": false,
        "frozenRight": false,
        "refactorValue": null,
        "sort": true,
        "type": "default",
        "show": {
          "value": true,
          "disabled": false
        },
        "tags": [],
        "more": []
      },
      {
        "label": null,
        "flexGrow": 1,
        "width": 100,
        "frozenLeft": false,
        "frozenRight": true,
        "key": "",
        "refactorValue": null,
        "sort": false,
        "type": "more",
        "show": {
          "value": true,
          "disabled": true
        },
        "tags": [],
        "more": [
          {},
          {}
        ],
        "endPoint": null
      }
    ],
    "emptyTemplate": {
      "titles": [
        {
          "label": "PROVISIONING.SERVER.DETAIL.TABS.IP_ADDRESS.EMPTY_TEMPLATE_TABLE.ROW_1",
          "classCustom": "fw-bold"
        }
      ],
      "icon": "cloud-key-management"
    },
    "actions": [
      {
        "name": "PROVISIONING.SERVER.DETAIL.TABS.IP_ADDRESS.TABLE.MORE_ACTION.MANAGE",
        "key": "detail",
        "endpoint": "{id}",
        "verb": "get",
        "service": "deployment",
        "opaPropertyName": null,
        "alias": null,
        "icon": null
      }
    ]
  }


  constructor() {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    let url = request.url;
    // request = this.getNewRequest(request, url);

    if (!url.includes('/servers/') && !url.includes('server')) {
      return next.handle(request);
    }

    if (url.includes('/select?')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            // newRes['body'].content = this.selectResponse.body;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('services')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            //newRes['body'] = this.tableServerIpAddress;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('searchPage?id=server')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            //newRes['body'] = this.tableServerSearchPage;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('user/typologies')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            //newRes['body'] = this.serverCardsSearchPage;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (
      url.includes('api/deploymentservice/web/templates/filters?id=')
    ) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            // newRes['body'] = this.tableTemplateServer;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('/actions')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            // newRes["body"].content = this.actionsResponse.body
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (
      url.includes('api/deploymentservice/web/templates/provisioning?id=')
    ) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            //newRes["body"].content = this.kmsCreation
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (
      url.includes('deploymentservice/web/templates/detail?id=server')
    ) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();

            newRes['body'].content = this.serverDetailTemplate;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (
      url.includes('servers/catalog')
    ) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            //@ts-ignore
            newRes['body'] = this.serverFamiliesTableTemplate;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    }else if (url.includes('6751d5f264734833b59526f9')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            newRes['body'] = this.detailDataSource;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else {
      return next.handle(request);
    }
  }

  // getNewRequest(request: any, url: string) {
  //   if (
  //     (url.includes('/server') || url.includes('id=server')) &&
  //     !url.includes('templates/filters') &&
  //     !url.includes('searchPage') &&
  //     !url.includes('assets')
  //   ) {
  //     url = url.replaceAll('servers', 'kms');
  //     url = url.replaceAll('server', 'kms');
  //     url = url.replaceAll(
  //       '66e95cb3135ed7297f1227f2',
  //       '66ffb51fbc78baa0236fe39b'
  //     );
  //     return request.clone({url});
  //   } else {
  //     return request;
  //   }
  // }
}
