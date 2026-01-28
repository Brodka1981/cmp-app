export const Configuration: ConfigurationType = {
  production: false,
  stage: false,
  dev: false,
  local: false,
  host: '',
  apiPrefix: '/api',
  signalRService: '{apiPrefix}/notificationservice/messages',
  CatalogueService: '{apiPrefix}/catalogueservice',
  DeploymentService: '{apiPrefix}/deploymentservice',
  ProjectService: '{apiPrefix}/projectservice',
  DeploymentProfile: '{apiPrefix}/profileservice',
  DeploymentDashboard: '{apiPrefix}/dashboardservice',
  DeploymentTranslate: '{apiPrefix}/translateservice',
  NotificationService: '{apiPrefix}/notificationservice',
  SubnetService: '{apiPrefix}/subnetservice',
  SecuritygroupService: '{apiPrefix}/securitygroupservice',
  SecurityService: '{apiPrefix}/securityservice',
  BillingService: '{apiPrefix}/billingservice',
  AuditingService: '{apiPrefix}/auditingservice',
  MonitoringService: '{apiPrefix}/meteringservice',
  ComputingService: '{apiPrefix}/computingservice',
  ApikeysService: '{apiPrefix}/profileservice',
  ResourceManager: '{apiPrefix}/providers'
};

export type ConfigurationType = {
  production: boolean;
  stage: boolean;
  dev: boolean;
  local: boolean;
  host: string;
  apiPrefix: string;
  signalRService: string;
  AuditingService: string;
  BillingService: string;
  CatalogueService: string;
  MonitoringService: string;
  SubnetService: string;
  DeploymentService: string;
  ProjectService: string;
  DeploymentProfile: string;
  DeploymentDashboard: string;
  DeploymentTranslate: string;
  NotificationService: string;
  SecuritygroupService: string;
  ComputingService: string;
  SecurityService: string;
  ResourceManager: string;
  ApikeysService: string;
};
