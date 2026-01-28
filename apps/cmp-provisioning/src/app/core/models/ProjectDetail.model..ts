import {DebitModeEnum} from '../enums/debit-mode.enum';

export type ProjectDetail = {
  id: string;
  name: string;
  description: string;
  tag?: any[];
  defaultProject: boolean;
  creationDate: string;
  actions: RowAction[];
  userCreationBy: string;
  deploymentsNumber: number;
  consumptions: Record<ConsumptionPeriod, Consumption>;
  debitMode: DebitModeEnum;
};

export enum ConsumptionPeriod {
  CURRENT = 'current',
  PREVIOUS = 'previous'
}

export type Consumption = {
  date: DateRange;
  value: number;
  currency: string;
};

export type DateRange = {
  from: string;
  to: string;
};

export type RowAction = {
  key: string;
  disabled: boolean;
};
