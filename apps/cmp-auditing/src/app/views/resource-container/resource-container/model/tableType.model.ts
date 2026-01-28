import {Column, ColumnTemp} from '../resource-list/model/tableType';

export type Action = {
  name: string;
  key: string;
  endpoint: string;
  disabled: boolean;
};

export type MultipleAction = Action[];

export type ConfigTemplateTable = {
  columns: Column;
  columnsTemp: ColumnTemp;
  multipleActions: MultipleAction;
};
