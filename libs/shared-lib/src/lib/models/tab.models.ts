export type TabMenu = {
  id: number;
  text: string;
  body: string;
  isActive: boolean;
  skin?: string;
  contentStart?: TabBtnContent | string;
  contentEnd?: TabBtnContent | string;
  disabled?: boolean;
};

export type TabBtnContent = {
  symbol?: string;
  kind?: string;
  color?: string;
  badgeNumber?: number;
  size?: string;
  sprite?: string;
};
