import {Data} from '@/apps/cmp-billing/src/app/mfeData';
import {Component, Input, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {SelectionType} from '@swimlane/ngx-datatable';
import * as moment from 'moment';
import {
  Configuration,
  FilterDataTable,
  PageModel,
  TableMasterComponent
} from 'shared-lib';
import {ChargeService} from '../../../../../core/services/charge-service/charge.service';
import {Charge} from '../../model/charge.model';
import {
  config,
  modalExcelColumnOptions,
  modalExcelOptions
} from './model/config-table.model';

@Component({
  selector: 'aru-billing-charge-detail-list',
  templateUrl: './charge-detail-list.component.html',
  styleUrls: ['./charge-detail-list.component.scss'],
  imports: [TranslocoModule, TableMasterComponent]
})
export class ChargeDetailListComponent {
  private readonly chargeService = inject(ChargeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  @Input() charge!: Charge;
  @Input() data: Data;

  timezone: number = 0;
  page = new PageModel();
  pageLimitOptions = [
    {value: 8, name: 8},
    {value: 15, name: 15},
    {value: 25, name: 25},
    {value: 50, name: 50}
  ];
  sizeValueInit = 8;

  configTable: any;
  rows: any = [];
  rowsFormatted: any;
  columns: any = [];
  columnsTemp: any = [];
  SelectionType = SelectionType;
  resetFilter = false;
  selected: any[] = [];
  filterData = new FilterDataTable();
  filtersComponent: any;
  excelDownloadOptions = modalExcelOptions;
  excelDownloadColumnsOptions = modalExcelColumnOptions;

  rowsCheckboxSelected: any;
  dataMultipleAction: any;
  tempDataMultipleAction: any;
  rowsActionSelected: any;
  rowsMultipleActionSelected: any;
  getUserChargesDetailSubscribe: any;

  readTransloco = 'BILLING_FILE';

  configTemplateTable: any;

  showFilter: boolean = true;
  tableData: any;
  parameters: any = {};
  repetitions: number = 2;

  constructor() {
    if (this.chargeService.selectedCharge) {
      this.charge = this.chargeService.selectedCharge;
      this.configTable = JSON.parse(JSON.stringify(config));
      this.parameters = {
        name: this.charge.resourceId,
        category: this.charge.category,
        dataCharge: moment(this.charge.chargeData).format().replace('+', '%2B')
        /* dataCharge: Array(this.repetitions).fill(
          moment(this.charge.chargeData).format().replace('+', '%2B')
        ) */
        //dataCharge: moment(this.charge.chargeData).format().replace('+', '%2B')
      };
      /* this.configTable.api.parameters.filters[0].Values.From = moment(
        this.charge.chargeData
      )
        .format()
        .replace('+', '%2B');
      this.configTable.api.parameters.filters[0].Values.To = moment(
        this.charge.chargeData
      )
        .format()
        .replace('+', '%2B'); */
    } else {
      let id = this.route.snapshot.params['id'];
      let chargeData = this.route.snapshot.params['chargeData'];
      let category = this.route.snapshot.params['category'];
      this.chargeService
        .getSingleCharges(id, chargeData, category)
        .subscribe((resp) => {
          if (resp) {
            this.charge = resp?.body;
            this.chargeService.selectedCharge = resp.body;
            this.configTable = JSON.parse(JSON.stringify(config));
            this.parameters = {
              name: this.charge.name,
              category: this.charge.category,
              dataCharge: moment(this.charge.chargeData)
                .format()
                .replace('+', '%2B')
              /* dataCharge: Array(this.repetitions).fill(
                moment(this.charge.chargeData).format().replace('+', '%2B')
              ) */

              /* dataCharge: moment(this.charge.chargeData)
                .format()
                .replace('+', '%2B') */
            };
            /* this.configTable.api.parameters.filters[0].Values.From = moment(
              this.charge.chargeData
            )
              .format()
              .replace('+', '%2B');
            this.configTable.api.parameters.filters[0].Values.To = moment(
              this.charge.chargeData
            )
              .format()
              .replace('+', '%2B'); */
          }
        });
    }
    this.tableData = {
      tableTemplateId: 'chargeDetail',
      verb: 'get',
      service: 'deployment',
      endpoint: '/web/templates/filters?id=chargeDetail&api-version=1.0'
    };
  }

  handleColumnAction(obj: any) {
    if (obj.column.key === 'name' && obj.row.optionalLink) {
      const categoryId = obj.row.categoryId;
      const tipology = obj.row.tipologyId;
      const resourceId = obj.row.resourceId;

      const u = `${Configuration.host}/#/provisioning/deployments/category/${categoryId}/typology/${tipology}/deployment/${resourceId}`;
      const optionalLink = u;
      localStorage.setItem('optionalLink', optionalLink);
      window.location.href = optionalLink;
    }
  }
}
