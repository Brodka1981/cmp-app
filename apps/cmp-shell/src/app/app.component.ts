import {MenuService} from '@/apps/cmp-shell/src/app/core/services/menu-services/menu.service';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  OnDestroy,
  OnInit,
  inject
} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {TranslocoService} from '@ngneat/transloco';
import {
  ManifestService,
  NotificationService,
  NotificationTypeNavigateEnum,
  ProfileService,
  SignalREventEnum,
  SignalRService,
  ToastLevelEnum,
  ToastService
} from 'shared-lib';
import {buildRoutes} from './utils/routes';

@Component({
  selector: 'aru-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [RouterOutlet],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent implements OnInit, OnDestroy {
  private signalRService = inject(SignalRService);
  private notificationService = inject(NotificationService);
  private manifestService = inject(ManifestService);
  private toastService = inject(ToastService);
  private translocoService = inject(TranslocoService);
  private menuService = inject(MenuService);
  private profileService = inject(ProfileService);

  /* Shell */
  title = 'cmp-shell';

  async ngOnInit() {
    sessionStorage.setItem('aru-symbol-path', 'assets/symbols-webadmin.svg');

    const routes = buildRoutes(this.manifestService.getManifest());
    this.getWebPageInfo();
    this.signalRService.onEvent(
      SignalREventEnum.SendMessageToClient,
      (data: any) => {
        if (data) {
          this.notificationService.setUpdateNotification(true);

          if (data.params.showToast) {
            this.toastService.showToast(
              this.translocoService.translate(data.label),
              data.type ? data.type.toLowerCase() : ToastLevelEnum.Success,
              data.params.ghostButtonText
                ? this.translocoService.translate(data.params.ghostButtonText)
                : '',
              data.params.ghostButtonHref
                ? this.getNavigatePath(data.params.ghostButtonHref)
                : ''
            );
          }
        }
      }
    );
  }

  getNavigatePath(url: any) {
    let path = '';
    switch (url.type) {
      case NotificationTypeNavigateEnum.ExportLog:
        path = `auditing`;
        break;
    }
    return path;
  }

  ngOnDestroy() {
    this.signalRService.offEvent(SignalREventEnum.SendMessageToClient);
    this.signalRService.disconnect();
  }

  getWebPageInfo() {
    this.menuService.getWebPageInfo().subscribe({
      next: (res: any) => {
        this.profileService.setWebPageInfo(res);
      },
      error: (err: any) => {}
    });
  }
}
