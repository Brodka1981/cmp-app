import {widgetsConf} from '@/apps/cmp-shell/src/app/views/on-boarding/model/config-widget.model';
import {LocationStrategy, UpperCasePipe} from '@angular/common';
import {Component, OnDestroy, OnInit, inject} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {
  GoogleTagManagerService,
  GtmView,
  ProfileService,
  SharedLibModule,
  SignalREventEnum,
  SignalRService
} from 'shared-lib';

@Component({
  selector: 'aru-on-boarding-detail',
  templateUrl: './on-boarding-detail.component.html',
  styleUrls: ['./on-boarding-detail.component.scss'],
  imports: [TranslocoModule, SharedLibModule, UpperCasePipe]
})
export class OnBoardingDetailComponent implements OnInit, OnDestroy {
  private location = inject(LocationStrategy);
  private router = inject(Router);
  private translocoService = inject(TranslocoService);
  private profileService = inject(ProfileService);
  private signalRService = inject(SignalRService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  widgetId: any;
  widget: any;
  widgets: any;
  numberCard = {
    selected: 0,
    length: 0
  };
  breadcrumbItems: string[] = [];
  tecnicalPanelDisabled = true;
  constructor() {
    const widget =
      this.router.getCurrentNavigation()?.extras.state ??
      (this.location.getState() as any);
    if (widget && widget['data']) {
      this.widget = widget['data'];
      this.widgetId = widget['data']['id'];
    } else {
      this.router.navigate(['on-boarding']);
    }
    this.googleTagManagerService.pageView(GtmView.OnBoardingDetail);
  }

  ngOnInit() {
    this.tecnicalPanelDisabled = !this.profileService.isOnbordingCompleted();
    this.widgets = widgetsConf;
    this.setBreadcrumb();
    this.setNumberCard();

    this.signalRService.onEvent(
      SignalREventEnum.OnboardingCompleted,
      (data: any) => {
        if (data) this.tecnicalPanelDisabled = false;
      }
    );
  }

  ngOnDestroy() {
    this.signalRService.offEvent(SignalREventEnum.OnboardingCompleted);
  }

  setBreadcrumb() {
    this.breadcrumbItems = [
      'Home',
      this.translocoService.translate(
        `SHELL_FILE.ON_BOARDING.DETAIL.HEADER.TITLE.${this.widgetId.toUpperCase()}`
      )
    ];
  }

  setNumberCard() {
    this.widgets.forEach((obj: any, index: number) => {
      if (obj.id === this.widgetId) {
        this.numberCard = {
          selected: index,
          length: this.widgets.length
        };
      }
    });
  }

  handlePreviousEvent(event: any) {
    this.widgets.forEach((obj: any, index: number) => {
      if (index === this.numberCard.selected - 1) {
        this.numberCard = {
          selected: index,
          length: this.widgets.length
        };
        this.widgetId = obj.id;
        this.widget = obj;
      }
    });
    this.setBreadcrumb();
  }

  handleFollowingEvent(event: any) {
    let n: any;
    this.widgets.forEach((obj: any, index: number) => {
      if (index === this.numberCard.selected + 1) {
        n = {
          selected: index,
          length: this.widgets.length
        };
        this.widgetId = obj.id;
        this.widget = obj;
      }
    });
    this.numberCard = n;
    this.setBreadcrumb();
  }

  handleItemClickBreadcrumb(event: any) {
    if (event.detail.id === 'Home') {
      if (!this.profileService.userProfile?.firstAccess) {
        this.router.navigate(['on-boarding']);
      } else {
        this.router.navigate(['onboarding']);
      }
    }
  }

  handleClickButtonPanel() {
    if (
      !this.profileService.userProfile?.firstAccess &&
      this.profileService.isOnbordingCompleted()
    ) {
      this.router.navigate(['/']);
    } else {
      const body = [
        {
          path: '/FirstAccess',
          op: 'replace',
          value: false
        }
      ];
      this.profileService.patchProfile(body).subscribe((res) => {
        this.profileService.setProfile(res);
        this.router.navigate(['dashboard']);
      });
    }
  }
}
