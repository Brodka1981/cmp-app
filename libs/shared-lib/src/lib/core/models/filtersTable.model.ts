export class FilterDataTable {
  sorts: any[] = [];
  defaultSort: any[] = [];
  filters: any[] = [];
  search: string = '';
  externalPaging: boolean = true;
  externalSorting: boolean = true;
  selectionType?: string = 'checkbox';
  pageLimitOptions: any;
  headerHeight: number = 60;
  scrollbarV?: boolean = false;
}

//Da eliminare
export class FiltersTableModel {
  Column: string = '';
  Type: number = 0;
  Operation: number = 0;
  Values: any = []; // N.B Sempre array

  constructor(Column: string, Type: number, Operation: number, Values: any) {
    this.Column = Column;
    this.Type = Type;
    this.Operation = Operation;
    this.Values = Values;
  }
}

export class FiltersOutputTable {
  Filter: string = '';
  Values: any = [];
  Function: FilterFunction = FilterFunction.Default;

  constructor(Filter: string, Values: any, Function: FilterFunction) {
    this.Filter = Filter;
    this.Values = Values;
    this.Function = Function;
  }
}

export enum FilterFunction {
  Default = 'none',
  Equal = 'eq',
  Between = 'between',
  Included = 'in',
  GreaterEqual = 'gt', //>=
  LessEqual = 'lt' // <=
}

export const FilterTemplate = {
  verb: 'get',
  service: 'deployment',
  endpoint: '/web/templates/filters?id={templateId}'
};

export const filterOperation = {
  equal: 0,
  between: 1,
  greater: 2,
  minor: 3,
  In: 4 //tag
};

export const filterType = {
  int: 0,
  string: 1,
  date: 2
};

export enum ActionsEnum {
  Detail = 'detail',
  Xls = 'export',
  Delete = 'delete',
  FileConfig = 'downloadconfig',
  DownloadFile = 'downloadfile',
  Create = 'create',
  Duplicate = 'duplicate',
  Edit = 'edit',
  Move = 'moveresource',
  ReadAll = 'readall',
  Console = 'console',
  Restore = 'restore',
  Reset = 'reset',
  Shutdown = 'shutdown',
  Snapshot = 'snapshot',
  Start = 'start',
  SetPassword = 'setpassword',
  GenericModal = 'genericModal'
}

export enum OptionsExcelEnum {
  Filtered = 1,
  Selected = 2,
  All = 3,
  ShowColumns = 4,
  AllColumns = 5
}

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
