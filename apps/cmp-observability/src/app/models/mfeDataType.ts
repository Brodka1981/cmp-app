import {SectionName} from '../views/observability/resource-container/manage-resources/model/model';

export type MfeData = {
  dataSection: SectionName;
  deploymentId: string;
  projectName?: string;
};
