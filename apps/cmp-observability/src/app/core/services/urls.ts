/*Gateway*/
import { Configuration } from 'shared-lib';

export const Urls = ()=>{
  const Translate = Configuration.DeploymentTranslate;
  const Monitoring = Configuration.MonitoringService;
  const Deployment = Configuration.DeploymentService;

  const TRANSLATION_BASE = `${Translate}/api/v1/translate`;
  const METERING_BASE = `${Monitoring}/`;
  const DEPLOYMENT_BASE = `${Deployment}/`;

  return {
    TRANSLATION_SERVICE : {
      base: TRANSLATION_BASE
    },
    MONITORING_SERVICE : {
      getMetering         :  `${METERING_BASE}`,//`${METERING_BASE}`,
      getMetrics          : `${METERING_BASE}projects/*/providers/Aruba.Insight/metrics`,//${METERING_BASE}metrics`,
      exportChart         : `${METERING_BASE}ExportGraph`,//${METERING_BASE}metrics/ExportGraph`,
      getFilterChart      : `${METERING_BASE}filters/`,
      getAlerts           :  (projectId: string) => `${DEPLOYMENT_BASE}web/alertRules`,
      getReceivedAlerts   :  (projectId: string) => `${METERING_BASE}projects/${projectId}/providers/Aruba.Insight/alerts`,
      deleteCreatedAlert  :  (projectId: string) => `${DEPLOYMENT_BASE}web/alertRules`,
      downloadReport      :  (fileName: string) => `${DEPLOYMENT_BASE}api/v1/user/reports/${fileName}`,  
    },
  }
}
