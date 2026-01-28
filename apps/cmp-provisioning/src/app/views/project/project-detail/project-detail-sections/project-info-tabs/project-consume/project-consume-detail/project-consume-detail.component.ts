import {Component, ViewChild, ViewContainerRef, inject} from '@angular/core';
import {ManifestService} from 'shared-lib';
import {loadRemoteModule} from '@angular-architects/module-federation';

@Component({
    selector: 'aru-project-consume-detail',
    templateUrl: './project-consume-detail.component.html',
    styleUrls: ['./project-consume-detail.component.scss']
})
export class ProjectConsumeDetailComponent {
  private manifestService = inject(ManifestService);

  @ViewChild('containerConsumeDetail', {read: ViewContainerRef})
  viewContainer!: ViewContainerRef;

  ngOnInit() {
    this.loadMicroFe();
  }

  async loadMicroFe(): Promise<void> {
    const manifest = this.manifestService.getManifest();
    const cmpBilling = manifest['cmpBilling'];
    const m = await loadRemoteModule({
      type: 'module',
      remoteEntry: cmpBilling.remoteEntry,
      exposedModule: './ComponentChargeDetail'
    });
    console.log(m);
    const ref = this.viewContainer.createComponent(
      m.ChargeDetailContainerComponent
    );
    let compInstance = ref.instance;
  }
}
