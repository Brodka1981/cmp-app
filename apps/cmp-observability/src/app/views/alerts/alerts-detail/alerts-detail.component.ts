import {Location, NgClass} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectorRef,
  Component,
  ViewChild,
  inject
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {SelectionType} from '@swimlane/ngx-datatable';
import * as moment from 'moment';
import {Subscription, catchError, tap, throwError} from 'rxjs';
import {
  ActionsEnum,
  BreadcrumbItem,
  BreadcrumbService,
  ButtonComponent,
  CardComponent,
  ChartDataWithLabel,
  ChartDataWrapper,
  Chip,
  CmpChartCardExtendedComponent,
  CmpChartConfiguration,
  CmpInputCheckboxComponent,
  CustomModalComponent,
  CustomModalComponent as CustomModalComponent_1,
  DateFormatterPipe,
  EventBusService,
  Filter,
  FiltersTableComponent,
  Metric,
  MetricResponse,
  MetricType,
  PageModel,
  SectionHeaderComponent,
  TableMasterComponent,
  TableService,
  ToastLevelEnum,
  ToastService,
  modalExcelColumnOptions,
  modalExcelOptions
} from 'shared-lib';
import {AlertService} from '../../../core/services/alerts.service';
import {ObservabilityService} from '../../../core/services/observability.service';
import {AlertResponse} from '../../../models/alert.model';
import {ActiveServices} from '../../../models/common.models';
import {
  breadcrumbResourceData,
  chartCard,
  queryParams
} from '../../../models/const/const';
import {Datasource, ResourceName} from '../../../models/observability.enum';
import {config} from './models/alerts-detail.model';

@Component({
  selector: 'aru-observability-alerts-detail',
  templateUrl: './alerts-detail.component.html',
  styleUrls: ['./alerts-detail.component.scss'],
  imports: [
    TranslocoModule,
    SectionHeaderComponent,
    RxReactiveFormsModule,
    FormsModule,
    ReactiveFormsModule,
    CmpInputCheckboxComponent,
    CustomModalComponent_1,
    ButtonComponent,
    CardComponent,
    CmpChartCardExtendedComponent,
    TableMasterComponent,
    NgClass,
    DateFormatterPipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AlertsDetailComponent {
  private route = inject(ActivatedRoute);
  private breadcrumbService = inject(BreadcrumbService);
  private translocoService = inject(TranslocoService);
  alertService = inject(AlertService);
  private observabilityService = inject(ObservabilityService);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private readonly tableService = inject(TableService);
  private location = inject(Location);
  private cd = inject(ChangeDetectorRef);
  private toastService = inject(ToastService);
  private eventBusService = inject(EventBusService);

  breadcrumbItems: BreadcrumbItem[] = [];
  dataSource: any;
  routeSubscription!: Subscription;
  fileName: string = '';
  parameters: any = [];
  opaData: any = [];
  templateTable: any;
  fieldset: {deploymentId: string; layout: string; tableTemplateId: string};
  readTransloco = 'OBSERVABILITY_FILE';
  cardHeight: string = '--aru-card-min-height: 300px;';
  queryParams = queryParams;
  chartConfig: CmpChartConfiguration = new CmpChartConfiguration();
  protected readonly chartCard = chartCard;
  chartDataWrapper: ChartDataWrapper;
  metrics: Metric[] = [];
  metricOpsions: string = '';
  metricType: MetricType;
  resourceType: string = '';
  response: any = [];
  timezone = -(new Date().getTimezoneOffset() / 60);
  metric: string = '';
  mappedResponse: Metric[] = [];
  toggleForm!: FormGroup;
  disablePage: boolean = true;

  page = new PageModel();
  pageLimitOptions = [
    {value: 8, name: 8},
    {value: 15, name: 15},
    {value: 25, name: 25},
    {value: 50, name: 50}
  ];
  sizeValueInit = 8;

  @ViewChild('CreatedAlertstFilterTable')
  private CreatedAlertstFilterTable!: FiltersTableComponent;

  configTable: any = config;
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
  alert: AlertResponse;
  chips: Chip[];
  startDate: any;
  endDate: any;

  @ViewChild('deleteConfirmModal')
  private deleteConfirmModal!: CustomModalComponent;

  contentStart: {
    symbol: 'arrow-right';
    color: 'neutral';
  };
  label: string;
  tmpResourceTypology: string;
  subscription: Subscription[] = [];
  tableData: any = {};
  parametersTab: any = {};
  showTable: boolean = false;

  constructor() {
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;
      this.fileName = this.dataSource.dataSource.toUpperCase();
    });

    this.rowsCheckboxSelected = {};

    const state = this.router.getCurrentNavigation()?.extras.state;
    if (state && state['rows']) {
      this.alert = state['rows'];
      if (this.alert.lastReception)
        this.alert.lastReception = moment(this.alert.lastReception)
          .add(this.timezone, 'h')
          .format();
      if (this.alert.lastActivation)
        this.alert.lastActivation = moment(this.alert.lastActivation)
          .add(this.timezone, 'h')
          .format();
      if (this.alert.lastEdit)
        this.alert.lastEdit = moment(this.alert.lastEdit)
          .add(this.timezone, 'h')
          .format();
      this.tmpResourceTypology = state['tmpResourceTypology'] ?? null;
      this.parametersTab = {
        eventID: this.alert.id
      };
      this.showTable = true;
      this.disablePage = this.alert.request.deletionDate ? true : false;
    } else {
      if (this.dataSource) {
        this.tmpResourceTypology = this.reverseMapResourceTypology(
          this.dataSource.dataSource
        );
      }
      let id = this.route.snapshot.params['idAlert'];
      if (
        this.alertService.selectedAlert &&
        this.alertService.selectedAlert.request.resourceId == id
      ) {
        this.alert = this.alertService.selectedAlert;
        if (this.alert.lastReception)
          this.alert.lastReception = moment(this.alert.lastReception)
            .add(this.timezone, 'h')
            .format();
        if (this.alert.lastActivation)
          this.alert.lastActivation = moment(this.alert.lastActivation)
            .add(this.timezone, 'h')
            .format();
        if (this.alert.lastEdit)
          this.alert.lastEdit = moment(this.alert.lastEdit)
            .add(this.timezone, 'h')
            .format();
        this.parametersTab = {
          eventID: id
        };
        this.showTable = true;
        this.disablePage = this.alert.request.deletionDate ? true : false;
      } else {
        this.alertService
          .getAlertByID(id, this.alertService.projectId)
          .subscribe((resp) => {
            if (resp && resp.body && resp.body.id) {
              this.alert = resp?.body;
              if (this.alert.lastReception)
                this.alert.lastReception = moment(this.alert.lastReception)
                  .add(this.timezone, 'h')
                  .format();
              if (this.alert.lastActivation)
                this.alert.lastActivation = moment(this.alert.lastActivation)
                  .add(this.timezone, 'h')
                  .format();
              if (this.alert.lastEdit)
                this.alert.lastEdit = moment(this.alert.lastEdit)
                  .add(this.timezone, 'h')
                  .format();
              this.label = this.alertService
                .getMetricLabel(this.alert?.request)
                .filter((item) => item.value == this.alert.request.metric)[0]
                .label.replace('OBSERVABILITY_FILE.', '');
              this.alertService.selectedAlert = resp.body;
              if (this.toggleForm) {
                this.toggleForm
                  .get('active')
                  ?.setValue(
                    this.alert?.request?.state == 'ACTIVE' ? true : false
                  );
                this.toggleForm.get('active')?.updateValueAndValidity();
                this.resourceType =
                  this.alertService.selectedAlert?.request?.serviceTypology.toLowerCase() ||
                  '';
                this.cd.detectChanges();
              }
              this.parametersTab = {
                eventID: this.alert.id
              };
              this.showTable = true;
              this.disablePage = this.alert.request.deletionDate ? true : false;
              this.filterData.filters.push({
                Filter: 'eventId',
                Values: this.alert?.id
              });
              if (
                !this.alertService.activeServices ||
                !this.alertService.activeServices.length
              ) {
                let filters =
                  '&filter=services:eq("")&sort=' +
                  encodeURIComponent('[]') +
                  '&limit=50&offset=0';
                //let filters = 'filters=' + encodeURIComponent(JSON.stringify(tmp));
                //filters += '&sort=%5B%5D&limit=50&offset=0';
                this.alertService
                  .getAlerts(filters, this.alertService.projectId)
                  .subscribe((response) => {
                    this.alertService.activeServices =
                      response.body.ServicesResponse;
                    this.getReceivedAlerts(
                      {pageNumber: 0, size: 8},
                      this.filterData
                    );
                    this.getResourceMetrics();
                    this.getAlertsFilters();
                    this.cd.detectChanges();
                  });
              } else {
                this.getReceivedAlerts(
                  {pageNumber: 0, size: 8},
                  this.filterData
                );
                this.getResourceMetrics();
                this.getAlertsFilters();
                this.cd.detectChanges();
              }
            } else {
              this.router.navigate(['/not-available']);
            }
          });
      }
      //this.tmpResourceTypology = this.alertService.alertTypology;
      //localStorage.getItem('tmpResourceTypology') || '';
    }

    this.setBreadcrumb();

    this.toggleForm = this.fb.group({
      active: new FormControl(
        this.alert?.request?.state === 'ACTIVE' ? true : false,
        Validators.required
      )
    });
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
      let u = `/performance/alerts/alert-details/alertId/${event.row.eventId}`;
      const optionalLink = u;
      this.router.navigate([optionalLink]);
    }
    if (event.column.key === 'serviceName') {
      let u = '';
      let navigationExtras = {};
      let tmp = this.alertService.activeServices.find(
        (item: ActiveServices) => item.resourceId == event.row.resourceId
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

  setBreadcrumb() {
    if (this.tmpResourceTypology) {
      switch (this.tmpResourceTypology) {
        case 'Cluster Kubernetes':
          this.breadcrumbItems = [
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE`
              ),
              url: '/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.OBSERVABILITY.TITLE`
              ),
              url: '/performance/container',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
              ),
              url: '',
              queryParams: {},
              active: true
            }
          ];
          break;
        case 'Cloud Server':
          this.breadcrumbItems = [
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE`
              ),
              url: '/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.COMPUTING.TITLE`
              ),
              url: '/performance/computing',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
              ),
              url: '',
              queryParams: {},
              active: true
            }
          ];
          break;
        case 'Cloud PRO VMware':
          this.breadcrumbItems = [
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE`
              ),
              url: '/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.CLOUD.TITLE`
              ),
              url: '/performance/cloud-pro/cloud-pro',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
              ),
              url: '',
              queryParams: {},
              active: true
            }
          ];
          break;
        case 'Virtual Private Cloud (VMware)':
          let vpc = JSON.parse(localStorage.getItem('vpcData') as string);
          this.breadcrumbItems = [
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE`
              ),
              url: '/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.VPC.TITLE`
              ),
              url: '//performance/virtual-private-cloud',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                'OBSERVABILITY_FILE.RESOURCE_NAME',
                {vpcName: vpc.name}
              ),
              url:
                '/performance/virtual-private-cloud/vpcid/' +
                vpc.privateCloudOrganizationID +
                '/vpc/' +
                vpc.name,
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
              ),
              url: '',
              queryParams: {},
              active: true
            }
          ];
          break;
        default:
          this.breadcrumbItems = [
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE`
              ),
              url: '/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.${breadcrumbResourceData[
                  this.tmpResourceTypology
                ].toUpperCase()}.TITLE`
              ),
              url: `/performance/${
                breadcrumbResourceData[this.tmpResourceTypology]
              }`,
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
              ),
              url: '',
              queryParams: {},
              active: true
            }
          ];
          break;
      }
    } else {
      this.breadcrumbItems = [
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE`
          ),
          url: '/performance',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.ALERTS.TITLE`
          ),
          url: '/performance/alerts',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
          ),
          url: '',
          queryParams: {},
          active: true
        }
      ];
    }

    this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
  }

  ngOnInit() {
    this.tableData = {
      tableTemplateId: 'received-alert-detail-table',
      verb: 'get',
      service: 'deployment',
      endpoint:
        '/web/templates/filters?id=received-alert-detail-table&api-version=1.0'
    };
    this.subscription.push(
      this.eventBusService.legendClick.subscribe((legendItem: string) => {
        this.optionalLink(legendItem);
      })
    );
    let tmpLabel = this.alertService
      .getMetricLabel(this.alert?.request)
      .filter((item) => item.value == this.alert?.request?.metric)[0];
    this.label = tmpLabel
      ? tmpLabel.label.replace('OBSERVABILITY_FILE.', '')
      : '';

    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;
      this.fileName = this.dataSource.dataSource.toUpperCase();
    });

    //this.tableInit();
    if (this.alert && this.alertService.activeServices) {
      this.filterData.filters.push({Filter: 'eventId', Values: this.alert?.id});
      //this.getReceivedAlerts({pageNumber: 0, size: 8}, this.filterData);
      //this.getAlertsFilters();
      this.getResourceMetrics();
    }
  }

  getResourceMetrics() {
    if (this.dataSource.dataSource == Datasource.Observability) {
      this.chartCard.modalInfoText =
        'OBSERVABILITY_FILE.OBSERVABILITY.MODAL.INFO.';
    } else {
      this.chartCard.modalInfoText =
        'OBSERVABILITY_FILE.' +
        this.alert.request.serviceTypology.toUpperCase() +
        '.MODAL.INFO.';
    }
    let receptionDate = moment(this.alert.request?.lastReception);
    this.startDate = moment()
      .subtract(23, 'hour')
      .minute(0)
      .second(0)
      .utcOffset(this.timezone)
      .format();
    this.endDate = moment()
      .minute(0)
      .second(0)
      .utcOffset(this.timezone)
      .format();
    let group = this.queryParams.find((item: Filter) => item.field == 'group');
    if (group) {
      group.value =
        this.alert.request.clusterTypology &&
        this.alert.request.clusterTypology == 'node'
          ? 'N'
          : this.alert.request.clusterTypology &&
              this.alert.request.clusterTypology == 'nodePool'
            ? 'P'
            : 'C';
    } else {
      this.queryParams.push({
        field: 'group',
        value:
          this.alert.request.clusterTypology &&
          this.alert.request.clusterTypology == 'node'
            ? 'N'
            : this.alert.request.clusterTypology &&
                this.alert.request.clusterTypology == 'nodePool'
              ? 'P'
              : 'C'
      });
    }
    if (
      this.alert.request.clusterTypology &&
      this.alert.request.clusterTypology == 'nodePool'
    ) {
      //      ||
      //   this.alert.request.clusterTypology == 'node'
      // )
      let nodePoolName = this.queryParams.find(
        (item: Filter) => item.field == 'nodepool_name'
      );
      if (nodePoolName) {
        nodePoolName.value = this.alert.request.resourceName;
      } else {
        this.queryParams.push({
          field: 'nodepool_name',
          value: this.alert.request.resourceName
        });
      }
    }
    if (
      this.alert.request.clusterTypology &&
      this.alert.request.clusterTypology == 'node'
    ) {
      let nodePoolName = this.queryParams.find(
        (item: Filter) => item.field == 'node_name'
      );
      if (nodePoolName) {
        nodePoolName.value = this.alert.request.nodePool;
      } else {
        this.queryParams.push({
          field: 'nodepool_name',
          value: this.alert.request.nodePool
        });
      }
    }
    let startDateParam = this.queryParams.find(
      (item: Filter) => item.field == 'StartDate'
    );
    if (startDateParam) startDateParam.value = this.startDate;
    let endDateParam = this.queryParams.find(
      (item: Filter) => item.field == 'EndDate'
    );
    if (endDateParam) endDateParam.value = this.endDate;
    this.resourceType =
      this.alertService?.selectedAlert?.request?.serviceTypology.toLowerCase() ||
      '';
    if (
      this.alert.request.serviceTypology == Datasource.Observability ||
      this.alert.request.serviceTypology == Datasource.Computing
    )
      this.chartConfig = {
        ...new CmpChartConfiguration(),
        legendClickCallback(legendItems, eventBusService) {
          eventBusService.legendClick.next(legendItems.text);
          //window.open(legendItems.text + '', '_blank')
        }
      };
    this.chartConfig.sliderInterval = true;
    this.chartConfig.intervalRange = {from: this.startDate, to: this.endDate};
    this.chartConfig.intervalButtons = 'D';
    let tmp =
      this.alertService?.selectedAlert?.request?.serviceTypology == 'vpc'
        ? this.alert?.request?.vm
        : this.alertService?.selectedAlert?.request?.resourceId;
    if (tmp) {
      tmp.forEach((deploymentId, i) => {
        let deploymentID = this.queryParams.find(
          (item: Filter) => item.field == 'deploymentID'
        );
        if (deploymentID) {
          deploymentID.value =
            this.alert.request.clusterTypology == 'node' ||
            this.alert.request.clusterTypology == 'nodePool'
              ? this.alert.request.cluster
              : deploymentId;
        } else {
          this.queryParams.push({
            field: 'deploymentID',
            value:
              this.alert.request.clusterTypology == 'node' ||
              this.alert.request.clusterTypology == 'nodePool'
                ? this.alert.request.cluster
                : deploymentId
          });
        }
        let resourceName = this.queryParams.find(
          (item: Filter) => item.field == 'resourceName'
        );
        if (resourceName) {
          resourceName.value =
            this.alertService?.selectedAlert?.request?.resourceName[i];
        } else {
          this.queryParams.push({
            field: 'resourceName',
            value: this.alertService?.selectedAlert?.request?.resourceName[i]
          });
        }
        this.observabilityService
          .getMetricsByDeploymentId(
            this.resourceType,
            this.queryParams,
            this.startDate,
            this.endDate
          )
          .pipe(
            tap((response: MetricResponse) => {
              this.metric = this.alert?.request?.metric;

              let tmpChartResp = response?.values?.filter(
                (item: any) => item.metric.name == this.metric
              );

              if (tmpChartResp && tmpChartResp.length > 0) {
                let resourceName = tmpChartResp[0].metric.referenceName;
                if (tmpChartResp.length > 1) {
                  tmpChartResp = tmpChartResp.filter((item) =>
                    item.metric.metadata.find((el) => el.value == resourceName)
                  );
                }
                this.mappedResponse?.push(tmpChartResp[0]);
              }
            }),
            tap(() => {
              this.chips = [];
              this.chips.push({
                text: `${this.translocoService.translate(
                  'OBSERVABILITY_FILE.CHIPS_INTERVAL_TITLE'
                )} ${this.translocoService.translate(
                  'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.LAST_DAY'
                )}`
              });

              if (
                this.alert.request.serviceTypology ==
                  Datasource.Observability ||
                this.alert.request.serviceTypology == Datasource.Computing
              ) {
                const chipLabel = this.translocoService.translate(
                  'OBSERVABILITY_FILE.CHIPS_CATEGORY'
                );
                this.chips.push({
                  text: `${chipLabel} ${this.translocoService.translate(
                    'OBSERVABILITY_FILE.' +
                      this.alert.request.serviceTypology.toUpperCase() +
                      '.CHIPS.CATEGORY'
                  )}`
                });
              }

              const chipLabel = this.translocoService.translate(
                'OBSERVABILITY_FILE.CHIPS_TYPOLOGY'
              );
              this.chips.push({
                text: `${chipLabel} ${this.translocoService.translate(
                  'OBSERVABILITY_FILE.' +
                    this.alert.request.serviceTypology.toUpperCase() +
                    '.TYPOLOGY'
                )}`
              });

              if (this.alert.request.serviceTypology == Datasource.Vpc) {
                const chipLabel = this.translocoService.translate(
                  'OBSERVABILITY_FILE.' +
                    this.alert.request.serviceTypology.toUpperCase() +
                    '.TYPOLOGY'
                );
                this.chips.push({
                  text: `${chipLabel}: ${
                    this.alert.request.resourceName[0] || ''
                  }`
                });
              }

              let tmpChip = this.alertService.activeServices?.filter((item) =>
                this.alert.request.cluster
                  ? this.alert.request.cluster.includes(item.resourceId)
                  : this.alert.request.resourceId.includes(item.resourceId)
              );
              let value: string[] = [];
              if (tmpChip) {
                tmpChip.forEach((it) => {
                  let tmpValue =
                    this.alert.request.serviceTypology == Datasource.Cloud
                      ? it.region
                      : this.alert.request.serviceTypology == Datasource.Vpc
                        ? this.alert.request.vdc
                        : it.project;
                  if (!value.includes(tmpValue as string)) {
                    value.push(tmpValue as string);
                  }
                });

                this.chips.push({
                  text: `${this.translocoService.translate(
                    'OBSERVABILITY_FILE.' +
                      this.alert.request.serviceTypology.toUpperCase() +
                      '.CHIPS.FIRST_TITLE'
                  )} ${value.toString()}`
                });
              }

              const chipLabelSecondSelection = this.translocoService.translate(
                'OBSERVABILITY_FILE.' +
                  this.alert.request.serviceTypology.toUpperCase() +
                  '.CHIPS.SECOND_TITLE'
              );
              let valueSecondSelection =
                this.alert.request.serviceTypology == Datasource.Vpc
                  ? this.alert.request.vm
                  : this.alert.request.serviceTypology ==
                        Datasource.Observability &&
                      this.alert.request.clusterTypology != 'cluster'
                    ? this.alert.request.clusterName
                    : this.alert.request.resourceName;
              this.chips.push({
                text: `${chipLabelSecondSelection} ${valueSecondSelection
                  .toString()
                  .replaceAll(',', ', ')}`
              });
              this.setCharts();
            })
          )
          .subscribe();
      });
    }
  }

  tableInit() {
    this.page = {...this.page, pageNumber: 0, size: 8};
    // this.configTemplateTable = {
    //   columns: this.columns,
    //   columnsTemp: this.columnsTemp,
    //   multipleActions: this.dataMultipleAction
    // };
    this.filterData = {
      sorts: [],
      filters: [],
      search: '',
      externalPaging: true,
      externalSorting: true
    };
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
    }
    return tmpType;
  }

  reverseMapResourceTypology(typology: string) {
    let tmpType = '';
    switch (typology) {
      case 'observability':
        tmpType = 'Cluster Kubernetes';
        break;
      case 'vpc':
        tmpType = 'Virtual Private Cloud (VMware)';
        break;
      case 'cloud':
        tmpType = 'Cloud PRO VMware';
        break;
      case 'computing':
        tmpType = 'Cloud Server';
        break;
    }
    if (!tmpType) {
      const urlSegments = this.router.url
        .split('/')
        .filter((segment) => segment !== '');
      urlSegments.splice(0, 3);
      if (urlSegments.includes(Datasource.Vpc)) {
        tmpType = 'Virtual Private Cloud (VMware)';
      } else if (urlSegments.includes(Datasource.Cloud)) {
        tmpType = 'Cloud PRO VMware';
      } else if (urlSegments.includes(Datasource.Computing)) {
        tmpType = 'Cloud Server';
      } else if (urlSegments.includes(Datasource.Observability)) {
        tmpType = 'Cluster Kubernetes';
      }
    }
    return tmpType;
  }

  getReceivedAlerts(pageInfo: any, filterData: any) {
    this.page.pageNumber = pageInfo.pageNumber;
    this.page.size = pageInfo.size;
    this.rowsCheckboxSelected = {};
    this.selected = [];

    if (this.tmpResourceTypology) {
      this.filterData.filters.push({
        Filter: 'serviceTypology',
        Values: this.mapResourceTypology(this.tmpResourceTypology)
      });
    }

    let tmpId = this.filterData.filters.find(
      (item: any) => item.Filter == 'eventId'
    );
    if (!tmpId)
      this.filterData.filters.push({
        Filter: 'eventId',
        Values: this.alert?.id
      });

    let filters = this.alertService.setQueryFilters(
      this.page.pageNumber,
      this.page.size,
      filterData
    );

    this.alertService
      .getReceivedAlerts(filters, this.alertService.projectId)
      .subscribe((alerts) => {
        this.responseEvents = alerts.body
          ? structuredClone(alerts?.body)
          : null;
        this.alertService.receivedResponse = alerts.body
          ? structuredClone(alerts?.body.values)
          : null;
        let resp: any = alerts.body;
        resp = {...alerts};
        resp.body = resp.body.values ? [...resp.body.values] : [];

        const {rows, rowsFormatted, totalElements} =
          this.tableService.setTableRows(resp, 'x-elements-received-alerts');

        this.rows = rows;
        this.rowsFormatted = rowsFormatted;
        this.page.totalElements = alerts.body.total;

        this.rows = resp.body;

        let tmpeventId = this.filterData.filters.find(
          (item: any) => item.Filter == 'eventId'
        );

        if (tmpeventId) {
          this.filterData.filters.splice(
            this.filterData.filters.indexOf(tmpeventId),
            1
          );
        }
        if (this.tmpResourceTypology) {
          let tmp = this.filterData.filters.find(
            (item: any) => item.Filter == 'serviceTypology'
          );

          if (tmp) {
            this.filterData.filters.splice(
              this.filterData.filters.indexOf(tmp),
              1
            );
          }
        }
      });
  }

  getAlertsFilters() {
    let filters = '';
    //if (this.tmpResourceTypology) {
    filters =
      '&filter=' +
      'filter:eq("")' +
      (this.tmpResourceTypology
        ? '&filter=serviceTypology:eq("' +
          this.mapResourceTypology(this.tmpResourceTypology) +
          '")'
        : '') +
      '&filter=eventId:eq("' +
      this.alert.id +
      '")' +
      '&sort=' +
      encodeURIComponent('[]') +
      '&limit=50&offset=0';
    //}

    this.alertService
      .getReceivedAlerts(filters, this.alertService.projectId)
      .subscribe((response) => {
        let filterValues = response.body.metadata?.data;
        if (filterValues?.length == 0) {
          this.showFilter = false;
        } else this.showFilter = true;

        this.filtersComponent?.data.forEach((filter: any) => {
          let value = filterValues?.find((x: any) => x.type === filter.key);

          if (value) {
            filter.filter_options.items.data = [];
            for (const filterValue of value.values) {
              const data = {
                key: filterValue,
                name: filter.crowdinBase
                  ? filterValue.replace(/ /g, '_').toUpperCase()
                  : filterValue,
                //nameTranslate: true,
                disabled: false
              };

              filter.filter_options.items.data.push(data);
            }
          }
        });
      });
  }

  openDeleteModal() {
    this.deleteConfirmModal.open();
  }

  deleteCreatedAlert() {
    if (this.alertService.selectedAlert) {
      this.alertService
        .deleteCreatedAlert(
          this.alertService.selectedAlert.id,
          this.alertService.projectId
        )
        .pipe(
          catchError((error) => {
            this.toastService.showToast(
              this.translocoService.translate(
                'OBSERVABILITY_FILE.ALERTS.DELETE_FAIL_MESSAGE',
                {alertName: this.alert?.request?.name}
              ),
              ToastLevelEnum.Danger
            );
            return throwError(error);
          })
        )
        .subscribe(() => {
          this.router.navigate([
            this.breadcrumbItems[this.breadcrumbItems.length - 2]?.url
          ]);
          this.toastService.showToast(
            this.translocoService.translate(
              'OBSERVABILITY_FILE.ALERTS.DELETE_MESSAGE',
              {alertName: this.alert?.request?.name}
            ),
            ToastLevelEnum.Success
          );
        });
    }
  }

  navigateToEdit() {
    let tmp = this.router.url;
    console.log(tmp.replace('alert-details', 'edit-alerts'));
    tmp = tmp.replace('alert-details', 'edit-alert');
    this.router.navigate([tmp]);
  }

  changeState() {
    if (this.alertService.selectedAlert && this.toggleForm) {
      const activeControl = this.toggleForm.get('active')?.value;

      const currentState =
        activeControl == true
          ? 'ACTIVE'
          : activeControl == false
            ? 'INACTIVE'
            : null;

      if (currentState) {
        if (currentState === this.alertService?.selectedAlert?.request?.state) {
          return;
        }

        this.alertService.selectedAlert.request.state = currentState;
        this.alertService
          .editAlerts(
            this.alertService.selectedAlert.request,
            this.alertService.selectedAlert.id,
            this.alertService.projectId
          )
          .pipe(
            catchError((error) => {
              this.toastService.showToast(
                this.translocoService.translate(
                  'OBSERVABILITY_FILE.ALERTS.EDIT_MESSAGE',
                  {alertName: this.alert?.request?.name}
                ),
                ToastLevelEnum.Danger
              );
              return throwError(error);
            })
          )
          .subscribe(() => {
            this.toastService.showToast(
              this.translocoService.translate(
                'OBSERVABILITY_FILE.ALERTS.EDIT_MESSAGE',
                {alertName: this.alert?.request?.name}
              ),
              ToastLevelEnum.Success
            );
          });
      }
    }
  }

  setCharts() {
    let DTOS: ChartDataWrapper[] = [];
    const mapMetric = (metric: Metric) => {
      return {
        label:
          this.alert.request.serviceTypology === Datasource.vpnTunnels
            ? (metric.metric.referenceName = this.translocoService.translate(
                'OBSERVABILITY_FILE.ALERTS.TYPOLOGY.VPNTUNNELS'
              ))
            : metric.metric.referenceName || metric.metric.referenceId, //this.alert?.request?.resourceName[0],
        data: metric.data.map(({time, measure}) => ({
          x: time,
          y:
            measure === '-1'
              ? null
              : metric.metric.name == 'Aruba.CloudMonitoring.Memory.Average'
                ? this.alert.request.serviceTypology == Datasource.Vpc ||
                  this.alert.request.serviceTypology == Datasource.Cloud
                  ? ((measure as unknown as number) / 1000000).toString()
                  : ((measure as unknown as number) / 7813000).toString()
                : metric.metric.name == 'Aruba.CloudMonitoring.Memory.Size'
                  ? ((measure as unknown as number) / 1000).toString()
                  : metric.metric.name == 'Aruba.CloudMonitoring.CPU.Average'
                    ? this.alert.request.serviceTypology == Datasource.Vpc ||
                      this.alert.request.serviceTypology == Datasource.Cloud
                      ? ((measure as unknown as number) / 100).toString()
                      : measure
                    : metric.metric.name ==
                        'Aruba.CloudMonitoring.Memory.Percent.Average'
                      ? this.alert.request.serviceTypology == Datasource.Vpc ||
                        this.alert.request.serviceTypology == Datasource.Cloud
                        ? ((measure as unknown as number) / 100).toString()
                        : measure
                      : measure
        }))
      } as ChartDataWithLabel;
    };

    let datasets: ChartDataWithLabel[] = [];
    let yAxisUnit: string = '';
    let scale = false;
    datasets = this.mappedResponse?.map(mapMetric);

    let maxValue: number = Math.max(
      ...datasets
        .map((item: ChartDataWithLabel) =>
          item.data.reduce((prev, curr) => {
            return prev && prev.y && curr.y && prev.y > curr.y ? prev : curr;
          })
        )
        .map((element: any) => element.y)
    );

    if (
      this.metric == 'Aruba.CloudMonitoring.CPU.Average' ||
      this.metric == 'Aruba.CloudMonitoring.Memory.Percent.Average'
    ) {
      maxValue = 100;
      scale = true;
    } else {
      if (maxValue < 100) {
        maxValue = 100;
      } else {
        maxValue += 20 - (maxValue % 20);
      }
    }

    yAxisUnit = this.translocoService.translate(
      'OBSERVABILITY_FILE.' + this.label
    );

    DTOS = [
      {
        metricType:
          (this.alert?.request?.resourceTypology as string) == 'NETWORK'
            ? 'net'
            : this.alert?.request?.resourceTypology,
        datasets: datasets,
        yAxisUnit: yAxisUnit,
        scale,
        maxValue
      }
    ];
    this.chartDataWrapper = DTOS[0];
  }

  emitQueryParams(event: any) {
    //throw new Error('Method not implemented.');
    let field = this.queryParams.find((item) => item.field == 'type');
    if (field) {
      field.value = event.type;
    } else {
      this.queryParams.push({field: 'type', value: event.type});
    }
    this.alertService.getExportChartByDeploymentId(
      this.alert.request.resourceName.toString(),
      this.alert.request.resourceId.toString(),
      this.queryParams,
      this.alert.request.serviceTypology,
      this.startDate,
      this.endDate,
      this.alert.request.metric,
      this.alert.request.serviceTypology == 'vpc'
        ? this.alert.request.resourceId.toString()
        : ''
    );
  }

  handleResetFilter() {
    this.resetFilter = !this.resetFilter;
    this.filterData.search = '';
    this.handleFilterSelected([]);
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

  // handleActionMore({more, row}: any) {
  //   this.rowsActionSelected = {more, row};
  //   if (more.key === 'detail') {
  //     this.getAlertDetail();
  //   } else if (more.key === 'edit') {
  //     //implementPost
  //   } else if (more.key === 'delete') {
  //     this.openDeleteModal();
  //   }
  // }

  getAlertDetail(row: any) {
    const id = row.id;
    /* let createdAlertParent = this.alertService.createdResponse ? this.alertService.createdResponse.find((item: AlertResponse) => item.id == this.rowsActionSelected.row.eventId) : null;
    if (createdAlertParent) {
      this.alertService.selectedAlert = createdAlertParent;
      localStorage.setItem('created-alert', JSON.stringify(createdAlertParent));
    } */
    // this.alertService.receivedSelectedAlert =
    //   this.alertService.receivedResponse.find(
    //     (item: AlertReceived) => item.id == row.id
    //   ) || null;
    this.alertService.receivedSelectedAlert = row;

    this.router.navigate(
      [`/performance/alerts/received-alert-details/${id}`],
      {
        state: {
          rows: row,
          tmpResourceTypology: this.tmpResourceTypology
        }
      }
    );
  }

  optionalLink(value: string) {
    let url = '';
    let navigationExtras = {};
    let resource = this.alertService.activeServices.find(
      (item: ActiveServices) => item.resourceName == value
    );

    if (resource) {
      url = `/provisioning/deployments/category/${resource.resourceCategoryId}/typology/${resource.resourceTypologyId}/deployment/${resource.resourceId}`;
      switch (resource.resourceTypology) {
        case ResourceName.CloudServer:
          navigationExtras = {
            queryParams: {
              typologies: 'Computing',
              nameTypology:
                'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.CLOUD_SERVER'
            }
          };
          break;
        case ResourceName.Volume:
          url = `/provisioning/deployments/category/${resource.resourceCategoryId}/typology/blockStorage/deployment/ITBG-Bergamo/typology-child/${resource.resourceTypologyId}/deployment-child/${resource.resourceId}`;
          navigationExtras = {
            queryParams: {
              typologies: resource.resourceCategory,
              deploymentName:
                'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.STORAGE',
              typologyParent: 'blockStorage',
              deploymentParentId: 'ITBG-Bergamo'
            }
          };
          break;
        case ResourceName.vpnTunnel:
          url = `/provisioning/deployments/category/${resource.resourceCategoryId}/typology/${resource.resourceParentTypologyId}/deployment/${resource.resourceParentId}/typology-child/${resource.resourceTypologyId}/deployment-child/${resource.resourceId}`;
          // TODO:
          // navigationExtras = {
          //   queryParams: {
          //     typologies: resource.resourceCategory,
          //     deploymentName:
          //       'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.STORAGE',
          //     typologyParent: 'blockStorage',
          //     deploymentParentId: 'ITBG-Bergamo'
          //   }
          // };
          break;
        case ResourceName.vpc:
          navigationExtras = {
            queryParams: {
              typologies: resource.resourceCategory,
              deploymentName:
                'PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.VPC'
            }
          };
          break;
        default:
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
    this.router.navigate([url], navigationExtras);
  }

  handleSelected(obj: any) {
    this.rowsCheckboxSelected = obj;
    this.checkRowMultipleAction(obj);
  }

  checkRowMultipleAction(obj: any) {
    const temp = JSON.parse(this.tempDataMultipleAction);
    this.dataMultipleAction = this.tableService.checkMultipleAction(
      obj,
      temp,
      this.readTransloco
    );
  }

  handlePage(obj: any) {
    this.getReceivedAlerts(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleSort(obj: any) {
    this.filterData.sorts = obj.sorts;
    this.page.pageNumber = 0;
    this.getReceivedAlerts(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handlePageSize(obj: any) {
    this.page.pageNumber = 0;
    this.getReceivedAlerts(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }
  handleColumnAction($event: any) {}

  filterMultipleOptions(multipleActions: any) {
    return multipleActions?.filter((o: any) => o.key !== ActionsEnum.Xls);
  }

  handleDownloadExcel($event: any) {}

  handleFilterSearch(obj: any) {
    this.filterData.search = obj;
    this.page.pageNumber = 0;
    this.selected = [];
    this.getReceivedAlerts(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleRefreshFilterSearch(obj: any) {
    this.filterData.search = obj;
  }

  handleFilterColumns(obj: any) {
    this.columns = obj.new.filter((item: any) => item.show.value);
    this.columnsTemp = obj.temp;
  }

  handleFilterSelected(filters: any) {
    this.filterData.filters = filters || [];
    this.page.pageNumber = 0;
    this.selected = [];
    this.getReceivedAlerts(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleSelectedAll() {}

  translareDate(value?: string) {
    return moment(value).format('DD/MM/YYYY HH:mm:ss');
  }

  ngOnDestroy() {
    this.breadcrumbService.setBreadcrumb([]);
    while (this.subscription.length > 0) {
      this.subscription[0].unsubscribe();
      this.subscription.splice(0, 1);
    }
  }
}
