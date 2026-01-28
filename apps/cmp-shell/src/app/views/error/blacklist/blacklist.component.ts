import {
  AfterViewInit,
  Component,
  ViewChild,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {
  CustomModalComponent,
  ProfileService,
  SharedLibModule
} from 'shared-lib';
import {HeaderComponent} from '../../../components/header/header.component';

@Component({
  selector: 'aru-blacklist',
  templateUrl: 'blacklist.component.html',
  styleUrls: ['blacklist.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [HeaderComponent, TranslocoModule, SharedLibModule]
})
export class BlacklistComponent implements AfterViewInit {
  private profileService = inject(ProfileService);

  @ViewChild('whiteListModal') private whiteListModal!: CustomModalComponent;

  ngAfterViewInit() {
    const interval = setInterval(() => {
      if (this.whiteListModal) {
        this.whiteListModal.open();
        clearInterval(interval);
      }
    }, 200);
  }

  dismissCallBackWhitelist() {
    this.profileService.postLogoutForm();
  }
}
