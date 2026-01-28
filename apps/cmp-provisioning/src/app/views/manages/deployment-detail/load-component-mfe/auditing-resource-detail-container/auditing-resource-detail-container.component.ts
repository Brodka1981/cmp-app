import {Component, ViewChild, ViewContainerRef, inject} from '@angular/core';
import {ManifestService} from 'shared-lib';
import {loadRemoteModule} from '@angular-architects/module-federation';

@Component({
  selector: 'aru-auditing-resource-detail-container',
  templateUrl: './auditing-resource-detail-container.component.html',
  styleUrls: ['./auditing-resource-detail-container.component.scss'],
  standalone: false
})
export class AuditingResourceDetailContainerComponent {
  private manifestService = inject(ManifestService);

  @ViewChild('containerAuditingResourceDetail', {read: ViewContainerRef})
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
    const ref = this.viewContainer.createComponent(
      m.ResourceDetailContainerComponent
    );
    let compInstance = ref.instance;
  }
}
