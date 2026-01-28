export const Tabs: TypeTabs[] = [
  {
    id: 'ALL',
    text: 'Tutti i Servizi',
    body: 'ALL',
    skin: 'hybrid',
    isActive: false
  },
  {
    id: 'IT1',
    text: 'IT1',
    body: 'IT1',
    skin: 'hybrid',
    isActive: false,
    contentStart: {
      symbol: 'it',
      badgeNumber: 1,
      size: 'sm',
      sprite: 'symbols-flag'
    }
  },
  {
    id: 'IT2',
    text: 'IT2',
    body: 'IT2',
    skin: 'hybrid',
    isActive: false,
    contentStart: {
      symbol: 'it',
      badgeNumber: 1,
      size: 'sm',
      sprite: 'symbols-flag'
    }
  },
  {
    id: 'IT3',
    text: 'IT3',
    body: 'IT3',
    skin: 'hybrid',
    isActive: false,
    contentStart: {
      symbol: 'it',
      badgeNumber: 1,
      size: 'sm',
      sprite: 'symbols-flag'
    }
  },
  {
    id: 'CZ1',
    text: 'CZ1',
    body: 'CZ1',
    skin: 'hybrid',
    isActive: false,
    contentStart: {
      symbol: 'cz',
      badgeNumber: 1,
      size: 'sm',
      sprite: 'symbols-flag'
    }
  },
  {
    id: 'DE1',
    text: 'DE1',
    body: 'DE1',
    skin: 'hybrid',
    isActive: false,
    contentStart: {
      symbol: 'de',
      badgeNumber: 1,
      size: 'sm',
      sprite: 'symbols-flag'
    }
  },
  {
    id: 'FR1',
    text: 'FR1',
    body: 'FR1',
    skin: 'hybrid',
    isActive: false,
    contentStart: {
      symbol: 'fr',
      badgeNumber: 1,
      size: 'sm',
      sprite: 'symbols-flag'
    }
  },
  {
    id: 'PL1',
    text: 'PL1',
    body: 'PL1',
    skin: 'hybrid',
    isActive: false,
    contentStart: {
      symbol: 'pl',
      badgeNumber: 1,
      size: 'sm',
      sprite: 'symbols-flag'
    }
  },
  {
    id: 'UK1',
    text: 'UK1',
    body: 'UK1',
    skin: 'hybrid',
    isActive: false,
    contentStart: {
      symbol: 'gb',
      badgeNumber: 1,
      size: 'sm',
      sprite: 'symbols-flag'
    }
  }
];

export type TypeTabs = {
  id: string;
  text: string;
  body: string;
  skin: string;
  isActive: boolean;
  contentStart?: TypeContent;
};

export type TypeContent = {
  symbol: string;
  badgeNumber?: number;
  size?: string;
  sprite?: string;
};

export type TypeTabData = {
  tabKey: string;
  tabTitle: string;
  data: any[];
  emptyTemplate?: any;
};
