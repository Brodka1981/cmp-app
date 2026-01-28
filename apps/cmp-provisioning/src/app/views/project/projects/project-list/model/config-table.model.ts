export const modalExcelOptions = [
  {
    id: 1,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_PROJECT_FILTERED',
    nameTranslate: true,
    checked: false
  },
  {
    id: 2,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_PROJECT_SELECTED',
    nameTranslate: true,
    checked: false
  },
  {
    id: 3,
    name: 'FILTER_TABLE.EXPORT_DATA.RADIO_PROJECT_ALL',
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

export const config_mock = {
  idTemplate: 'project-test-11',
  api: {
    endpoint: 'request',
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
        name: 'PROJECT.LIST_TABLE.HEADER_COLUMN.TAG',
        path: 'tag',
        type: 'string_array',
        nameTranslate: true,
        filter_type: 'select',
        filter_options: {
          items: {
            endpoint: 'tags',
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
        key: 'resourceCount',
        name: 'PROJECT.LIST_TABLE.HEADER_COLUMN.RESOURCE_NUMBER',
        path: 'resourceCount',
        type: 'number_single_value_valorized',
        nameTranslate: true,
        filter_type: 'select',
        filter_options: {
          items: {
            data: [
              {
                key: '1',
                name: 'Da 0 a 5',
                nameTranslate: false,
                disabled: false,
                manageType: {
                  operation: 1,
                  values: [],
                  rangeValues: {
                    from: '0',
                    to: '5'
                  }
                }
              },
              {
                key: '2',
                name: 'Da 5 a 10',
                nameTranslate: false,
                disabled: false,
                manageType: {
                  operation: 1,
                  values: [],
                  rangeValues: {
                    from: '5',
                    to: '10'
                  }
                }
              },
              {
                key: '3',
                name: '>50',
                nameTranslate: false,
                disabled: false,
                manageType: {
                  operation: 2,
                  value: '50',
                  values: []
                }
              }
            ]
          },
          searchable: false,
          clearable: false,
          multiple: false,
          placeholder: 'FILTER_TABLE.SELECT_FILTER'
        }
      },
      {
        key: 'dateCreation',
        name: 'PROJECT.LIST_TABLE.HEADER_COLUMN.CREATION_DATE',
        path: 'dateCreation',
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
      name: 'PROJECT.LIST_TABLE.MULTIPLE_ACTION.EXPORT_XLS',
      key: 'xls',
      endpoint: 'export-projects-to-excel'
    },
    {
      name: 'PROJECT.LIST_TABLE.MULTIPLE_ACTION.DELETE_ALL',
      key: 'delete',
      endpoint: 'delete-multiple'
    }
  ],
  excelOptions: {
    rows: [],
    columns: []
  },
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
      tags: [
        {
          name: 'PROJECT.DEFAULT',
          key: 'defaultProject',
          class: 'bg-blue-gradient'
        }
      ],
      more: [],
      endpoint: '{id}'
    },
    {
      label: 'PROJECT.LIST_TABLE.HEADER_COLUMN.TAG',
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
      label: 'PROJECT.LIST_TABLE.HEADER_COLUMN.RESOURCE_NUMBER',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'resourceCount',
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
      label: 'PROJECT.LIST_TABLE.HEADER_COLUMN.CREATION_DATE',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'dateCreation',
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
      name: 'PROJECT.LIST_TABLE.MORE_ACTION.MANAGE_PROJECT',
      key: 'detail',
      endpoint: '{id}'
    },
    {
      name: 'PROJECT.LIST_TABLE.MORE_ACTION.DELETE_PROJECT',
      key: 'delete',
      endpoint: '{id}'
    }
  ]
};

/*export const config_mock1 = {
  api: {
    // servizio da chiamare per popolare la tabella
    endpoint: 'request', // `${environment.DeploymentService}/api/v1/projects`
    parameters: {
      page: 0,
      limit: 8,
      filters: [],
      orders: [],
      search: ''
    }
  },
  columns: [], // Configurazione table (prox sprint)!
  filters: {
    data: [
      {
        key: 'tag',
        name: 'PROJECT.LIST_TABLE.HEADER_COLUMN.TAG',
        nameTranslate: true,
        path: 'krateo.tags',
        type: 'string_array',
        filter_type: 'select', // Tipo di componente FE
        filter_options: {
          items: {
            endpoint: 'tags', // Se null prendiamo "data"
            data: null
          },
          valueSelected: null, // Valore di default
          searchable: true, // Select ricercabile
          clearable: true, // Icona elimina inserimento
          multiple: true, // Possibilita di filtro multiplo (NO select multipla)
          placeholder: 'FILTER_TABLE.SELECT_FILTER'
        }
      },
      {
        key: 'resourceCount',
        name: 'PROJECT.LIST_TABLE.HEADER_COLUMN.RESOURCE_NUMBER',
        nameTranslate: true,
        path: 'krateo',
        type: 'string_array',
        filter_type: 'select', // Tipo di componente FE
        filter_options: {
          items: {
            endpoint: null,
            data: [
              {
                key: '1', // N.B Da inserire key significativa per il BE ['0','5']
                name: 'Da 0 a 5',
                nameTranslate: false, // True prendiamo il valore da crowdin
                disabled: false,
                manageType: {
                  operation: 1
                }
              },
              {
                key: '2', // Da inserire key significativa per il BE ['5','10']
                name: 'Da 5 a 10',
                nameTranslate: false,
                disabled: false,
                manageType: {
                  operation: 1
                }
              },
              {
                key: '3', // N.B Da inserire key significativa per il BE ['50']
                name: '>50',
                nameTranslate: false,
                disabled: false,
                manageType: {
                  operation: 2
                }
              }
            ]
          },
          valueSelected: null, // Valore di default
          searchable: false, // Select ricercabile
          clearable: false, // Icona elimina inserimento
          multiple: false, // Possibilita di filtro multiplo (NO select multipla)
          placeholder: 'FILTER_TABLE.SELECT_FILTER'
        }
      },
      {
        key: 'dateCreation',
        name: 'PROJECT.LIST_TABLE.HEADER_COLUMN.CREATION_DATE',
        nameTranslate: true,
        path: 'krateo',
        type: 'datetime',
        filter_type: 'calendar_select', // Select contenente anche il calendar
        filter_options: {
          items: {
            endpoint: null,
            data: [
              {
                key: '1', // Da inserire key significativa per il BE
                name: 'Ultimi 7 gg',
                nameTranslate: false, // True prendiamo il valore da crowdin
                disabled: false,
                manageType: {
                  operation: 2
                }
              },
              {
                key: '',
                name: 'calendar',
                nameTranslate: false, // True prendiamo il valore da crowdin
                disabled: true,
                type: 'calendar' // N.B per renderizzare il calendar dentro la select (prox sprint)!
              }
            ]
          }
        }
      }
    ],
    search: {
      keys: ['name', 'tag'] // La full text permette di cercare per le seguenti colonne
    }
  },
  multipleActions: [
    // prox sprint
    {
      name: 'Esporta XLS',
      key: 'xls',
      endpoint: '',
      type: 'select',
      disabled: false
    },
    {
      name: 'Elimina tutti',
      key: 'delete',
      endpoint: '',
      type: 'select',
      disabled: true
    }
  ],
  excelOptions: {
    // prox sprint
    rows: [],
    columns: []
  }
};*/
