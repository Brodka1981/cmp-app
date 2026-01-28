export type ActiveServices = {
  //id?:string;
  services: {id: string; name: string}[];
  //typology:string;
  typologyCMP: string;
  typologyCMPId: string;
  StateValue?: boolean;
  billingFrequency?: string;
  category?: any;
  categoryId?: string;
  deploymentId?: string;
  firstActivation?: string;
  id: string;
  name: string;
  state?: string;
  typology?: string;
  typologyId?: string;
  validUntil?: string;
  typologyParentId?: string;
  parentId?: string;
};

export type ResourseChild = {
  name: string;
  resourceGranChilds: resourseGranChild[];
};

export type resourseGranChild = {
  name: string;
};
