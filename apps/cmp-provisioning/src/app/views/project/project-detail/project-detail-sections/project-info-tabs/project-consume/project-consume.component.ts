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
    selector: 'aru-project-consume',
    templateUrl: './project-consume.component.html',
    styleUrls: ['./project-consume.component.scss']
})
export class ProjectConsumeComponent implements OnInit {
  private manifestService = inject(ManifestService);

  @Input() projectDetail: any;
  @ViewChild('containerConsume', {read: ViewContainerRef})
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
      exposedModule: './Component'
    });
    const ref = this.viewContainer.createComponent(m.BillingComponent);
    let compInstance: any = ref.instance;
    compInstance.data = {
      dataSection: 'projects',
      deploymentId: this.projectDetail.id,
      projectName: this.projectDetail.name
    };
    // @ts-ignore
    //compInstance.ngOnInit()
  }
}
