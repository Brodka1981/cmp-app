/*Gateway*/
import { Configuration } from 'shared-lib';

export const Urls = ()=>{
  /*SET CONST FILE CONFIG*/
  const Translate = Configuration.DeploymentTranslate;
  const Deployment = Configuration.DeploymentService;
  const Auditing = Configuration.AuditingService;
  const Catalogue = Configuration.CatalogueService;
  const Monitoring = Configuration.MonitoringService;
  const Billing = Configuration.BillingService;
  const TRANSLATION_BASE = `${Translate}/api/v1/translate`;
  const DEPLOYMENT_BASE = `${Deployment}`;
  const AUDITING_BASE = `${Auditing}`;
  const CATALOGUE_BASE = `${Catalogue}`;
  const METERING_BASE = `${Monitoring}`;
  const BILLING_BASE = `${Billing}`;

  return {
    TRANSLATION_SERVICE : {
      base: TRANSLATION_BASE
    },
    AUDITING_SERVICE : {
      getEventsFilter       : `${DEPLOYMENT_BASE}/web/audit/select`,
      getEventsFilterMfe    : `${DEPLOYMENT_BASE}/web/audit/select`,
      getEvents             : `${DEPLOYMENT_BASE}/web/audit/search`,
      getEventsMfe          : `${DEPLOYMENT_BASE}/web/audit/search`,
      configuration         : `${DEPLOYMENT_BASE}/web/audit/jobs`,
      getServices           : `${AUDITING_BASE}/auditTypologies`,
      getStorage            : `${AUDITING_BASE}/internal.storages`,
      getEvent              : `${AUDITING_BASE}/projects/*/providers/Aruba.Audit/events/`,
      exportToExcel         : `${METERING_BASE}/metrics/ExportGraph`,
    },
    CATALOGUE_SERVICE : {
      getTypology           : `${CATALOGUE_BASE}/api/v1/user/typologies/`,
    },
    MONITORING_SERVICE : {
      getAlerts             :  (projectId: string) => `${METERING_BASE}/projects/${projectId}/providers/Aruba.Insight/alertRules`,
    },
    BILLING_SERVICE : {
      getBilling            : `${BILLING_BASE}`,
    }
  }
}
