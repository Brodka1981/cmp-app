import { Configuration } from "@/libs/shared-lib/src";


export const Urls = ()=>{

  /*SET CONST FILE CONFIG*/
  const SignalR = Configuration.signalRService;
  const Catalogue = Configuration.CatalogueService;
  const Deployment = Configuration.DeploymentService;
  const Profile = Configuration.DeploymentProfile;
  const Translate = Configuration.DeploymentTranslate;
  const Notification = Configuration.NotificationService;
  const Dashboard = Configuration.DeploymentDashboard;
  const NOTIFICATION_BASE = Notification + '/api/v1/user';
  const TABLE_CONFIGURATION_BASE = `${Deployment}/api/v1/user/TableConfiguration`;
  const CATALOGUE_BASE = Catalogue + '/api/v1/user';
  const PROFILE_BASE = `${Profile}/api/v1/user`;
  const PROFILE_APIKEYS = `${Profile}/api/v1/apikeys`;
  const DEPLOYMENT_WEB_BFF_BASE = `${Deployment}/web`;
  const DASHBOARD_BASE = `${Dashboard}`;
  return {
    NOTIFICATION_SERVICE : {
      host: Notification,
      base: `${NOTIFICATION_BASE}/notifications`,
      signalRService: SignalR,
      getNotificationsStatus: (status: string) => `${NOTIFICATION_BASE}/notifications/status?readStatusCompleted=${status}`,
      getTableConfigurationById: (id: string) => `${NOTIFICATION_BASE}/TableConfiguration/${id}/template/filters`,
      patchNotificationById: (id: string) => `${NOTIFICATION_BASE}/notifications/${id}`
    },
    TABLE_CONFIGURATION_SERVICE : {
      base: TABLE_CONFIGURATION_BASE,
      getTableConfigurationById: (id: string) => `${TABLE_CONFIGURATION_BASE}/${id}/template/filters`,
      getTableConfigurationByTypologyId: (id: string) => `${TABLE_CONFIGURATION_BASE}/typology/${id}/template/filters`,
    },
    CATALOGUE_SERVICE : {
      menu: `${CATALOGUE_BASE}/menu`,
      getKBReferences: `${CATALOGUE_BASE}/references`,
    },
    PROFILE_SERVICE : {
      base: `${PROFILE_BASE}/profile`,
      apiWhiteList: `${PROFILE_APIKEYS}/whitelistmenu`,
    },
    TRANSLATE_SERVICE : Translate + '/api/v1/resources',
    DEPLOYMENT_SERVICE : {
      baseBff: `${DEPLOYMENT_WEB_BFF_BASE}`,
    },
    DASHBOARD_SERVICE : {
      webpageInfo: `${DASHBOARD_BASE}/webpage-info`,
      maintenanceMessages: `${DASHBOARD_BASE}/maintenanceMessages?enabled=true`

    }
  }
}


