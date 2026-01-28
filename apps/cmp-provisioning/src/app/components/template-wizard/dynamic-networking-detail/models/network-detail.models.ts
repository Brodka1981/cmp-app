export interface IVpc {
  id: string;
  name: string;
  project: IProject;
  category: ICategory;
  typologyId: string;
}

export interface IProject {
  name: string;
}

export interface ICategory {
  id: string;
  name: string;
}

export interface ISubnet {
  id: string;
  name: string;
  linked: boolean;
}

export interface ISecurityGroup {
  id: string;
  name: string;
  linked: boolean;
}

export interface IElasticIp {
  id: string;
  name: string;
  address: string;
  linked: boolean;
  category: ICategory;
  typologyId: string;
}

export interface IAction {
  key: string;
  disabled: boolean;
}
