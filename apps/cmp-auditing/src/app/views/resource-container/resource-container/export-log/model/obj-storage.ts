export interface ObjStorage {
  userID: number;
  cloudStorageAccounts: CloudStorageAccount[];
}

export interface CloudStorageAccount {
  cloudStorageAccountID: number;
  username: string;
  region: string;
  planDescriptions: PlanDescription[];
}

export interface PlanDescription {
  language: string;
  description: string;
}
