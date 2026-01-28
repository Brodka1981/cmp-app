export type MaintenanceListMsg = {
  [key: string]: MaintenanceMsg;
};

export type MaintenanceMsg = {
  title: string;
  description: string;
};

export type MaintenanceMessagesDTO = {
  id: string;
  name: string;
  translations: MessagesTranslationDTO[];
  creationDate: string;
  updateDate: string;
  enable: boolean;
  order: number;
};

export type MessagesTranslationDTO = {
  language: string;
  title: string;
  value: string;
};
