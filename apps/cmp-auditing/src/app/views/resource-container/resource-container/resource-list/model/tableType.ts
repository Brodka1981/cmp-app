export type EmptyTemplate = {
  icon: string;
  titles: {
    label: string;
    classCustom: string;
  }[];
  buttons: any[];
};

export type Filter = {
  key: string;
  name: string;
  path: string;
  type: string;
  nameTranslate: boolean;
  filter_type: string;
  filter_options: {
    items: {
      endpoint: string;
      data: any[];
    };
    minDate?: string;
    searchable: boolean;
    clearable: boolean;
    multiple: boolean;
    placeholder: string;
    singleDatePicker?: boolean;
    state?: string;
  };
  readFE: boolean;
};

export type ColumnTemp = {
  label: string;
  flexGrow: number;
  width: number;
  frozenLeft: boolean;
  frozenRight: boolean;
  key: string;
  sort: boolean;
  type: string;
  optionsType?: {state?: {text: string; skin: string}};
  show: {
    value: boolean;
    disabled: boolean;
  };
  tags: any[];
  more: any[];
};

export type Column = {
  label: string;
  flexGrow: number;
  width: number;
  frozenLeft: boolean;
  frozenRight: boolean;
  key: string;
  sort: boolean;
  type: string;
  optionsType?: {state?: {text: string; skin: string}};
  show: {
    value: boolean;
    disabled: boolean;
  };
  tags: any[];
  more: any[];
};

export type MoreCTAsColumn = {
  flexGrow: number;
  width: number;
  frozenLeft: boolean;
  frozenRight: boolean;
  key: string;
  sort: boolean;
  type: string;
  show: {
    value: boolean;
    disabled: boolean;
  };
  tags: any[];
  more: {key: string; icon: string}[];
};
