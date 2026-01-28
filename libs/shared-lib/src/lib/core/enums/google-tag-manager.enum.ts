export enum GtmEnvironment {
  Dev = 'dev',
  Local = 'local',
  Staging = 'staging',
  Prod = 'prod'
}

export enum GtmPlatform {
  Site = 'site',
  Panel = 'panel'
}

export enum GtmEvent {
  PageView = 'pageview',
  CtaClick = 'cta_click',
  SiteMessage = 'site_message',
  Purchase = 'purchase',
  ItemMenu = 'header_menu_click',
  FilterInteraction = 'filter_interaction'
}

export enum GtmType {
  Table = 'table',
  Card = 'card',
  Wizard = 'wizard',
  StickyBar = 'sticky bar',
  Menu = 'menu',
  info = 'info',
  danger = 'error',
  warning = 'warning',
  success = 'success'
}

export enum GtmView {
  OnBoarding = 'OnBoarding',
  OnBoardingDetail = 'OnBoardingDetail',
  Dashboard = 'Dashboard',
  Projects = 'Projects',
  ProjectDetail = 'ProjectDetail',
  ProjectCreate = 'ProjectCreate',
  Notifications = 'Notifications',
  Deployments = 'Deployments',
  DeploymentDetail = 'DeploymentDetail',
  DeploymentManage = 'DeploymentManage',
  Billing = 'Billing',
  ProjectConsumption = 'ProjectConsumption',
  Auditing = 'Auditing',
  ClusterLog = 'ClusterLog',
  Observability = 'Observability',
  Template = 'Template',
  ExternalDetail = 'ExternalDetail'
}

export enum GtmAction {
  Select = 'Selezionato',
  Delete = 'Rimosso',
  Order = 'Ordinamento'
}
