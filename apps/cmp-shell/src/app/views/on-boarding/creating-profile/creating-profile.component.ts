import {AfterViewInit, Component, inject, OnDestroy} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {mapTo, race, Subject, Subscription, timer} from 'rxjs';
import {
  AruCmpTextComponent,
  ButtonComponent,
  LoaderService,
  ProfileService,
  SignalREventEnum,
  SignalRService
} from 'shared-lib';

@Component({
  selector: 'aru-creating-profile',
  templateUrl: './creating-profile.component.html',
  styleUrls: ['./creating-profile.component.scss'],
  imports: [TranslocoModule, AruCmpTextComponent, ButtonComponent]
})
export class CreatingProfileComponent implements AfterViewInit, OnDestroy {
  private router = inject(Router);
  private profileService = inject(ProfileService);
  private signalRService = inject(SignalRService);
  private loaderService = inject(LoaderService);
  private onboardingSubject = new Subject<any>();
  private onboardingComplete$ = this.onboardingSubject.asObservable();

  private raceSubscription: Subscription;

  ngAfterViewInit() {
    this.signalRService.onEvent(
      SignalREventEnum.OnboardingCompleted,
      (data: any) => {
        this.onboardingSubject.next(SignalREventEnum.OnboardingCompleted);
      }
    );

    const timeout$ = timer(15000).pipe(mapTo('timeout'));
    this.raceSubscription = race([
      timeout$,
      this.onboardingComplete$
    ]).subscribe((r) => {
      if (r === 'timeout') {
        this.loaderService.hide('onboarding');
      } else {
        this.retryLogin();
      }
    });
  }

  ngOnDestroy() {
    this.signalRService.offEvent(SignalREventEnum.OnboardingCompleted);
    this.raceSubscription?.unsubscribe();
    this.onboardingSubject.complete();
  }

  retryLogin() {
    if (this.profileService.isOnbordingCompleted()) {
      this.router.navigateByUrl('/');
    } else {
      this.profileService.getProfile(false).subscribe((p) => {
        this.profileService.setProfile(p);
        if (this.profileService.isOnbordingCompleted()) {
          this.router.navigateByUrl('/');
        } else {
          sessionStorage.clear();
          this.profileService.postLogoutForm();
        }
      });
    }
  }
}
