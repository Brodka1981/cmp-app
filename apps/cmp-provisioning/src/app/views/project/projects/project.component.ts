import {ActionsViewEnumProject} from '@/apps/cmp-provisioning/src/app/core/enums/actions-view.enum';
import {ProvisioningNavigationService} from '@/apps/cmp-provisioning/src/app/core/services/provisioning-navigation/provisioning-navigation.service';
import {Component, inject} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {
  Configuration,
  GoogleTagManagerService,
  GtmEvent,
  GtmType,
  GtmView,
  SharedLibModule
} from 'shared-lib';
import {ProjectPageEnum} from '../../../core/enums/provisioning-pages.enum';
import {ProjectListComponent} from './project-list/project-list.component';

@Component({
  selector: 'aru-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.scss'],
  imports: [TranslocoModule, SharedLibModule, ProjectListComponent]
})
export class ProjectComponent {
  private router = inject(Router);
  private navigationSevice = inject(ProvisioningNavigationService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  state: any;
  projectIdOnCreation = '';
  projectNotification: any;
  notifications: any[] = [];
  actionsView = [];
  btnProjectsActions: any;

  constructor() {
    this.googleTagManagerService.pageView(GtmView.Projects);
  }

  createProject() {
    const path = this.navigationSevice.getProjectPagePath(
      ProjectPageEnum.Create
    );
    const link_url = `${Configuration.host}/#/${path}`;
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.CtaClick,
      link_text: 'PROVISIONING_FILE.PROJECT.BTN.CREATE' || `create_project`,
      link_url,
      type: GtmType.Table,
      name: '',
      index: ''
    });
    this.router.navigate([path]);
  }

  getProjectNotification(event: any): void {
    this.projectNotification = event;
  }

  handleActionsView(event: any) {
    this.actionsView = event;
    this.btnProjectsActions =
      this.actionsView.find(
        (res: any) => res.key === ActionsViewEnumProject.Create
      ) || {};
  }
}
