import {WidgetActionService} from '@/apps/cmp-dashboard/src/app/core/services/widgets/widget-action.service';
import {Component, OnInit, inject} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {CmpLegacyService, SharedLibModule} from 'shared-lib';

@Component({
  selector: 'aru-dashboard-config-services',
  templateUrl: './config-services.component.html',
  styleUrls: ['./config-services.component.scss'],
  imports: [TranslocoModule, SharedLibModule]
})
export class ConfigServicesComponent implements OnInit {
  private widgetActionService = inject(WidgetActionService);
  private cmpLegacyService = inject(CmpLegacyService);
  private router = inject(Router);

  card: any;
  data: any = [];

  ngOnInit() {
    this.initCard();
    this.initData();
  }

  private initCard() {
    this.card = {
      id: 'configService',
      title: 'DASHBOARD_FILE.CONFIG_SERVICES.CARD.TITLE',
      description: 'DASHBOARD_FILE.CONFIG_SERVICES.CARD.DESCRIPTION',
      icon: '',
      iconLocal: '',
      buttons: []
    };
  }

  private initData() {
    this.data = [
      {
        id: 'cloudServer',
        title: 'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.TITLE.',
        description:
          'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.DESCRIPTION.',
        icon: 'cloud-pro'
      },
      {
        id: 'kaas',
        title: 'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.TITLE.',
        description:
          'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.DESCRIPTION.',
        icon: 'cloud-cluster'
      },
      {
        id: 'vps',
        title: 'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.TITLE.',
        description:
          'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.DESCRIPTION.',
        icon: 'cloud-cloud-server'
      },
      {
        id: 'objectStorage',
        title: 'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.TITLE.',
        description:
          'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.DESCRIPTION.',
        icon: 'cloud-s3-storage'
      },
      {
        id: 'virtualPrivateCloud',
        title: 'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.TITLE.',
        description:
          'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.DESCRIPTION.',
        icon: 'cloud-vpc'
      },
      {
        id: 'backupCloud',
        title: 'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.TITLE.',
        description:
          'DASHBOARD_FILE.CONFIG_SERVICES.CARD.ELEMENTS.DESCRIPTION.',
        icon: 'cloud-cloud-backup'
      }
    ];
  }

  handleSubmitButton(btn: any) {
    switch (btn.id) {
      case '':
        break;
      default:
        return;
    }
  }

  handleBtnConfig(card: any) {
    const typObj = this.widgetActionService.typologies.find(
      (obj: any) => obj.id === card.id
    );
    if (typObj && typObj?.pathLegacy) {
      this.cmpLegacyService.goToLegacy(typObj.pathLegacy);
    } else if (typObj && typObj?.categoryId) {
      const path = `provisioning/deployments/category/${typObj.categoryId}/typology/${card.id}`;
      this.router.navigate([path]);
    }
  }
}
