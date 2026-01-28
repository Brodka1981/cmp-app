import {Injectable} from '@angular/core';
import {of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ObservabilityListService {
  constructor() {}

  observabilityList = [
    {
      id: 'alerts',
      name: 'alertsButton',
      title: 'OBSERVABILITY.ALERTS_CARD_TITLE',
      icon: 'statistics',
      description: 'OBSERVABILITY.CARD.ALERTS_DESCRIPTION',
      buttons: [
        {
          id: 'button-filter-remove',
          kind: 'outline',
          size: 'md',
          text: 'OBSERVABILITY_FILE.OBSERVABILITY.CARD.BUTTONS.ALERTS_TEXT'
        }
      ]
    },
    {
      id: 'computing',
      name: 'computingButton',
      title: 'OBSERVABILITY.COMPUTING_CARD_TITLE',
      icon: 'statistics',
      description: 'OBSERVABILITY.CARD.COMPUTING_DESCRIPTION',
      buttons: [
        {
          id: 'button-filter-remove',
          kind: 'outline',
          size: 'md',
          text: 'OBSERVABILITY_FILE.OBSERVABILITY.CARD.BUTTONS.COMPUTING_TEXT'
        }
      ]
    },
    {
      id: 'container',
      name: 'containerButton',
      title: 'OBSERVABILITY.CONTAINER_CARD_TITLE',
      icon: 'statistics',
      description: 'OBSERVABILITY.CARD.CONTAINER_DESCRIPTION',
      buttons: [
        {
          id: 'button-filter-remove',
          kind: 'outline',
          size: 'md',
          text: 'OBSERVABILITY_FILE.OBSERVABILITY.CARD.BUTTONS.CONTAINER_TEXT'
        }
      ]
    },
    /* {
      id: 'vpn-tunnels',
      name: 'vpnButton',
      title: 'OBSERVABILITY.VPN_CARD_TITLE',
      icon: 'statistics',
      description: 'OBSERVABILITY.CARD.VPN_DESCRIPTION',
      buttons: [
        {
          id: 'button-filter-remove',
          kind: 'outline',
          size: 'md',
          text: 'OBSERVABILITY_FILE.OBSERVABILITY.CARD.BUTTONS.VPN_TEXT'
        }
      ]
    }, */
    {
      id: 'cloud-pro',
      name: 'cloudButton',
      title: 'OBSERVABILITY.CLOUD_CARD_TITLE',
      icon: 'statistics',
      description: 'OBSERVABILITY.CARD.CLOUD_DESCRIPTION',
      buttons: [
        {
          id: 'button-filter-remove',
          kind: 'outline',
          size: 'md',
          text: 'OBSERVABILITY_FILE.OBSERVABILITY.CARD.BUTTONS.CLOUD_TEXT'
        }
      ]
    },
    {
      id: 'virtual-private-cloud',
      name: 'vpcButton',
      title: 'OBSERVABILITY.VPC_CARD_TITLE',
      icon: 'statistics',
      description: 'OBSERVABILITY.CARD.VPC_DESCRIPTION',
      buttons: [
        {
          id: 'button-filter-remove',
          kind: 'outline',
          size: 'md',
          text: 'OBSERVABILITY_FILE.OBSERVABILITY.CARD.BUTTONS.VPC_TEXT'
        }
      ]
    }
  ];

  getObservabilityList() {
    return of(this.observabilityList);
  }
}
