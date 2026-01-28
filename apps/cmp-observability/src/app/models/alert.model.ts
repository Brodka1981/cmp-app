/* export interface Alert {
  status: any;
  request: any;
  um: string;
  vm: string[];
  vdc: string;
  alertId: string;
  resourceId: any;
  lastReception: string;
  state: string;
  alertName: string,
  receivedAlertId: string,
  serviceCategory: string,
  serviceTypology: string,
  serviceName: string[],
  deploymentId: string,
  resource: any,
  resourceName: string,
  metric: string,
  receptionDate: string,
  lastActivation: string,
  creationDatetime: string,
  lastEdit: string,
  rule: string,
  theshold: string,
  duration: string,
  channel: string,
  thresholdExceeded: string[],
  notes: string,
  resourceTypology: any;
  eventName: string;
  eventId: string;
  id: string;
  thesholdExceedence: string,
  description: string,
  tags: string[],
  emailValue: string,
  smsValue: string,
  panel: boolean,
  email: boolean,
  sms: boolean,
  active: boolean
} */

import {MetricType} from 'shared-lib';

export interface AlertResponse {
  id: string;
  alertModel: AlertModel;
  lastReception: string;
  lastActivation: string;
  lastEdit: string;
  request: Alert;
}

export interface AlertModel {
  labels: Labels;
  annotations: Annotations;
  startsAt: string;
  endAt: string;
  generatorURL: string;
  status: Status;
}

export interface Labels {
  alertName: string;
  eventId: string;
}

export interface Annotations {
  description: string;
}

export interface Status {
  inhibitedBy: any[];
  silencedBy: any[];
  state: string;
}

export interface Alert {
  name: string;
  tags: string[];
  description: string;
  username: string;
  serviceCategory: string;
  clusterTypology: string;
  cluster: string;
  clusterName: string;
  nodePool: string;
  serviceTypology: string;
  serviceNumber: number;
  resourceId: string[];
  resourceName: string[];
  resourceTypology: MetricType;
  vdc: string;
  vm: any[];
  nodepool: Nodepool[];
  node: string;
  metric: string;
  lastReception: string;
  lastActivation: string;
  creationDatetime: string;
  deletionDate: string;
  lastEdit: string;
  rule: string;
  theshold: string;
  um: string;
  duration: string;
  state: string;
  email: boolean;
  emailValue: string;
  sms: boolean;
  smsValue: string;
  panel: boolean;
}

export type AlertKey =
  | 'name'
  | 'tags'
  | 'description'
  | 'username'
  | 'serviceCategory'
  | 'clusterTypology'
  | 'cluster'
  | 'clusterName'
  | 'nodePool'
  | 'serviceTypology'
  | 'serviceNumber'
  | 'resourceId'
  | 'resourceName'
  | 'resourceTypology'
  | 'vdc'
  | 'vm'
  | 'nodepool'
  | 'node'
  | 'metric'
  | 'lastReception'
  | 'lastActivation'
  | 'creationDatetime'
  | 'lastEdit'
  | 'rule'
  | 'theshold'
  | 'um'
  | 'duration'
  | 'state'
  | 'email'
  | 'emailValue'
  | 'sms'
  | 'smsValue'
  | 'panel';

export interface AlertReceived {
  id: string;
  actions?: any[];
  eventId: string;
  eventName: string;
  username: string;
  serviceCategory: string;
  serviceTypology: string;
  resourceId: string;
  serviceName: string;
  resourceTypology: MetricType;
  description: string;
  metric: string;
  lastReception: string;
  rule: string;
  theshold: string;
  um: string;
  thesholdExceedence: string;
  duration: string;
  email: boolean;
  emailValue: string;
  sms: boolean;
  smsValue: string;
  panel: boolean;
  vm: Vm[];
  vdc: string;
  node: string;
  nodepool: Nodepool[];
  clusterTypology: string;
  cluster: string;
  nodePool: string;
  component?: string;
  isParentName?: boolean;
}

export interface Vm {
  vm: string;
  vdc: string;
  vmId: string;
  vdcId: string;
}

export interface Nodepool {
  nodepoolName: string;
  nodepoolId: string;
  nodeId: string;
  nodeName: string;
}

export interface UserInfo {
  email: string;
  mobileNumber: string;
}
