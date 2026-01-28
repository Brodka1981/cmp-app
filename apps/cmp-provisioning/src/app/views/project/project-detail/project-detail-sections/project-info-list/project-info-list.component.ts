import {ProjectService} from '@/apps/cmp-provisioning/src/app/core/services/project-service/project.service';
import {Component, Input, OnInit, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';
import {LocalizedDate} from '../../../../../core/pipe/localized_date.pipe';
@Component({
  selector: 'aru-project-info-list',
  templateUrl: './project-info-list.component.html',
  styleUrls: ['./project-info-list.component.scss'],
  imports: [TranslocoModule, SharedLibModule, LocalizedDate]
})
export class ProjectInfoListComponent implements OnInit {
  private projectService = inject(ProjectService);

  @Input() projectDetail: any;
  deploymentLength = 0;

  ngOnInit(): void {
    this.projectService.DeploymentLength.subscribe((data) => {
      this.deploymentLength = data;
    });
  }
}
