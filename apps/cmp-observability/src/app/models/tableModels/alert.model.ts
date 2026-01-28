export type Labels = {
  alertname: string;
  instance: string;
  job: string;
  severity: string;
  eventid: string;
};

export type Annotations = {
  description: string;
  summary: string;
};

export type AlertModel = {
  Labels: Labels;
  Annotations: Annotations;
  StartsAt: string;
  EndAt: string;
  GeneratorURL: string;
};

export type Request = {
  state: string;
  serviceCategory: string;
  serviceTypology: string;
  serviceNumber: string;
  resourceId: string;
  resourceName: string;
  metric: string;
  lastReception: string;
  lastActivation: string;
  creationDatetime: string;
  lastEdit: string;
  rule: string;
  theshold: string;
  duration: string;
};

export type ApiResponse = {
  _id: string;
  alertModel: AlertModel[];
  request: Request;
};
