import {Datasource} from '@/apps/cmp-observability/src/app/models/observability.enum';
import {ListItem} from 'shared-lib';

export type VPCCardResponse = {
  kind: string;
  next: string;
  pageOf: string;
  self: string;
  values: VPCCard[];
  childs?: InnerElement[];
};
export type VPCCard = {
  privateCloudOrganizationID?: string;
  name: string;
  id: string;
  childs?: InnerElement[];
  vm?: string;
  region?: string;
  space?: string;
  ram?: string;
  vcpu?: string;
};

export type VPCData = {
  name: string;
  privateCloudOrganizationID: string;
  region: string;
};

export type CloudProData = {
  position: string;
  id: string;
};

// export type ContainerElement = {
//     privateCloudOrganizationID?: string;
//     name: string,
//     id: string,
//     childs?: InnerElement[]
//     vm?: string
//     region?: string
//     space?: string
//     ram?: string
//     vcpu?: string
// }

export type InnerElement = {
  id: string;
  vmName: string;
  vdcName?: string;
  categoryId?: string;
};

export type MetricConfig = {
  observability: ListItem[];
  vpc: ListItem[];
  cloud: ListItem[];
  computing: ListItem[];
  volumes: ListItem[];
  dbaas: ListItem[];
  [Datasource.vpnTunnels]: ListItem[];
};

export type SectionName =
  | Datasource.Observability
  | Datasource.Vpc
  | Datasource.Cloud
  | Datasource.Computing
  | Datasource.Volume
  | Datasource.Dbaas
  | Datasource.vpnTunnels;

// export type VpcCard =
//     {
//         name: string,
//         id: string,
//         vcpu: string,
//         ram: string,
//         space: string,
//         vm: number,
//         region: string
//     }
