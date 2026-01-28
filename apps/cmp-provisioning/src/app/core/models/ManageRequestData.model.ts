import {ManageModeEnum} from '../enums/mange-mode-enum';

export type ManageRequestData = {
  manageMode: ManageModeEnum;
  categoryId: string;
  typologyId: string;
  controllerName: string;
  deploymentId?: string;
  deploymentParentId?: string;
  projectParentId?: string;
  snapshotId?: string;
  initValues?: RefInitValues[];
  closeCallBack?: any;
  modalData?: any;
  enableCancelCreationModal?: boolean;
  enableOnInit?: boolean;
  refreshDataExternalDetailNested?: boolean;
  otherParams?: object;
};

export type RefInitValues = {
  property: string;
  value: any;
  disabled?: boolean;
};
