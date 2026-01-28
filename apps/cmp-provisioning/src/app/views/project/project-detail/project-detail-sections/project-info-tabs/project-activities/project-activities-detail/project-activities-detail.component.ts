import {Component, ViewChild, ViewContainerRef, inject} from '@angular/core';
import {ManifestService} from 'shared-lib';
import {loadRemoteModule} from '@angular-architects/module-federation';

@Component({
    selector: 'aru-project-activities-detail',
    templateUrl: './project-activities-detail.component.html',
    styleUrls: ['./project-activities-detail.component.scss']
})
export class ProjectActivitiesDetailComponent {
  private manifestService = inject(ManifestService);

  @ViewChild('containerActivitiesDetail', {read: ViewContainerRef})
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
      exposedModule: './ComponentChargeDetail'
    });
    console.log(m);
    const ref = this.viewContainer.createComponent(
      m.ResourceDetailContainerComponent
    );
    let compInstance = ref.instance;
  }
}
