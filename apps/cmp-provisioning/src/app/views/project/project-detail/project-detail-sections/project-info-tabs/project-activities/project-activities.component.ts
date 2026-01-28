import {
  Component,
  Input,
  OnInit,
  ViewChild,
  ViewContainerRef,
  inject
} from '@angular/core';
import {loadRemoteModule} from '@angular-architects/module-federation';
import {ManifestService} from 'shared-lib';

@Component({
    selector: 'aru-project-activities',
    templateUrl: './project-activities.component.html',
    styleUrls: ['./project-activities.component.scss']
})
export class ProjectActivitiesComponent implements OnInit {
  private manifestService = inject(ManifestService);

  @Input() projectDetail: any;
  @ViewChild('containerActivity', {read: ViewContainerRef})
  viewContainer!: ViewContainerRef;

  ngOnInit() {
    this.loadMicroFe();
  }

  async loadMicroFe(): Promise<void> {
    const manifest = this.manifestService.getManifest();
    const cmpAuditing = manifest['cmpAuditing'];
    const m = await loadRemoteModule({
      type: 'module',
      remoteEntry: cmpAuditing.remoteEntry,
      exposedModule: './Component'
    });
    const ref = this.viewContainer.createComponent(m.AuditingComponent);
    let compInstance: any = ref.instance;
    compInstance.data = {
      dataSection: 'projects',
      deploymentId: this.projectDetail.id
    };
    // @ts-ignore
    //compInstance.ngOnInit()
  }
}
