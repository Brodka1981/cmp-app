import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {Component, OnInit, OnDestroy, inject} from '@angular/core';
import {SignalREventEnum, SignalRService} from 'shared-lib';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'aru-cmp-provisioning-entry',
    template: `<div class="remote-entry">
    <router-outlet></router-outlet>
  </div>`,
    imports: [RouterOutlet]
})
export class ProvisioningComponent implements OnInit, OnDestroy {
  private signalRService = inject(SignalRService);
  private deploymentService = inject(DeploymentService);

  private _callback : (data:any)=>void;

  ngOnInit() {
    this._callback = (data: any) => {
      if (data) {
        this.deploymentService.setStatusDeploymentSubject(data);
      }
    }

    this.signalRService.onEvent(
      SignalREventEnum.DeploymentstatusChanged,
      this._callback
    );
  }

  ngOnDestroy(): void {
    this.signalRService.offEvent(SignalREventEnum.DeploymentstatusChanged,this._callback);
  }

}
