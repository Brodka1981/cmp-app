import {TemplateDataSection} from '@/apps/cmp-auditing/src/app/auditing/templateDataSection.enum';

const rowMapEventForTypology: AuditFilterForTypology = {
  [TemplateDataSection.Peering]: [
    {
      events: [
        'PeeringRouteCreationRequest',
        'PeeringRouteDeletionRequest',
        'DisablingPeeringRouteForNoCredit',
        'CreatePeeringRoute',
        'DeletePeeringRoute',
        'EnablePeeringRoutePostNoCredit'
      ],
      includeKeys: ['routeName']
    }
  ],
  [TemplateDataSection.VpnTunnel]: [
    {
      events: [
        'VPNRouteCreationRequest',
        'VPNRouteDeletionRequest',
        'CreateVPNRoute',
        'DeleteVPNRoute'
      ],
      includeKeys: ['vpnRouteName']
    }
  ],
  [TemplateDataSection.ContainerRegistry]: [
    {
      events: ['ContainerRegistryUpdateRequest'],
      excludeKeys: ['linkedElasticIpId', 'disconnectedElasticIpId']
    }
  ]
};

export const mapEventForTypology = Object.fromEntries(
  Object.entries(rowMapEventForTypology).map(([key, value]) => [
    key.toUpperCase(),
    value
  ])
) as AuditFilterForTypology;

type AuditFilterForTypology = Record<string, AuditFilterKeys[]>;

export type AuditFilterKeys = {
  events?: string[];
  includeKeys?: string[];
  excludeKeys?: string[];
};
