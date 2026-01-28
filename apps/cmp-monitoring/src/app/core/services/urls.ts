import { Configuration } from 'shared-lib';


export const Urls = ()=>{ 

  const Translate = Configuration.DeploymentTranslate;
  const Monitoring = Configuration.MonitoringService;
  
  const TRANSLATION_BASE = `${Translate}/api/v1/translate`;
  const METERING_BASE = `${Monitoring}/`;
  const EXPORT_CHART_BASE = `${Monitoring}/ExportGraph`;
  return {
    TRANSLATION_SERVICE : {
      base: TRANSLATION_BASE
    },
    MONITORING_SERVICE : {
//      getMetrics: `${METERING_BASE}`,
      getMetrics : `${METERING_BASE}projects/*/providers/Aruba.Insight/metrics`,//${METERING_BASE}metrics`,
      exportChart: `${EXPORT_CHART_BASE}`
    }
  }
}
