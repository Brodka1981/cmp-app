export type ActiveServices = {
  StateValue?: boolean;
  billingFrequency?: string;
  category?: string;
  categoryId?: string;
  deploymentId?: string;
  firstActivation?: string;
  id: string;
  name: string;
  state?: string;
  typology?: string;
  typologyId?: string;
  validUntil?: string;
};

export type ResourseChild = {
  name: string;
  resourceGranChilds: resourseGranChild[];
};

export type resourseGranChild = {
  name: string;
};
