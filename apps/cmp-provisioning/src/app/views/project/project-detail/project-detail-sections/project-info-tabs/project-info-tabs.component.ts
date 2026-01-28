import {Component, Input} from '@angular/core';
import { TranslocoModule } from '@ngneat/transloco';
import { NgClass } from '@angular/common';
import { ProjectResourcesComponent } from './project-resources/project-resources.component';
import { ProjectActivitiesComponent } from './project-activities/project-activities.component';
import { ProjectConsumeComponent } from './project-consume/project-consume.component';

@Component({
    selector: 'aru-project-info-tabs',
    templateUrl: './project-info-tabs.component.html',
    styleUrls: ['./project-info-tabs.component.scss'],
    imports: [TranslocoModule, NgClass, ProjectResourcesComponent, ProjectActivitiesComponent, ProjectConsumeComponent]
})
export class ProjectInfoTabsComponent {
  @Input() projectDetail: any;

  activeTab = 'home';

  setActiveTab(tabId: string) {
    this.activeTab = tabId;
  }
}
