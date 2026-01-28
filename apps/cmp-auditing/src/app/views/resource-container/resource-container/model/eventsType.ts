export type Response = {
  self: string;
  kind: string;
  pageOf: string;
  next: string;
  values: Event[];
};

export type Event = {
  categoryId?: string;
  typologyId?: string;
  title?: string;
  logFormat: LogFormat;
  '@timestamp': string;
  Timestamp?: string;
  operation: Operation;
  event: EventDetail;
  category: Category;
  location: string;
  severityLevel: string;
  severityLevelDetails: any;
  actions?: any[];
  origin: string;
  channel: string;
  impactedResources?: string;
  status: Status;
  subStatus: SubStatus;
  identity: Identity;
  properties: Properties;
  internal?: Internal;
};

export type LogFormat = {
  version: string;
};

export type Operation = {
  id: string;
  value: string;
};

export type EventDetail = {
  id: string;
  value: string;
  type: string;
};

export type Category = {
  value: string;
  description: string;
};

export type Status = {
  value: string;
  description: string;
  code: number;
};

export type SubStatus = {
  value: string;
  description: string;
};

export type Identity = {
  caller: Caller;
};

export type Caller = {
  subject: string;
  company: string;
  tenantid: string;
};

export type Properties = {
  cloud: {
    resourceId: string;
    resourceTypology: string;
    info: any;
    resourceCategory: string;
    impactedResources: {
      vpcId: string;
      subnetName: string;
      vpcName: string;
      subnetId: string;
      securityGroupId: string;
      securityGroupName: string;
    };
    resourceName: string;
  };
};

export type Internal = {
  trace: Trace;
  identity: InternalIdentity;
  properties: Properties;
};

export type Trace = {
  conversationId: string;
  correlationId: string;
  traceparent: string;
  tracestate: string;
};

export type InternalIdentity = {
  claims: Claims;
};

export type Claims = {
  aud: string;
  iss: string;
};

//filters

export type FilterResponse = {
  type: string;
  values: string[];
};

export type Filters = FilterResponse[];

export type ImpactedResource = {
  name: string;
  id: string;
};
