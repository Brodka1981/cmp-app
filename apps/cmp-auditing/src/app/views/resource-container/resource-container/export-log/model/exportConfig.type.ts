export interface ExportConfig {
  values: Configurations[];
}

export interface Configurations {
  serviceCategory: string;
  serviceTypology: string;
  objStorageName: string;
  objStorageRegion: string;
  objStoragePlan: string;
  objStorageURL: string;
  objUsername: string;
  objPsw: string;
  configDate: string;
  activity: string[];
}
