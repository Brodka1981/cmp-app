import {Component, OnInit, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {
  AlertComponent,
  Configuration,
  GoogleTagManagerService,
  GtmView,
  KnowledgeBaseService,
  TableMasterComponent
} from 'shared-lib';
import {ExportService} from '../core/services/export-service';
import {MfeData} from '../views/resource-container/resource-container/model/mfeDataType';
import {TemplateDataSection} from './templateDataSection.enum';
@Component({
  selector: 'aru-cmp-auditing',
  templateUrl: './auditing.component.html',
  imports: [TranslocoModule, AlertComponent, TableMasterComponent]
})
export class AuditingComponent implements OnInit {
  private googleTagManagerService = inject(GoogleTagManagerService);
  private kbService = inject(KnowledgeBaseService);
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private exportService = inject(ExportService);

  data: MfeData;
  creditManagementLink: string = '';
  tableDataTab: any = {};

  parameters: any = {};

  constructor() {
    this.googleTagManagerService.pageView(GtmView.Auditing);
  }

  ngOnInit() {
    this.creditManagementLink = this.kbService.getKBLinkByID(
      'KB_LinkAuditing' +
        this.data.dataSection[0].toUpperCase() +
        this.data.dataSection.substring(1, this.data.dataSection.length)
    );

    if (this.data.dataSection) {
      const date = new Date();
      const offset = date.getTimezoneOffset();
      const timeZone = offset / -60;
      this.parameters = {
        typology: this.data.dataSection,
        resourceId:
          this.data.dataSection == 'projects'
            ? (this.activatedRoute.snapshot.paramMap.get('id') as string) ?? '*'
            : this.data.deploymentId,
        timezone: timeZone
      };
      if (this.data.dataSection != TemplateDataSection.BlockStorage)
        this.tableDataTab = {
          verb: 'get',
          tableTemplateId: 'auditingTableTab',
          service: 'deployment',
          endpoint: '/web/templates/filters?id=auditingTableTab&api-version=1.0'
        };
      else
        this.tableDataTab = {
          verb: 'get',
          tableTemplateId: 'auditingTableTabBlockStorage',
          service: 'deployment',
          endpoint:
            '/web/templates/filters?id=auditingTableTabBlockStorage&api-version=1.0'
        };
    }
  }

  gotoDetail(event: any) {
    let tmpQueryParam;
    this.activatedRoute.queryParams.subscribe((param) => {
      tmpQueryParam = param;
    });
    this.exportService.logDetail = event.row;
    this.router.navigate(['resource/' + event.row.event.id], {
      queryParams: tmpQueryParam,
      //state: {resource: event.row},
      relativeTo: this.activatedRoute
    });
  }

  goToResource(event: any) {
    if (
      event.more.key === 'properties.cloud.resourceName' &&
      event.row.actions.find((item: any) => item.key == 'resourceDetail')
    ) {
      const categoryId = event.row.categoryId;
      const typology = event.row.typologyId;
      const deploymentId = event.row.properties.cloud.resourceId;
      const location = event.row.region.name;
      const resourceCategory = event.row.properties.cloud.resourceCategory;
      const parentId = ''; //*** TODO */
      const typologyParentId = ''; //*** TODO */
      const nameTypology = event.row.title
        ? '&nameTypology=PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.' +
          event.row.title.split('.')[event.row.title.split('.').length - 1]
        : '';

      let url;
      if (typology == 'volume')
        url = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/blockStorage/deployment/${location}/typology-child/${typology}/deployment-child/${deploymentId}?typologies=Storage&deploymentName=PROVISIONING_FILE.PROVISIONING.MANAGE.STORAGE.BLOCK_STORAGE.DETAIL.TITLE&typologyParent=blockStorage&deploymentParentId=${location}`;
      else if (parentId) {
        url = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/${typologyParentId}/deployment/${parentId}/typology-child/${typology}/deployment-child/${deploymentId}?typologies=${resourceCategory}${nameTypology}`;
      } else {
        url = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/${typology}/deployment/${deploymentId}?typologies=${resourceCategory}${nameTypology}`;
      }

      event.row.optionalLink = url;
      window.location.href = event.row.optionalLink;
    }
  }
}
