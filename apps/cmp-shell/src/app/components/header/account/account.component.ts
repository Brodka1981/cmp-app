import {NgTemplateOutlet} from '@angular/common';
import {Component, Injectable, Input, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {
  TourAnchorNgxBootstrapDirective,
  TourAnchorNgxBootstrapPopoverDirective
} from 'ngx-ui-tour-ngx-bootstrap';
import {
  CmpLegacyService,
  KnowledgeBaseService,
  ProfileService,
  SharedLibModule
} from 'shared-lib';

const SKIP_TOUR_KEY = 'skip-tour';

@Injectable({
  providedIn: 'root'
})
@Component({
  selector: 'aru-account',
  templateUrl: 'account.component.html',
  styleUrls: ['account.component.scss'],
  imports: [
    TranslocoModule,
    TourAnchorNgxBootstrapDirective,
    TourAnchorNgxBootstrapPopoverDirective,
    SharedLibModule,
    NgTemplateOutlet
  ]
})
export class AccountComponent {
  private profileService = inject(ProfileService);
  private cmpLegacyService = inject(CmpLegacyService);
  private kbService = inject(KnowledgeBaseService);

  @Input() user: any;
  @Input() listUser: any[] = [];

  logout() {
    localStorage.removeItem(SKIP_TOUR_KEY);
    sessionStorage.clear();
    this.profileService.postLogoutForm();
  }

  goToTechnicalPanel() {
    this.cmpLegacyService.goToTechnicalPanel();
  }
}
