export type ActiveServices = {
  StateValue: boolean;
  billingFrequency: string;
  category: {id: string; name: string};
  categoryId: string;
  deploymentId: string;
  firstActivation: string;
  id: string;
  name: string;
  state: string;
  typology: string;
  typologyId: string;
  validUntil: string;
  typologyParentId?: string;
  parentId?: string;
  parentcategoryId?: string;
  parentTypology?: string;
  parentName?: string;
};
