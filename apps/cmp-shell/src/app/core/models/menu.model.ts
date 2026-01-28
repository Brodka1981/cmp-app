export type Menu = {
  label: string;
  icon: string;
  subMenu: SubMenu[];
  route: string;
  open?: boolean;
  routeChild?: string;
  badge?: Badge;
  opaPropertyName?: string;
  pathLegacy?: string;
};

export type SubMenu = {
  label: string;
  routeChild: string;
  badge?: Badge;
};

export type SideNav = {
  id?: string;
  title?: string;
  attributeMenus: Menu[];
};

export type Badge = {
  text?: any;
  bgColor?: any;
};
