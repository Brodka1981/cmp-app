export enum WidgetObserveScope {
  CONTEXT = 'context',
  GLOBAl = 'global'
}

export type WidgetUpdatePayload = {
  key: string;
  value: any;
  context?: string;
};

export type widgetValidationBeRequest = {
  verb: string;
  service: string;
  url: string;
  body?: string | any;
  onEdit?: widgetValidationBeRequest;
  filterErrorByKey?: string;
  filterError?: filterError ;
};

export type widgetFieldError = {
  fieldName: string;
  errorMessage: string;
  errorLabel: string;
  index?: number;
  params?: any;
};


export type filterError ={
      fieldName: string,
      checkIndex?: boolean
  };
