import {DeploymentActionEnum} from '../enums/deployment-action.enum';
import {WidgetConfigAction} from '../enums/widget-config-action.enum';

// TODO: REFACTORING MODEL INSERENDO UN PARAMS GENERICO
// che si possa estendere per gestire il dinamismo delle possibili configurazioni
// *** IMPORTANTE!! : Occorre rifattorizzare gran parte dei template YAML e Tabella che utilizzano le widget action ***

export type WidgetAction = {
  type: DeploymentActionEnum | WidgetConfigAction;
  /**** MOVE INNER PROPERTY PARAMS */
  widgetTarget?: string;
  openTarget?: '_blank' | '_self' | string;
  typologyId?: string;
  setActiveTab?: string;
  disabled?: boolean;
  modal?: any;
  layout?: any;
  key?: string;
  messages: string;
  param: any;
  scrollTo?: string;
  manageParams: any;
  options?: any;
  condition?: any;
  alias?: string;
  /**** MOVE INNER PROPERTY PARAMS */
  service: string;
  modalData?: any;
  redirectOnDeleting?: boolean;
};
