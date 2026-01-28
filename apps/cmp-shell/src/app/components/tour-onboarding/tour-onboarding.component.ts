import {Component, OnInit, ViewEncapsulation, inject} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {
  TourService,
  TourStepTemplateComponent
} from 'ngx-ui-tour-ngx-bootstrap';
import {
  LanguagesService,
  NavigationService,
  ProfileService,
  SharedLibModule
} from 'shared-lib';

const SKIP_TOUR_KEY = 'skip-tour';

export enum SkipTourEnum {
  Skip = 'skip',
  Hide = 'hide'
}

@Component({
  selector: 'aru-tour-onboarding',
  templateUrl: './tour-onboarding.component.html',
  styleUrls: ['./tour-onboarding.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [TourStepTemplateComponent, TranslocoModule, SharedLibModule]
})
export class TourOnboardingComponent implements OnInit {
  private router = inject(Router);
  private navigationService = inject(NavigationService);
  private languagesService = inject(LanguagesService);
  protected tourService = inject(TourService);
  private profileService = inject(ProfileService);

  private tourHidden = false;

  skipOptions = [
    {
      value: SkipTourEnum.Skip,
      name: 'ON_BOARDING.TOUR.SKIP_SELECT.SKIP',
      nameTranslate: true
    },
    {
      value: SkipTourEnum.Hide,
      name: 'ON_BOARDING.TOUR.SKIP_SELECT.HIDE',
      nameTranslate: true
    }
  ];

  ngOnInit() {
    this.tourService.initialize(
      [
        {
          anchorId: 'dashboard',
          title: 'ON_BOARDING.TOUR.STEPS.DASHBOARD.TITLE',
          content: 'ON_BOARDING.TOUR.STEPS.DASHBOARD.CONTENT',
          placement: 'start top'
        },
        {
          anchorId: 'add-item',
          title: 'ON_BOARDING.TOUR.STEPS.PROJECTS.TITLE',
          content: 'ON_BOARDING.TOUR.STEPS.PROJECTS.CONTENT',
          placement: 'start top'
        },
        {
          anchorId: 'services',
          title: 'ON_BOARDING.TOUR.STEPS.MANAGE.TITLE',
          content: 'ON_BOARDING.TOUR.STEPS.MANAGE.CONTENT',
          placement: 'start top'
        },
        {
          anchorId: 'utilities',
          title: 'ON_BOARDING.TOUR.STEPS.UTILITIES.TITLE',
          content: 'ON_BOARDING.TOUR.STEPS.UTILITIES.CONTENT',
          placement: 'start top'
        },
        {
          anchorId: 'profile',
          title: 'ON_BOARDING.TOUR.STEPS.PROFILE.TITLE',
          content: 'ON_BOARDING.TOUR.STEPS.PROFILE.CONTENT',
          placement: 'bottom start'
        },
        {
          anchorId: 'notifications',
          title: 'ON_BOARDING.TOUR.STEPS.NOTIFICATIONS.TITLE',
          content: 'ON_BOARDING.TOUR.STEPS.NOTIFICATIONS.CONTENT',
          placement: 'bottom start'
        }
      ],
      {
        enableBackdrop: true,
        backdropConfig: {
          zIndex: '100',
          backgroundColor: 'rgba(255, 255, 255, 0.6)'
        },
        popoverClass: 'tourStep',
        disablePageScrolling: true
      }
    );

    this.tourService.end$.subscribe(() => {
      localStorage.setItem(SKIP_TOUR_KEY, 'true');
    });
  }

  getCorruntStepIndex(currentStep: any) {
    return this.tourService.steps.findIndex((step) => step === currentStep);
  }

  skip(value: string) {
    switch (value) {
      case SkipTourEnum.Skip:
        this.tourService.end();
        break;
      case SkipTourEnum.Hide:
        this.hideTourOnProfile();
        break;
      default:
        break;
    }
  }

  private hideTourOnProfile() {
    this.tourHidden = true;
    this.tourService.end();
    const body = [
      {
        path: '/FirstAccessTooltip',
        op: 'replace',
        value: false
      }
    ];
    this.profileService.patchProfile(body).subscribe();
  }
}
