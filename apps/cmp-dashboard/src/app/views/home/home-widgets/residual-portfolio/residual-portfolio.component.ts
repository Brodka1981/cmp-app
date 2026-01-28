import {WidgetActionService} from '@/apps/cmp-dashboard/src/app/core/services/widgets/widget-action.service';
import {Component, OnDestroy, OnInit, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {
  ProfileService,
  RoleEnum,
  SharedLibModule,
  User,
  WebPageInfo
} from 'shared-lib';

@Component({
  selector: 'aru-dashboard-residual-portfolio',
  templateUrl: './residual-portfolio.component.html',
  styleUrls: ['./residual-portfolio.component.scss'],
  imports: [TranslocoModule, SharedLibModule]
})
export class ResidualPortfolioComponent implements OnInit, OnDestroy {
  profileService = inject(ProfileService);
  private widgetActionService = inject(WidgetActionService);

  card: any;
  wallet: any;
  walletInfo: any;
  user: User;
  protected readonly RoleEnum = RoleEnum;
  webPageInfo: WebPageInfo;
  webPageInfoSubject: Subscription;
  loaderWallet = true;
  loaderWalletInfo = true;

  constructor() {
    this.user = this.profileService.userProfile;
    this.webPageInfoSubject = this.profileService.WebPageInfo.subscribe(
      (data: WebPageInfo) => {
        this.webPageInfo = data;
        this.initCard();
      }
    );
  }

  ngOnInit() {
    this.getWallet();
    this.getWalletInfo();
    this.initCard();
  }

  ngOnDestroy() {
    this.webPageInfoSubject.unsubscribe();
  }

  getWallet() {
    this.widgetActionService.getWallet().subscribe(
      (res: any) => {
        this.loaderWallet = false;
        this.wallet = res;
      },
      (err: any) => {
        this.loaderWallet = false;
      }
    );
  }

  getWalletInfo() {
    this.widgetActionService.getWalletInfo().subscribe(
      (res: any) => {
        this.loaderWalletInfo = false;
        this.walletInfo = res;
      },
      (err: any) => {
        this.loaderWalletInfo = false;
      }
    );
  }

  private initCard() {
    this.card = {
      id: 'residualPortfolio',
      title: 'DASHBOARD_FILE.RESIDUAL_PORTFOLIO.CARD.TITLE',
      description: 'DASHBOARD_FILE.RESIDUAL_PORTFOLIO.CARD.DESCRIPTION',
      icon: 'payment',
      iconLocal: 'payment',
      buttons: []
    };

    if (
      this.profileService.getPermissionRole() &&
      this.webPageInfo.cartCompanyUrl
    ) {
      this.card.buttons.unshift({
        id: 'rechargeWallet',
        text: `DASHBOARD_FILE.RESIDUAL_PORTFOLIO.CARD.BUTTONS.WALLET`,
        skin: 'selling',
        hasBackground: true,
        kind: 'gradient',
        contentEnd: {
          symbol: 'arrow-right',
          color: 'neutral'
        }
      });
    }
  }

  handleSubmitButton(btn: any) {
    switch (btn.id) {
      case 'rechargeWallet':
        this.openCart(btn);
        break;
      default:
        return;
    }
  }

  openCart(btn: any) {
    this.profileService.openCart();
  }
}
