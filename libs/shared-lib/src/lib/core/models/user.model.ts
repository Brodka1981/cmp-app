export type User = {
  id: string;
  account: string;
  creationDate: string;
  role: Role;
  tenant: Tenant;
  company: CompanyEnum;
  priceList: string;
  userId: string;
  userName: string;
  language: string;
  widgetsIds: string[];
  firstAccess: boolean;
  firstAccessTooltip: boolean;
  userCreationBy: string;
  userUpdateBy: string;
  updateDate: string;
  lastLoginDate: string;
  crowdInContext: boolean;
  showWelcome: boolean;
  status: string;
  currency?: Currency;
  prefixProduct?: string;
};

export type Role = keyof typeof RoleEnum;
export type Tenant = keyof typeof TenantEnum;
export type Currency = keyof typeof CurrencyEnum;

export enum RoleEnum {
  'ADMIN',
  'ADMIN_MASTER',
  'ONLINE_USER',
  'COMMERCIAL_USER',
  'OPERATOR',
  'ANONYMOUS',
  'UNKNOWN'
}

export enum CompanyEnum {
  ARU = 'ARU',
  AWI = 'AWI',
  AES = 'AES',
  AFR = 'AFR',
  FCZ = 'FCZ',
  FSK = 'FSK',
  FPL = 'FPL',
  FHU = 'FHU',
  WIDE = 'WIDE'
}

export enum TenantEnum {
  'ARU',
  'AWI',
  'AES',
  'AFR',
  'CNSP'
}

export enum CurrencyEnum {
  'EUR',
  'CZK',
  'PLN',
  'HUF',
  'USD'
}
