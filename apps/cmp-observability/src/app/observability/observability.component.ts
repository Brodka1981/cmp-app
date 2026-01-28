import {Component, Input, OnInit, inject} from '@angular/core';
import {MfeData} from '../models/mfeDataType';
import {VPCData} from '../views/observability/resource-container/manage-resources/model/model';
import {GoogleTagManagerService, GtmView} from 'shared-lib';
import { ManageResourcesComponent } from '../views/observability/resource-container/manage-resources/manage-resources.component';

@Component({
    selector: 'aru-cmp-observability',
    templateUrl: './observability.component.html',
    imports: [ManageResourcesComponent]
})
export class ObservabilityComponent implements OnInit {
  private googleTagManagerService = inject(GoogleTagManagerService);

  data: MfeData;
  elementSelected: VPCData;
  ngOnInit(): void {
    this.elementSelected = {
      name: this.data.deploymentId,
      privateCloudOrganizationID: '',
      region: ''
    };
  }

  constructor() {
    this.googleTagManagerService.pageView(GtmView.Observability);
  }
}
