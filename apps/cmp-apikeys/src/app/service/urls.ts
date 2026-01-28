import { Configuration } from 'shared-lib';

export const Urls = () => {
  const Apikeys = Configuration.ApikeysService;
  const Deployment = Configuration.DeploymentService;

  const APIKEYS_BASE = `${Apikeys}/api/v1/apikeys`;
  const SECA_APIKEY_BASE = `${Apikeys}/api/v1/seca/apikey`;
  const DEPLOYMENT_BFF_APIKEYS_BASE = `${Deployment}/web/apiKeys`;
  return {
    APIKEYS_SERVICE: {
      host: Apikeys,
      base: `${APIKEYS_BASE}`,
      seca: `${SECA_APIKEY_BASE}`,
      dataSource: `${DEPLOYMENT_BFF_APIKEYS_BASE}/datasource`
    }
  };
};
