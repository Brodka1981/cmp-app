import {Component} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {Configuration, TableMasterComponent} from 'shared-lib';
import {ServicesTabEnum} from './enum/servicesTab.enum';
import {config, configAll} from './model/config-table.model';
import {NgClass} from '@angular/common';

@Component({
  selector: 'aru-billing-resource-container',
  templateUrl: './resource-container.component.html',
  styleUrls: ['./resource-container.component.scss'],
  imports: [TranslocoModule, TableMasterComponent, NgClass]
})
export class ResourceContainerComponent {
  protected readonly ServicesTabEnum = ServicesTabEnum;
  public tabSelected: string = ServicesTabEnum.Services;
  config: any = config;
  configAllService: any = configAll;
  //tableData = {tableTemplateId: ServicesTabEnum.Services};
  tableData = {
    tableTemplateId: ServicesTabEnum.Services,
    verb: 'get',
    service: 'deployment',
    endpoint: '/web/templates/filters?id=services&api-version=1.0'
  };
  tableDataAll = {
    tableTemplateId: ServicesTabEnum.ServicesAll,
    verb: 'get',
    service: 'deployment',
    endpoint: '/web/templates/filters?id=servicesAll&api-version=1.0'
  };
  readTransloco = 'BILLING_FILE';

  tabChange(tab: ServicesTabEnum) {
    this.tabSelected = tab;
  }

  handleTableColumnActions(event: any) {
    console.log(event);
    if (
      event.more.key === 'name' &&
      event.row.actions.find((item: any) => item.key == 'resourceDetail')
    ) {
      const parentcategoryId = event.row.categoryId;
      const parentId = event.row.parentId;
      const parentTypology = event.row.parentTypology == 'vpcs'? 'vpc': event.row.parentTypology;
      const parentName = event.row.parentName;
      const categoryId = event.row.categoryId;
      const category = event.row.category;
      const typology = event.row.typologyId;
      const deploymentId = event.row.deploymentId;
      const location = event.row.location;
      let nameTypology = event.row.title
        ? '&nameTypology=PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.' +
          event.row.title.split('.')[event.row.title.split('.').length - 1]
        : '';

       let u;
      if(parentId && parentcategoryId){
        nameTypology = 'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.' + parentTypology.toUpperCase();
        if (category == 'Storage')
          u = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/blockStorage/deployment/${location}/typology-child/${typology}/deployment-child/${deploymentId}?typologies=Storage&deploymentName=PROVISIONING_FILE.PROVISIONING.MANAGE.STORAGE.BLOCK_STORAGE.DETAIL.TITLE&typologyParent=blockStorage&deploymentParentId=${location}`;
        else
          u = `${Configuration.host}/#/provisioning/deployments/category/${parentcategoryId}/typology/${parentTypology}/deployment/${parentId}/typology-child/${typology}/deployment-child/${deploymentId}?typologies=${category}&nameTypology=${nameTypology}&deploymentName=${parentName}&deploymentRootId=${parentcategoryId}&typologyParent=${parentTypology}&deploymentParentId=${parentId}`
      }else if (category == 'Storage')
        u = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/blockStorage/deployment/${location}/typology-child/${typology}/deployment-child/${deploymentId}?typologies=Storage&deploymentName=PROVISIONING_FILE.PROVISIONING.MANAGE.STORAGE.BLOCK_STORAGE.DETAIL.TITLE&typologyParent=blockStorage&deploymentParentId=${location}`;
      else
        u = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/${typology}/deployment/${deploymentId}?typologies=${category}${nameTypology}`;
      event.row.optionalLink = u;
      window.location.href = event.row.optionalLink;
    }
  }
}
