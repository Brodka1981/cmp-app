import {NgClass} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  Input,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {SelectionType} from '@swimlane/ngx-datatable';
import {Subscription} from 'rxjs';
import {
  ActionsEnum,
  CustomModalComponent,
  FiltersTableComponent,
  ListItem,
  PageModel,
  TableMasterComponent,
  TableService,
  modalExcelColumnOptions,
  modalExcelOptions
} from 'shared-lib';
import {AlertService} from '../../../core/services/alerts.service';
import {ActiveServices} from '../../../models/common.models';
import {Datasource, ResourceName} from '../../../models/observability.enum';
import {MetricConfig} from '../../observability/resource-container/manage-resources/model/model';
@Component({
  selector: 'aru-observability-received-alerts-list',
  templateUrl: './received-alerts-list.component.html',
  styleUrls: ['./received-alerts-list.component.scss'],
  imports: [TranslocoModule, TableMasterComponent, NgClass],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ReceivedAlertsListComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private readonly tableService = inject(TableService);
  private readonly router = inject(Router);
  private alertsService = inject(AlertService);
  private translocoService = inject(TranslocoService);

  @Input() tmpResourceTypology: string;
  dataSource: any;
  routeSubscription!: Subscription;
  fileName: string = '';

  parameters: any = [];
  opaData: any = [];
  templateTable: any;
  readTransloco = 'OBSERVABILITY_FILE';

  page = new PageModel();
  pageLimitOptions = [
    {value: 8, name: 8},
    {value: 15, name: 15},
    {value: 25, name: 25},
    {value: 50, name: 50}
  ];
  sizeValueInit = 8;

  @ViewChild('ReceivedAlertstFilterTable')
  private ReceivedAlertstFilterTable!: FiltersTableComponent;

  configTable: any;
  rows: any = [];
  rowsFormatted: any;
  columns: any = [];
  columnsTemp: any = [];
  SelectionType = SelectionType;
  resetFilter = false;
  selected: any[] = [];
  filterData = {
    sorts: [],
    filters: [{}],
    search: '',
    externalPaging: false,
    externalSorting: false
  };
  filterDataForFilter = {
    sorts: [],
    filters: [{Filter: 'filter', Values: ''}],
    search: '',
    externalPaging: false,
    externalSorting: false
  };
  filtersComponent: any;
  excelDownloadOptions = modalExcelOptions;
  excelDownloadColumnsOptions = modalExcelColumnOptions;

  rowsCheckboxSelected: any;
  dataMultipleAction: any;
  tempDataMultipleAction: any;
  rowsActionSelected: any;
  rowsMultipleActionSelected: any;

  configTemplateTable: any;
  languageSubscription!: Subscription;
  currentLang: any;

  showFilter: boolean = true;
  responseEvents: any;
  @ViewChild('deleteConfirmModal')
  private deleteConfirmModal!: CustomModalComponent;
  label: any;
  metricConfig: MetricConfig;
  serviceCategoryConfig: ListItem[];
  parametersTab: any;
  tableData: any = {};

  ngOnInit() {
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;
      this.fileName = this.dataSource.dataSource.toUpperCase();
    });
    if (this.tmpResourceTypology) {
      this.parametersTab = {
        serviceTypology: this.mapResourceTypology(this.tmpResourceTypology)
      };
      this.tableData = {
        tableTemplateId: 'received-alert-table-tab',
        verb: 'get',
        service: 'deployment',
        endpoint:
          '/web/templates/filters?id=received-alert-table-tab&api-version=1.0'
      };
    } else {
      this.tableData = {
        tableTemplateId: 'received-alert-table',
        verb: 'get',
        service: 'deployment',
        endpoint:
          '/web/templates/filters?id=received-alert-table&api-version=1.0'
      };
    }
  }

  handleTableActions(event: any) {
    if (
      event.more.key === 'detail' &&
      event.row.actions.find((item: any) => item.key == 'detail')
    ) {
      this.getAlertDetail(event.row);
    }
  }
  handleTableColumnActions(event: any) {
    if (event.more.key === 'eventName') {
      let u = `observability/monitoring/performance/alerts/alert-details/alertId/${event.row.eventId}`;
      const optionalLink = u;
      this.router.navigate([optionalLink]);
    } else if (event.more.key === 'serviceName') {
      let u = '';
      let navigationExtras = {};
      let tmp = this.alertsService.activeServices.find(
        (item: ActiveServices) =>
          item.resourceId ==
          (event.row.clusterTypology &&
          (event.row.clusterTypology == 'node' ||
            event.row.clusterTypology == 'nodePool')
            ? event.row.cluster
            : event.row.resourceId)
      );

      if (tmp) {
        switch (tmp.resourceTypology) {
          case ResourceName.CloudServer:
            u = `/provisioning/deployments/category/${tmp.resourceCategoryId}/typology/${tmp.resourceTypologyId}/deployment/${tmp.resourceId}`;
            navigationExtras = {
              queryParams: {
                typologies: 'Computing',
                nameTypology:
                  'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.CLOUD_SERVER'
              }
            };
            break;

          case ResourceName.Volume:
            u = `/provisioning/deployments/category/${tmp.resourceCategoryId}/typology/blockStorage/deployment/ITBG-Bergamo/typology-child/${tmp.resourceTypologyId}/deployment-child/${tmp.resourceId}`;
            navigationExtras = {
              queryParams: {
                typologies: tmp.resourceCategory,
                deploymentName:
                  'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.STORAGE',
                typologyParent: 'blockStorage',
                deploymentParentId: 'ITBG-Bergamo'
              }
            };
            break;

          case ResourceName.vpnTunnel:
            u = `/provisioning/deployments/category/${tmp.resourceCategoryId}/typology/${tmp.resourceParentTypologyId}/deployment/${tmp.resourceParentId}/typology-child/${tmp.resourceTypologyId}/deployment-child/${tmp.resourceId}`;
            break;

          case ResourceName.vpc:
            u = `/provisioning/deployments/category/${tmp.resourceCategoryId}/typology/${tmp.resourceTypologyId}/deployment/${tmp.resourceId}`;
            navigationExtras = {
              queryParams: {
                typologies: tmp.resourceCategory,
                deploymentName:
                  'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.VPC'
              }
            };
            break;

          default:
            u = `/provisioning/deployments/category/${tmp.resourceCategoryId}/typology/${tmp.resourceTypologyId}/deployment/${tmp.resourceId}`;
            navigationExtras = {
              queryParams: {
                typologies: 'Container',
                nameTypology:
                  'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.K8S'
              }
            };
            break;
        }
      }

      this.router.navigate([u], navigationExtras);
    }
  }

  mapResourceTypology(typology: string) {
    let tmpType = '';
    switch (typology) {
      case 'Cluster Kubernetes':
        tmpType = 'observability';
        break;
      case 'Virtual Private Cloud (VMware)':
        tmpType = 'vpc';
        break;
      case 'Cloud PRO VMware':
        tmpType = 'cloud';
        break;
      case 'Cloud Server':
        tmpType = 'computing';
        break;
      case ResourceName.vpnTunnel:
        tmpType = Datasource.vpnTunnels;
        break;
    }
    return tmpType;
  }

  handleChangeMultipleAction(event: any) {
    this.rowsMultipleActionSelected =
      this.configTemplateTable.multipleActions.find(
        (obj: any) => obj.key === event
      );
    switch (event) {
      case ActionsEnum.Xls:
        //this.downloadExcelMultipleActions = !this.downloadExcelMultipleActions;
        break;
      case ActionsEnum.Delete:
        //this.openModalMultipleDelete();
        break;
    }
  }

  getAlertDetail(row: any) {
    /*     const id = this.rowsActionSelected.row.id;
    let createdAlertParent = this.alertsService.createdResponse ? this.alertsService.createdResponse.find((item: Alert) => item.id == this.rowsActionSelected.row.eventId) : null;
    if (createdAlertParent) {
      this.alertsService.selectedAlert = createdAlertParent;
      localStorage.setItem('created-alert', JSON.stringify(createdAlertParent));
    }
    this.alertsService.receivedSelectedAlert = this.rowsActionSelected.row;
    localStorage.setItem('received-alert', JSON.stringify(this.rowsActionSelected.row));
    localStorage.setItem('tmpResourceTypology', this.tmpResourceTypology);

    this.router.navigate(['received-alert-details', id], {
      state: {
        rows: this.rowsActionSelected.row,
        tmpResourceTypology: this.tmpResourceTypology
      },
      relativeTo: this.route
    }); */

    const id = row.id;
    this.alertsService.receivedSelectedAlert = row;

    this.router.navigate(['received-alert-details', id], {
      state: {
        rows: this.alertsService.receivedSelectedAlert,
        tmpResourceTypology: this.tmpResourceTypology
      },
      relativeTo: this.route
    });

    this.tmpResourceTypology = this.alertsService.alertTypology;
  }

  openDeleteModal() {
    this.deleteConfirmModal.open();
  }

  // handleActionMore({more, row}: any) {
  //   this.rowsActionSelected = {more, row};
  //   if (more.key === 'detail') {
  //     this.getAlertDetail();
  //   }
  // }

  handleColumnAction(obj: any) {
    if (obj.column.key === 'eventName' && obj.row.optionalLink) {
      let u = `observability/monitoring/performancealerts/alert-details/alertId/${obj.row.eventId}`;
      const optionalLink = u;
      this.router.navigate([optionalLink]);
    }
    if (obj.column.key === 'serviceName' && obj.row.optionalLink) {
      let u = '';
      let navigationExtras = {};
      let tmp = this.alertsService.activeServices.find(
        (item: ActiveServices) => item.resourceId == obj.row.resourceId
      );

      if (tmp) {
        u = `/provisioning/deployments/category/${tmp.resourceCategoryId}/typology/${tmp.resourceTypologyId}/deployment/${tmp.resourceId}`;
        tmp.resourceTypology == ResourceName.CloudServer
          ? (navigationExtras = {
              queryParams: {
                typologies: 'Computing',
                nameTypology:
                  'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.CLOUD_SERVER'
              }
            })
          : (navigationExtras = {
              queryParams: {
                typologies: 'Container',
                nameTypology:
                  'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.K8S'
              }
            });
      }
      this.router.navigate([u], navigationExtras);
    }
  }

  filterMultipleOptions(multipleActions: any) {
    return multipleActions?.filter((o: any) => o.key !== ActionsEnum.Xls);
  }

  handleDownloadExcel($event: any) {}

  handleRefreshFilterSearch(obj: any) {
    this.filterData.search = obj;
  }

  handleFilterColumns(obj: any) {
    this.columns = obj.new.filter((item: any) => item.show.value);
    this.columnsTemp = obj.temp;
  }
}
