import {Component, OnDestroy, inject} from '@angular/core';
import {Subscription} from 'rxjs';
import {CardComponent, ProfileService, User, WebPageInfo} from 'shared-lib';
import {TranslocoModule} from '@ngneat/transloco';

@Component({
  selector: 'aru-shell-footer',
  templateUrl: 'footer.component.html',
  imports: [CardComponent, TranslocoModule],
  styleUrls: ['footer.component.scss']
})
export class FooterComponent implements OnDestroy {
  private profileService = inject(ProfileService);
  user: User;
  webPageInfo: WebPageInfo;
  webPageInfoSubject: Subscription;

  year = new Date().getFullYear();

  constructor() {
    this.user = this.profileService.userProfile;
    this.webPageInfoSubject = this.profileService.WebPageInfo.subscribe(
      (data: WebPageInfo) => {
        this.webPageInfo = data;
      }
    );
  }

  ngOnDestroy() {
    this.webPageInfoSubject.unsubscribe();
  }

  openInfo() {}
}
