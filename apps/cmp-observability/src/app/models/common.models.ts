export type ActiveServices = {
  resourceCategory: string;
  resourceChilds: ResourseChild[];
  resourceId: string;
  project?: string;
  position?: string;
  region?: string;
  resourceName: string;
  resourceTypology: string;
  resourceCategoryId: string;
  resourceTypologyId: string;
  resourceParentTypologyId: string;
  resourceParentId: string;
};

export type ResourseChild = {
  name: string;
  resourceGranChilds: resourseGranChild[];
};

export type resourseGranChild = {
  name: string;
};
