import {widgetsConf} from '@/apps/cmp-shell/src/app/views/on-boarding/model/config-widget.model';
import {
  AfterViewInit,
  Component,
  OnDestroy,
  OnInit,
  inject
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {
  AuthenticationService,
  GoogleTagManagerService,
  GtmView,
  ProfileService,
  SharedLibModule,
  SignalREventEnum,
  SignalRService
} from 'shared-lib';

@Component({
  selector: 'aru-on-boarding',
  templateUrl: './on-boarding.component.html',
  styleUrls: ['./on-boarding.component.scss'],
  imports: [TranslocoModule, SharedLibModule]
})
export class OnBoardingComponent implements OnInit, AfterViewInit, OnDestroy {
  private router = inject(Router);
  private profileService = inject(ProfileService);
  private activeRoute = inject(ActivatedRoute);
  private signalRService = inject(SignalRService);
  private authenticationService = inject(AuthenticationService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  widgets: any = [];

  tecnicalPanelDisabled = true;

  constructor() {
    this.widgets = widgetsConf;
    this.googleTagManagerService.pageView(GtmView.OnBoarding);
  }

  ngOnInit() {
    this.tecnicalPanelDisabled = !this.profileService.isOnbordingCompleted();
  }

  ngAfterViewInit() {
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

  handleClickButtonPanel() {
    if (this.profileService.isOnbordingCompleted()) {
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

  handleSubmitButtonWidget(event: any, obj: any) {
    this.router.navigate(['detail'], {
      relativeTo: this.activeRoute,
      state: {data: obj}
    });
  }

  btnDismissCallBackTerms() {
    const body = [
      {
        path: '/ShowWelcome',
        op: 'replace',
        value: true
      }
    ];
    this.profileService.patchProfile(body).subscribe((res) => {
      this.profileService.setProfile(res);
    });
  }
}
