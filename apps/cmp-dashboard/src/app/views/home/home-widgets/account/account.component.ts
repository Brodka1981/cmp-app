import {WidgetActionService} from '@/apps/cmp-dashboard/src/app/core/services/widgets/widget-action.service';
import {Component, OnDestroy, OnInit, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {CmpLegacyService, SharedLibModule} from 'shared-lib';

@Component({
  selector: 'aru-dashboard-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss'],
  imports: [TranslocoModule, SharedLibModule]
})
export class AccountComponent implements OnInit, OnDestroy {
  private widgetActionService = inject(WidgetActionService);
  private cmpLegacyService = inject(CmpLegacyService);

  card: any;
  data: any = [];
  updateServiceDashboard: Subscription;
  loader = true;

  constructor() {
    this.updateServiceDashboard =
      this.widgetActionService.updateServiceDashboard.subscribe((res) => {
        this.loader = true;
        this.getAccountInfo();
      });
  }

  ngOnInit() {
    this.getAccountInfo();
    this.initCard();
  }

  ngOnDestroy() {
    if (this.updateServiceDashboard) this.updateServiceDashboard.unsubscribe();
  }

  getAccountInfo() {
    this.widgetActionService.getAccountInfo().subscribe(
      (res: any) => {
        this.loader = false;
        this.data = [
          {
            type: 'EMAIL_CELL',
            status: {
              value: res?.eMailVerified ? 'VERIFIED' : 'NOT_VERIFIED',
              badge: res?.eMailVerified ? 'success' : 'warning'
            },
            disabled: false,
            pathLegacy:
              'https://admin.dc1.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=1&ss=True&ssocurrentservice=CloudComputing&path=Account-ContactVerification.aspx'
          }
        ];
        if (res?.otpVisibility)
          this.data.unshift({
            type: 'OTP',
            status: {
              value: res?.otpActive ? 'ACTIVE' : 'NOT_ACTIVE',
              badge: res?.otpActive ? 'success' : 'warning'
            },
            disabled: false,
            pathLegacy:
              'https://admin.dc1.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=1&ss=True&ssocurrentservice=CloudComputing&path=Account-OTP.aspx'
          });
      },
      (error) => {
        this.loader = false;
        this.data = [
          {
            type: 'OTP',
            status: {
              value: 'INFO',
              badge: 'info'
            },
            disabled: false,
            pathLegacy:
              'https://admin.dc1.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=1&ss=True&ssocurrentservice=CloudComputing&path=Account-OTP.aspx'
          },
          {
            type: 'EMAIL_CELL',
            status: {
              value: 'INFO',
              badge: 'info'
            },
            disabled: false,
            pathLegacy:
              'https://admin.dc1.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=1&ss=True&ssocurrentservice=CloudComputing&path=Account-ContactVerification.aspx'
          }
        ];
      }
    );
  }

  private initCard() {
    this.card = {
      id: 'account',
      title: 'DASHBOARD_FILE.ACCOUNT.CARD.TITLE',
      description: '',
      icon: 'user',
      iconLocal: '',
      buttons: []
    };
  }

  handleSubmitButton(btn: any) {
    switch (btn.id) {
      case '':
        break;
      default:
        return;
    }
  }

  handleBtnDetail(ele: any) {
    if (ele?.pathLegacy) this.cmpLegacyService.goToLegacy(ele.pathLegacy);
  }
}
