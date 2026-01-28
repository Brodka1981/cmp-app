import {Component, OnInit, ViewEncapsulation, inject} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {
  BreadcrumbService,
  KnowledgeBaseService,
  LanguagesService,
  LoaderService,
  ProfileService,
  SharedLibModule,
  kbRefLinks,
  kbReference
} from 'shared-lib';
import {FooterComponent} from '../../components/footer/footer.component';
import {HeaderComponent} from '../../components/header/header.component';
import {SidebarComponent} from '../../components/sidebar/sidebar.component';
import {TourOnboardingComponent} from '../../components/tour-onboarding/tour-onboarding.component';
import {MaintenanceListMsg} from '../../core/models/maintenance.model';
import {ManintenanceService} from '../../core/services/maintenance/maintenance.service';
import {Urls} from '../../core/services/urls';
@Component({
  selector: 'aru-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [
    HeaderComponent,
    SidebarComponent,
    SharedLibModule,
    RouterOutlet,
    FooterComponent,
    TourOnboardingComponent
  ]
})
export class HomeComponent implements OnInit {
  private breadcrumbService = inject(BreadcrumbService);
  private kbService = inject(KnowledgeBaseService);
  private readonly _maintenanceService = inject(ManintenanceService);
  private readonly _languageService = inject(LanguagesService);
  private readonly _profileService = inject(ProfileService);
  private readonly _loaderService = inject(LoaderService);
  title = 'cmp-shell';
  breadcrumb: any[] = [];
  msgMaintenance: MaintenanceListMsg[] | null = null;
  lang = 'en';

  constructor() {
    this.breadcrumbService.BreadcrumbSubject.subscribe((bread: any) => {
      if (bread) this.breadcrumb = bread;
    });
  }

  ngOnInit(): void {
    this.getMaintenanceMessages();
    if (this._profileService.userProfile.firstAccess) {
      this.updateFirstAccess();
    }

    this._languageService.currentLangSubject$.subscribe((lang) => {
      this.lang = this._languageService.currentLangCode;
    });

    this.kbService
      .getKbLinks(Urls().CATALOGUE_SERVICE.getKBReferences)
      .subscribe((kbLinks: kbReference[] | kbRefLinks) => {
        this.kbService.setKBLinks(kbLinks);
      });
  }

  private getMaintenanceMessages() {
    if (!this.msgMaintenance) {
      this._maintenanceService
        .getMaintenanceMessages()
        .subscribe((msgs: MaintenanceListMsg[]) => {
          if (msgs && msgs.length > 0) {
            this.msgMaintenance = msgs;
          }
        });
    }
  }

  private updateFirstAccess() {
    const body = [
      {
        path: '/FirstAccess',
        op: 'replace',
        value: false
      }
    ];
    this._profileService.patchProfile(body).subscribe((res) => {
      this._profileService.setProfile(res);
      this._loaderService.hide('onboarding');
    });
  }
}
