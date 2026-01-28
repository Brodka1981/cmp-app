/*Gateway*/
import { Configuration } from 'shared-lib';

export const Urls = ()=>{
  const Translate = Configuration.DeploymentTranslate;
  const Billing = Configuration.BillingService;

  const TRANSLATION_BASE = `${Translate}/api/v1/translate`;
  const BILLING_BASE = `${Billing}`;
  return {
    TRANSLATION_SERVICE : {
      base: TRANSLATION_BASE
    },
    BILLING_SERVICE : {
      getWallet                           :  `${BILLING_BASE}/wallet`,
      getCharges                          :  `${BILLING_BASE}/charges/search`,
      getChargesGraph                     :  `${BILLING_BASE}/charges/graph`,
      getServices                         :  `${BILLING_BASE}/services`,
      exportToExcel                       :  `${BILLING_BASE}/charges/export`,
      exportChart                         :  `${BILLING_BASE}/charges/graph/export`,
      exportProjectToExcel                :  (projectId: string) => `${BILLING_BASE}/projects/export/${projectId}`,
      exportProjectChart                  :  (projectId: string) =>  `${BILLING_BASE}/projects/graph/export/${projectId}`,
      getBilling: `${BILLING_BASE}`,
    }
  }
}
