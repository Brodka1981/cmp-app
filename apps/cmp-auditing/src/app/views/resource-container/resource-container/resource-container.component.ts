import {NgClass} from '@angular/common';
import {Component, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {Configuration, TableMasterComponent} from 'shared-lib';
import {ExportService} from '../../../core/services/export-service';
import {OperationsEnum} from './enum/operationsTab.enum';
import {ExportLogComponent} from './export-log/export-log.component';
import {
  configGeneralSystem,
  configGeneralUser
} from './resource-list/model/config-table.model';

@Component({
  selector: 'aru-auditing-resource-container',
  templateUrl: './resource-container.component.html',
  styleUrls: ['./resource-container.component.scss'],
  imports: [TranslocoModule, NgClass, TableMasterComponent, ExportLogComponent]
})
export class ResourceContainerComponent {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private exportService = inject(ExportService);

  constructor() {
    const date = new Date();
    const offset = date.getTimezoneOffset();
    const timeZone = offset / -60;
    this.parameters = {
      timezone: timeZone
    };
  }
  public tabSelected: OperationsEnum = OperationsEnum.User;

  configSystem: any = configGeneralSystem;
  configUser: any = configGeneralUser;
  tableDataUser: any = {
    tableTemplateId: 'auditingGeneralUser',
    verb: 'get',
    service: 'deployment',
    endpoint: '/web/templates/filters?id=auditingGeneralUser&api-version=1.0'
  };
  tableDataSystem: any = {
    tableTemplateId: 'auditingGeneralSystem',
    verb: 'get',
    service: 'deployment',
    endpoint: '/web/templates/filters?id=auditingGeneralSystem&api-version=1.0'
  };
  offset = new Date().getTimezoneOffset();
  timeZone = this.offset / -60;
  parameters: any = {};

  tabChange(event: any) {
    switch (event) {
      case OperationsEnum.User:
        this.tabSelected = OperationsEnum.User;
        break;
      case OperationsEnum.System:
        this.tabSelected = OperationsEnum.System;
        break;
      case OperationsEnum.Push:
        this.tabSelected = OperationsEnum.Push;
        break;
      default:
        break;
    }
  }

  goToResource(event: any) {
    console.log(event);
    if (
      event.more.key === 'properties.cloud.resourceName' &&
      event.row.actions.find((item: any) => item.key == 'resourceDetail')
    ) {
      const parentcategoryId = event.row.categoryId;
      const parentId = event.row.parentId;
      const parentTypology = event.row.parentTypology == 'vpcs'? 'vpc': event.row.parentTypology;
      const parentName = event.row.parentName;
      const categoryId = event.row.categoryId;
      const typology = event.row.typologyId;
      const deploymentId = event.row.properties.cloud.resourceId;
      const location = event.row.region.name;
      const resourceCategory = event.row.properties.cloud.resourceCategory;
      let nameTypology = event.row.title
        ? '&nameTypology=PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.' +
          event.row.title.split('.')[event.row.title.split('.').length - 1]
        : '';

      let u;
      if(parentId && parentcategoryId){
        nameTypology = 'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.' + parentTypology.toUpperCase();
        if (resourceCategory == 'Storage')
          u = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/blockStorage/deployment/${location}/typology-child/${typology}/deployment-child/${deploymentId}?typologies=Storage&deploymentName=PROVISIONING_FILE.PROVISIONING.MANAGE.STORAGE.BLOCK_STORAGE.DETAIL.TITLE&typologyParent=blockStorage&deploymentParentId=${location}`;
        else
          u = `${Configuration.host}/#/provisioning/deployments/category/${parentcategoryId}/typology/${parentTypology}/deployment/${parentId}/typology-child/${typology}/deployment-child/${deploymentId}?typologies=${resourceCategory}&nameTypology=${nameTypology}&deploymentName=${parentName}&deploymentRootId=${parentcategoryId}&typologyParent=${parentTypology}&deploymentParentId=${parentId}`
      }else if (resourceCategory == 'Storage')
        u = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/blockStorage/deployment/${location}/typology-child/${typology}/deployment-child/${deploymentId}?typologies=Storage&deploymentName=PROVISIONING_FILE.PROVISIONING.MANAGE.STORAGE.BLOCK_STORAGE.DETAIL.TITLE&typologyParent=blockStorage&deploymentParentId=${location}`;
      else
        u = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/${typology}/deployment/${deploymentId}?typologies=${resourceCategory}${nameTypology}`;
      event.row.optionalLink = u;
      window.location.href = event.row.optionalLink;
    }
  }

  gotoDetail(event: any) {
    this.exportService.logDetail = event.row;
    this.router.navigate(['resource/' + event.row.event.id], {
      //state: {resource: event.row},
      relativeTo: this.activatedRoute
    });
  }

  protected readonly OperationsEnum = OperationsEnum;
}
