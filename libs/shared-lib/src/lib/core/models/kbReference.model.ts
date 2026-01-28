export type kbReference = {
  id: string;
  linkKb: string;
  pathCmp?: string;
  description?: string;
  lang?: langReference;
};

export type langReference = {
  code: string;
  url: string;
};

export type kbRefLinks = Pick<kbReference, 'id' | 'linkKb'>;
