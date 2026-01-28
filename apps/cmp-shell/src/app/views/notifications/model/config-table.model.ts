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
  entity: 'notifications',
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
    data: [{}],
    search: {
      keys: []
    }
  },
  multipleActions: [],
  excelOptions: {
    rows: [],
    columns: []
  },
  columns: [
    {
      label: '',
      flexGrow: 2,
      width: 100,
      frozenLeft: true,
      frozenRight: false,
      key: 'name',
      sort: true,
      type: 'notification',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: []
    }
  ],
  actions: [],
  emptyTemplate: {
    icon: 'notifications.svg',
    titles: [
      {
        label: 'NOTIFICATIONS.EMPTY_TEMPLATE_TABLE.TITLE.NOTIFICATIONS.ROW_1',
        classCustom: 'fw-bold'
      }
    ],
    buttons: []
  }
};
