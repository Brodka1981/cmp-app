import {Component, inject} from '@angular/core';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {
  ActionsEnum,
  Configuration,
} from 'shared-lib';

import {SharedLibModule} from 'shared-lib';
import { Urls } from '../../core/services/urls';

const TABLE_ID = 'report';
const TABLE_NAME = 'report';

@Component({
  selector: 'aru-observability-observability-list',
  templateUrl: './availability.component.html',
  styleUrls: ['./availability.component.scss'],
  imports: [TranslocoModule, SharedLibModule]
})
export class AvailabilityComponent {

  readTransloco = 'OBSERVABILITY_FILE';


  tableData: any = {};

  constructor() {
    this.tableData = {
      tableTemplateId: 'report',
      verb: 'get',
      service: 'deployment',
      endpoint: '/web/templates/filters?id=report&api-version=1.0'
    };
  }

  ngOnInit() {}

  handleActionMore(event:any){
    if(event?.more?.key){
      switch (event?.more?.key) {
        case ActionsEnum.DownloadFile:
          let url = new URL(`${Configuration.host + Urls().MONITORING_SERVICE.downloadReport(event.row.key)}?api-version=1.0`)
           try {
            window.open(url);
          } catch (e) {
            console.log('Error download File:', e);
          }
          break;
      }
    } 
  }
}
