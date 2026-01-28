import {Component, Input} from '@angular/core';
import {ObservabilityEnum} from './enum/observability.enum';
import {SectionName, VPCData} from './manage-resources/model/model';
import { TranslocoModule } from '@ngneat/transloco';
import { ManageResourcesComponent } from './manage-resources/manage-resources.component';
import { AlertsComponent } from '../../alerts/alerts.component';

@Component({
    selector: 'aru-observability-resource-container',
    templateUrl: './resource-container.component.html',
    styleUrls: ['./resource-container.component.scss'],
    imports: [TranslocoModule, ManageResourcesComponent, AlertsComponent]
})
export class ResourceContainerComponent {
  public tabSelected: ObservabilityEnum = ObservabilityEnum.Res;
  @Input() dataSource: SectionName;
  @Input() vpcSelected!: VPCData;
  @Input() tmpResourceTypology: string;
  filterData: any;
  fileName: string = '';

  ngOnInit() {
    this.fileName = this.dataSource.toUpperCase();
  }

  tabChange(event: any) {
    switch (event) {
      case ObservabilityEnum.Res:
        this.tabSelected = ObservabilityEnum.Res;
        break;
      case ObservabilityEnum.Alert:
        this.tabSelected = ObservabilityEnum.Alert;
        break;
      default:
        break;
    }
  }
}
