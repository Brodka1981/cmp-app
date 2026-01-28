import {HttpResponse} from '@angular/common/http';
import {Component, CUSTOM_ELEMENTS_SCHEMA, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import * as moment from 'moment';
import {Subscription, tap} from 'rxjs';
import {
  BreadcrumbItem,
  BreadcrumbService,
  CardComponent,
  ChartDataWithLabel,
  ChartDataWrapper,
  Chip,
  CmpChartCardExtendedComponent,
  CmpChartConfiguration,
  DateFormatterPipe,
  EventBusService,
  Filter,
  ListItem,
  Metric,
  MetricResponse,
  MetricType,
  SectionHeaderComponent
} from 'shared-lib';
import {AlertService} from '../../../../core/services/alerts.service';
import {ObservabilityService} from '../../../../core/services/observability.service';
import {AlertReceived, AlertResponse} from '../../../../models/alert.model';
import {ActiveServices} from '../../../../models/common.models';
import {
  breadcrumbResourceData,
  chartCard,
  queryParams,
  ResourceOption
} from '../../../../models/const/const';
import {
  CategoryName,
  Datasource,
  ResourceName
} from '../../../../models/observability.enum';
import {MetricConfig} from '../../../observability/resource-container/manage-resources/model/model';

@Component({
  selector: 'aru-observability-received-alerts-detail',
  templateUrl: './received-alerts-detail.component.html',
  styleUrls: ['./received-alerts-detail.component.scss'],
  imports: [
    TranslocoModule,
    SectionHeaderComponent,
    CardComponent,
    CmpChartCardExtendedComponent,
    DateFormatterPipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ReceivedAlertsDetailComponent {
  private route = inject(ActivatedRoute);
  private breadcrumbService = inject(BreadcrumbService);
  private translocoService = inject(TranslocoService);
  private observabilityService = inject(ObservabilityService);
  private router = inject(Router);
  private alertService = inject(AlertService);
  private eventBusService = inject(EventBusService);

  breadcrumbItems: BreadcrumbItem[] = [];
  dataSource: any;
  subscription: Subscription[] = [];
  fileName: string = '';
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
  alert: AlertReceived;
  alertCreated: AlertResponse;

  timezone = -(new Date().getTimezoneOffset() / 60);
  metric: string = '';
  mappedResponse: Metric[];
  label: string;
  tmpResourceTypology: string;
  metricConfig: MetricConfig;
  serviceCategoryConfig: ListItem[];
  theshold: Metric;
  chips: Chip[] = [];
  thesholdExceedence: string = '';
  valueExceedence: string = '';
  isLink: boolean = false;
  startDate = '';
  endDate = '';
  resourceOption = ResourceOption;
  unit: string = '';
  routeSubscription: Subscription;

  constructor() {
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;

      this.tmpResourceTypology = '';
      switch (this.dataSource.dataSource) {
        case 'observability':
          this.tmpResourceTypology = 'Cluster Kubernetes';
          break;
        case 'vpc':
          this.tmpResourceTypology = 'Virtual Private Cloud (VMware)';
          break;
        case 'cloud':
          this.tmpResourceTypology = 'Cloud PRO VMware';
          break;
        case 'computing':
          this.tmpResourceTypology = 'Cloud Server';
          break;
      }
      this.alertService.alertTypology = this.tmpResourceTypology;
    });
    const state = this.router.getCurrentNavigation()?.extras.state;
    if (state && state['rows']) {
      this.alert = state['rows'];
      if (
        this.alert.actions &&
        this.alert.actions.length &&
        this.alert.actions.find((el) => el.key == 'resourceDetail')?.disabled ==
          false &&
        (this.alert.serviceTypology == Datasource.Observability ||
          this.alert.serviceTypology == Datasource.Computing ||
          this.alert.serviceTypology == Datasource.Volume ||
          this.alert.serviceTypology == Datasource.vpnTunnels)
      ) {
        this.isLink = true;
      }
      this.tmpResourceTypology = state['tmpResourceTypology'] ?? null;
      this.alertCreated = this.alertService.alertRuleFromAlertReceived;
      if (!this.alert.actions || !this.alert.actions.length) {
        this.alertService
          .getAlertByID(this.alert.eventId, '*')
          .subscribe((response) => {
            this.alertService.alertRuleFromAlertReceived = response.body;
            this.alertCreated = this.alertService.alertRuleFromAlertReceived;
          });
      }
    } else {
      if (this.alertService.receivedSelectedAlert) {
        this.alert = this.alertService.receivedSelectedAlert;
        if (
          this.alertService.activeServices.find(
            (el) => el.resourceId == this.alert.resourceId
          ) &&
          (this.alert.serviceTypology == Datasource.Observability ||
            this.alert.serviceTypology == Datasource.Computing ||
            this.alert.serviceTypology == Datasource.Volume ||
            this.alert.serviceTypology == Datasource.vpnTunnels)
        ) {
          this.isLink = true;
        }
        this.alertService
          .getAlertByID(this.alert.eventId, '*')
          .subscribe((response) => {
            this.alertService.alertRuleFromAlertReceived = response.body;
            this.alertCreated = this.alertService.alertRuleFromAlertReceived;
          });
      } else {
        let id = this.route.snapshot.params['idAlert'];
        this.alertService
          .getReceivedAlertByID(id, this.alertService.projectId)
          .subscribe((resp) => {
            if (resp) {
              this.alert = resp?.body;
              this.label = this.alertService
                .getMetricLabel(this.alert)
                ?.filter((el) => el.value == this.alert.metric)[0]
                .label.replace('OBSERVABILITY_FILE.', '');
              this.alertService.receivedSelectedAlert = resp.body;
              this.alertService
                .getAlertByID(this.alert.eventId, '*')
                .subscribe((response) => {
                  this.alertService.alertRuleFromAlertReceived = response.body;
                  this.alertCreated =
                    this.alertService.alertRuleFromAlertReceived;
                });
              let filters =
                '&filter=services:eq("")&sort=' +
                encodeURIComponent('[]') +
                '&limit=50&offset=0';
              //let filters = 'filters=' + encodeURIComponent(JSON.stringify(tmp));
              //filters += '&sort=%5B%5D&limit=50&offset=0';
              this.alertService
                .getAlerts(filters, this.alertService.projectId)
                .pipe(
                  tap((httpResponse: HttpResponse<any>) => {
                    if (httpResponse && httpResponse.body) {
                      this.alertService.userInfo = {
                        email: httpResponse.body.email,
                        mobileNumber: httpResponse.body.mobileNumber
                      };
                    }
                    if (
                      httpResponse &&
                      httpResponse.body &&
                      httpResponse.body.ServicesResponse &&
                      httpResponse.body.ServicesResponse.length > 0
                    ) {
                      this.alertService.activeServices =
                        httpResponse.body.ServicesResponse;
                      if (
                        this.alertService.activeServices.find(
                          (el) => el.resourceId == this.alert.resourceId
                        ) &&
                        (this.alert.serviceTypology ==
                          Datasource.Observability ||
                          this.alert.serviceTypology == Datasource.Computing ||
                          this.alert.serviceTypology == Datasource.Volume ||
                          this.alert.serviceTypology == Datasource.vpnTunnels)
                      ) {
                        this.isLink = true;
                      } else if (
                        this.alertService.activeServices.find(
                          (el) => el.resourceId == this.alert.cluster
                        ) &&
                        this.alert.serviceTypology == Datasource.Observability
                      ) {
                        this.isLink = true;
                      }
                      this.setBreadcrumb();
                      this.setInitialValue();
                    } else {
                      this.router.navigate(['/not-available']);
                    }
                  })
                )
                .subscribe();
            }
          });
      }
      this.tmpResourceTypology = this.alertService.alertTypology;
      //localStorage.getItem('tmpResourceTypology') || '';
    }

    this.setBreadcrumb();
  }

  checkLinkRule() {
    if (this.alert.actions && this.alert.actions.length) {
      let tmp = this.alert.actions.find((el) => el.key == 'alertDetail');
      if (tmp && tmp.disabled) {
        return false;
      }
      return true;
    } else {
      if (
        this.alertService.alertRuleFromAlertReceived &&
        this.alertService.alertRuleFromAlertReceived.request.deletionDate
      ) {
        return false;
      } else {
        return true;
      }
    }
    return;
  }

  ngOnInit() {
    this.subscription.push(
      this.route.data.subscribe((data) => {
        this.dataSource = data;
        this.fileName = this.dataSource.dataSource.toUpperCase();
      })
    );

    this.subscription.push(
      this.eventBusService.legendClick.subscribe((legendItem: string) => {
        this.optionalLink(legendItem);
      })
    );
    if (this.alert)
      this.label = this.alertService
        .getMetricLabel(this.alert)
        ?.filter((el) => el.value == this.alert.metric)[0]
        .label.replace('OBSERVABILITY_FILE.', '');

    if (this.dataSource.dataSource == Datasource.Observability) {
      this.chartCard.modalInfoText =
        'OBSERVABILITY_FILE.OBSERVABILITY.MODAL.INFO.';
    } else {
      this.chartCard.modalInfoText =
        'OBSERVABILITY_FILE.' +
        this.alert.serviceTypology.toUpperCase() +
        '.MODAL.INFO.';
    }
    if (this.alertService.receivedSelectedAlert) {
      this.setInitialValue();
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
              url: 'observability/monitoring/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.OBSERVABILITY.TITLE`
              ),
              url: 'observability/monitoring/performance/container',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
              ),
              url:
                'observability/monitoring/performance/container/alert-details/alertId/' +
                this.alert?.eventId,
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.RECEIVED_ALERT_DETAIL`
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
              url: 'observability/monitoring/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.COMPUTING.TITLE`
              ),
              url: 'observability/monitoring/performance/computing',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
              ),
              url:
                'observability/monitoring/performance/computing/alert-details/alertId/' +
                this.alert?.eventId,
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.RECEIVED_ALERT_DETAIL`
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
              url: 'observability/monitoring/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.CLOUD.TITLE`
              ),
              url: 'observability/monitoring/performance/cloud-pro/cloud-pro',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
              ),
              url:
                'observability/monitoring/performance/cloud-pro/cloud-pro/alert-details/alertId/' +
                this.alert?.eventId,
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.RECEIVED_ALERT_DETAIL`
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
              url: 'observability/monitoring/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.VPC.TITLE`
              ),
              url:
                'observability/monitoring/performance/virtual-private-cloud/vpcid/' +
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
              url:
                'observability/monitoring/performance/cloud-pro/cloud-pro/alert-details/alertId/' +
                this.alert?.eventId,
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.RECEIVED_ALERT_DETAIL`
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
              url: 'observability/monitoring/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.${breadcrumbResourceData[
                  this.tmpResourceTypology
                ].toUpperCase()}.TITLE`
              ),
              url: `observability/monitoring/performance/${
                breadcrumbResourceData[this.tmpResourceTypology]
              }`,
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
              ),
              url:
                `observability/monitoring/performance/${
                  breadcrumbResourceData[this.tmpResourceTypology]
                }/alert-details/alertId/` + this.alert?.eventId,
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
          label: 'OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE',
          url: '/observability/monitoring/performance',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.ALERTS.TITLE`
          ),
          url: 'observability/monitoring/performance/alerts',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
          ),
          url:
            'observability/monitoring/performance/alerts/alert-details/alertId/' +
            this.alert?.eventId,
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.ALERTS.RECEIVED_ALERT_DETAIL`
          ),
          url: '',
          queryParams: {},
          active: true
        }
      ];
    }

    this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
  }

  setInitialValue() {
    let receptionDate = moment(this.alert?.lastReception);
    let startDate = structuredClone(
      receptionDate.subtract(3, 'h').second(0).utcOffset(this.timezone).format()
    );
    this.startDate = startDate;
    let endDate = structuredClone(
      moment(startDate).add(6, 'h').second(0).utcOffset(this.timezone).format()
    );
    this.endDate = endDate;
    let startDateParam = this.queryParams.find(
      (item: Filter) => item.field == 'StartDate'
    );
    if (startDateParam) {
      startDateParam.value = startDate;
    } else {
      this.queryParams.push({field: 'StartDate', value: startDate});
    }
    let endDateParam = this.queryParams.find(
      (item: Filter) => item.field == 'EndDate'
    );
    if (endDateParam) {
      endDateParam.value = endDate;
    } else {
      this.queryParams.push({field: 'EndDate', value: endDate});
    }
    let deploymentID = this.queryParams.find(
      (item: Filter) => item.field == 'deploymentID'
    );
    let resourceName = this.queryParams.find(
      (item: Filter) => item.field == 'resourceName'
    );
    if (resourceName) resourceName.value = this.alert.serviceName;
    else
      this.queryParams.push({
        field: 'resourceName',
        value: this.alert.serviceName
      });
    if (deploymentID) {
      deploymentID.value =
        this.alert?.clusterTypology &&
        (this.alert?.clusterTypology == 'node' ||
          this.alert?.clusterTypology == 'nodePool')
          ? this.alert.cluster
          : this.alert?.resourceId;
    } else {
      this.queryParams.push({
        field: 'deploymentID',
        value:
          this.alert.clusterTypology &&
          (this.alert.clusterTypology == 'node' ||
            this.alert.clusterTypology == 'nodePool')
            ? this.alert.cluster
            : this.alert?.resourceId
      });
    }
    if (
      this.alert?.clusterTypology &&
      this.alert?.clusterTypology == 'nodePool'
    ) {
      let nodePoolName = this.queryParams.find(
        (item: Filter) => item.field == 'nodepool_name'
      );
      if (nodePoolName) {
        nodePoolName.value = this.alert.resourceId;
      } else {
        this.queryParams.push({
          field: 'nodepool_name',
          value: this.alert.resourceId
        });
      }
    }
    if (this.alert?.clusterTypology && this.alert?.clusterTypology == 'node') {
      let nodeName = this.queryParams.find(
        (item: Filter) => item.field == 'node_name'
      );
      if (nodeName) {
        nodeName.value = this.alert.nodePool;
      } else {
        this.queryParams.push({
          field: 'node_name',
          value: this.alert.nodePool
        });
      }
    }
    let group = this.queryParams.find((item: Filter) => item.field == 'group');
    if (group) {
      group.value =
        this.alert?.clusterTypology && this.alert?.clusterTypology == 'node'
          ? 'N'
          : this.alert?.clusterTypology &&
              this.alert?.clusterTypology == 'nodePool'
            ? 'P'
            : 'C';
    } else {
      this.queryParams.push({
        field: 'group',
        value:
          this.alert?.clusterTypology && this.alert?.clusterTypology == 'node'
            ? 'N'
            : this.alert?.clusterTypology &&
                this.alert?.clusterTypology == 'nodePool'
              ? 'P'
              : 'C'
      });
    }
    this.resourceType = this.alert.serviceTypology;
    if (
      this.alert.serviceTypology == Datasource.Observability ||
      this.alert.serviceTypology == Datasource.Computing ||
      this.alert.serviceTypology == Datasource.Volume
    )
      this.chartConfig = {
        ...new CmpChartConfiguration(),
        legendClickCallback(legendItems, eventBusService) {
          eventBusService.legendClick.next(legendItems.text);
          //window.open(legendItems.text + '', '_blank')
        }
      };
    this.chartConfig.startOfDay = false;
    this.chartConfig.sliderInterval = true;
    this.chartConfig.intervalRange = {from: startDate, to: endDate};
    this.chartConfig.intervalButtons = '';
    //let queryParams = [{ field: "deploymentID", value: this.alert?.resourceId }, { field: "Group", value: 'C' }];

    this.observabilityService
      .getMetricsByDeploymentId(
        this.resourceType,
        this.queryParams,
        startDate,
        endDate
      )
      .subscribe((response: MetricResponse) => {
        this.metric = this.alert.metric;

        this.mappedResponse = response.values.filter(
          (item) => item.metric.name == this.metric
        );
        if (this.alert && this.alert.clusterTypology == 'node') {
          this.mappedResponse = this.mappedResponse.filter((item) => {
            let tmp = item.metric.metadata.find(
              (item) => item.field == 'node_name'
            );
            if (tmp) {
              if (this.alert.resourceId.includes(tmp.value)) {
                return item;
              }
            }
            return;
          });
        }
        this.theshold = {
          data: [],
          metric: {
            name: this.translocoService.translate(
              'OBSERVABILITY_FILE.ALERTS.ALERT_LIST.TABLE.THESHOLD'
            ),
            metadata: [],
            referenceId: '',
            referenceName: this.translocoService.translate(
              'OBSERVABILITY_FILE.ALERTS.ALERT_LIST.TABLE.THESHOLD'
            )
          }
        };
        for (
          let i = moment(startDate);
          i.isSameOrBefore(moment(endDate));
          i.add(1, 'hour')
        ) {
          this.theshold.data.push({
            measure: this.alert.theshold,
            time: i.format()
          });
        }
        this.mappedResponse.push(this.theshold);
        this.setCharts();
      });
    // this.chips.push({
    //   text: `${this.translocoService.translate(
    //     'OBSERVABILITY_FILE.CHIPS_INTERVAL_TITLE'
    //   )} ${this.translocoService.translate(
    //     'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.LAST_DAY'
    //   )}`
    // });

    if (
      this.alert.serviceTypology == Datasource.Computing ||
      this.alert.serviceTypology == Datasource.Observability ||
      this.alert.serviceTypology == Datasource.Volume
    ) {
      this.chips.push({
        text: `${this.translocoService.translate(
          'OBSERVABILITY_FILE.CHIPS_CATEGORY'
        )} ${this.mapCategory(this.alert.serviceTypology)}`
      });
    }

    this.chips.push({
      text: `${this.translocoService.translate(
        'OBSERVABILITY_FILE.CHIPS_TYPOLOGY'
      )} ${this.mapResourceTypology(this.alert.serviceTypology)}`
    });
    let tmpChip;
    let tmpVDC;
    if (this.alert.serviceTypology == Datasource.Vpc) {
      let tmpVPC = this.alertService.activeServices.filter(
        (el) => el.resourceTypology == ResourceName.VirtualPrivateCloud
      );
      if (tmpVPC)
        tmpVDC = tmpVPC.find((item) =>
          item.resourceChilds.find((obj) =>
            obj.resourceGranChilds.find(
              (res) => res.name == this.alert.resourceId
            )
          )
        );
      if (tmpVDC) {
        tmpVDC.resourceChilds = tmpVDC.resourceChilds.filter((obj) =>
          obj.resourceGranChilds.find(
            (res) => res.name == this.alert.resourceId
          )
        );
      }
      tmpChip = tmpVDC;
    } else {
      tmpChip = this.alertService.activeServices.find(
        (item) => item.resourceId == this.alert.resourceId
      );
    }

    if (this.alert.serviceTypology == Datasource.Vpc) {
      const chipLabel = this.translocoService.translate(
        'OBSERVABILITY_FILE.' +
          this.alert.serviceTypology.toUpperCase() +
          '.TYPOLOGY'
      );
      this.chips.push({
        text: `${chipLabel}: ${
          Array.isArray(tmpChip)
            ? tmpChip[0].resourceName
            : tmpChip?.resourceName
        }`
      });
    }

    if (tmpChip)
      this.chips.push({
        text: `${this.translocoService.translate(
          'OBSERVABILITY_FILE.' +
            this.alert.serviceTypology.toUpperCase() +
            '.CHIPS.FIRST_TITLE'
        )} ${
          this.alert.serviceTypology == Datasource.Cloud
            ? Array.isArray(tmpChip)
              ? tmpChip[0].region
              : tmpChip.region
            : this.alert.serviceTypology == Datasource.Vpc
              ? Array.isArray(tmpChip)
                ? tmpChip[0].resourceChilds[0].name
                : tmpChip.resourceChilds[0].name
              : Array.isArray(tmpChip)
                ? tmpChip[0].project
                : tmpChip.project
        }`
      });

    this.chips.push({
      text: `${this.translocoService.translate(
        'OBSERVABILITY_FILE.' +
          this.alert.serviceTypology.toUpperCase() +
          '.CHIPS.SECOND_TITLE'
      )} ${this.alert.resourceId}`
    });
  }

  overrideVpnReferenceName(metric: Metric) {
    if (
      this.alert.serviceTypology === Datasource.vpnTunnels &&
      metric.metric.referenceId != ''
    ) {
      metric.metric.referenceName = this.translocoService.translate(
        'OBSERVABILITY_FILE.ALERTS.TYPOLOGY.VPNTUNNELS'
      );
    }
    return metric;
  }

  setCharts() {
    let DTOS: ChartDataWrapper[] = [];
    const mapMetric = (metric: Metric) => {
      return {
        label: (() => {
          const m = this.overrideVpnReferenceName(metric);

          return m.metric.metadata &&
            m.metric.metadata?.length &&
            this.alert.clusterTypology === 'node'
            ? m.metric.metadata.find((item: any) => item.field === 'node_name')
                ?.value
            : m.metric.metadata &&
                m.metric.metadata?.length &&
                this.alert.clusterTypology === 'nodePool'
              ? m.metric.metadata.find(
                  (item: any) => item.field === 'nodepool_name'
                )?.value
              : m.metric.referenceName || m.metric.referenceId;
        })(),
        data: metric.data.map(({time, measure}) => ({
          x: time,
          y:
            measure === '-1'
              ? null
              : metric.metric.name == 'Aruba.CloudMonitoring.Memory.Average'
                ? this.alert.serviceTypology == Datasource.Vpc ||
                  this.alert.serviceTypology == Datasource.Cloud
                  ? ((measure as unknown as number) / 1000000).toString()
                  : ((measure as unknown as number) / 7813000).toString()
                : metric.metric.name == 'Aruba.CloudMonitoring.Memory.Size'
                  ? ((measure as unknown as number) / 1000).toString()
                  : metric.metric.name == 'Aruba.CloudMonitoring.CPU.Average'
                    ? this.alert.serviceTypology == Datasource.Vpc ||
                      this.alert.serviceTypology == Datasource.Cloud
                      ? ((measure as unknown as number) / 100).toString()
                      : measure
                    : metric.metric.name ==
                        'Aruba.CloudMonitoring.Memory.Percent.Average'
                      ? this.alert.serviceTypology == Datasource.Vpc ||
                        this.alert.serviceTypology == Datasource.Cloud
                        ? ((measure as unknown as number) / 100).toString()
                        : measure
                      : measure
        }))
      } as ChartDataWithLabel;
    };

    let datasets: ChartDataWithLabel[] = [];
    let yAxisUnit: string = '';
    let scale: boolean = false;
    datasets = this.mappedResponse.map(mapMetric);

    let maxValue: number = Math.max(
      ...datasets
        .filter((item) => item.label != 'Soglia')
        .map((item: ChartDataWithLabel) =>
          item.data.reduce((prev, curr) => {
            return prev && prev.y && curr.y && prev.y > curr.y ? prev : curr;
          })
        )
        .map((element: any) => element.y)
    );

    let tmpValue = datasets.filter((item) => item.label != 'Soglia');
    this.valueExceedence =
      tmpValue[0]?.data.filter(
        (el) =>
          moment(el.x).diff(moment(this.alert.lastReception).second(0), 'm') ==
          0
      )[0].y || '0';
    this.valueExceedence = (+this.valueExceedence).toFixed(2).toString();

    this.thesholdExceedence =
      this.alert.metric == 'Aruba.CloudMonitoring.CPU.Average' ||
      this.alert.metric == 'Aruba.CloudMonitoring.Memory.Percent.Average'
        ? (+this.valueExceedence - +this.alert.theshold).toFixed(2).toString()
        : (
            ((+this.valueExceedence - +this.alert.theshold) /
              +this.alert.theshold) *
            100
          )
            .toFixed(2)
            .toString();

    if (+this.thesholdExceedence < 0) {
      this.thesholdExceedence = '0';
    }

    if (
      this.metric == 'Aruba.CloudMonitoring.CPU.Average' ||
      this.metric == 'Aruba.CloudMonitoring.Memory.Percent.Average'
    ) {
      maxValue = 100;
    } else {
      if (maxValue < 100) {
        maxValue = 100;
      } else {
        maxValue += 20 - (maxValue % 20);
      }
    }

    switch (this.metric) {
      case 'Aruba.CloudMonitoring.CPU.Average':
      case 'Aruba.CloudMonitoring.Memory.Percent.Average':
        yAxisUnit = this.translocoService.translate(
          'OBSERVABILITY_FILE.CHART.METRIC.USED'
        );
        scale = true;
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.PERCENTAGE'
        );
        break;
      case 'Aruba.CloudMonitoring.CPU.Mhz.Average':
        yAxisUnit = this.translocoService.translate(
          'OBSERVABILITY_FILE.CHART.METRIC.USED_MHZ'
        );
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.MHZ'
        );
        break;
      case 'Aruba.CloudMonitoring.Memory.Average':
        yAxisUnit = this.translocoService.translate(
          'OBSERVABILITY_FILE.CHART.METRIC.USED_GB'
        );
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.GB'
        );
        break;
      case 'Aruba.CloudMonitoring.Memory.Size':
        yAxisUnit = this.translocoService.translate(
          'OBSERVABILITY_FILE.CHART.METRIC.ASSIGNED'
        );
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.GB'
        );
        break;
      case 'Aruba.CloudMonitoring.Net.Average':
        yAxisUnit = this.translocoService.translate(
          'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
        );
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.KBS'
        );
        break;
      case 'Aruba.CloudMonitoring.Net.Incoming':
      case 'Aruba.CloudMonitoring.Net.Outgoing':
        yAxisUnit =
          this.alert.serviceTypology == Datasource.Vpc ||
          this.alert.serviceTypology == Datasource.Cloud
            ? this.translocoService.translate(
                'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_I/O'
              )
            : this.translocoService.translate(
                'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
              );
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.KBS'
        );
        break;
      case 'Aruba.CloudMonitoring.Disk.Usage.Average':
        yAxisUnit = this.translocoService.translate(
          'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
        );
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.KBS'
        );
        break;
      case 'Aruba.CloudMonitoring.Disk.Bytes':
      case 'Aruba.CloudMonitoring.Disk.Bytes.Read':
      case 'Aruba.CloudMonitoring.Disk.Bytes.Write':
        yAxisUnit =
          this.alert.serviceTypology == Datasource.Vpc ||
          this.alert.serviceTypology == Datasource.Cloud
            ? this.translocoService.translate(
                'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_R/W'
              )
            : this.translocoService.translate(
                'OBSERVABILITY_FILE.CHART.METRIC.DISK_I/O'
              );
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.KBS'
        );
        break;
      case 'Aruba.CloudMonitoring.Disk.Latency.Average':
        yAxisUnit = this.translocoService.translate(
          'OBSERVABILITY_FILE.CHART.METRIC.LATENCY'
        );
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.MS'
        );
        break;
      case 'Aruba.CloudMonitoring.Disk.Request':
      case 'Aruba.CloudMonitoring.Disk.Request.Read':
      case 'Aruba.CloudMonitoring.Disk.Request.Write':
        yAxisUnit = this.translocoService.translate(
          'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_R/W'
        );
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.KBS'
        );
        break;
      case 'Aruba.CloudMonitoring.Net.Errors':
      case 'Aruba.CloudMonitoring.Net.Errors.Incoming':
      case 'Aruba.CloudMonitoring.Net.Errors.Outgoing':
        yAxisUnit = this.translocoService.translate(
          'OBSERVABILITY_FILE.CHART.METRIC.ERRORS_I/O'
        );
        this.unit = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.NUM'
        );
        break;
      default:
        this.unit = '';
    }
    yAxisUnit = this.translocoService.translate(
      'OBSERVABILITY_FILE.ALERTS.METRIC.' + this.metric.toUpperCase()
    );

    DTOS = [
      {
        metricType:
          (this.alert?.resourceTypology as string) == 'NETWORK'
            ? 'net'
            : this.alert.resourceTypology,
        datasets: datasets,
        yAxisUnit: yAxisUnit,
        scale,
        maxValue
      }
    ];
    this.chartDataWrapper = DTOS[0];
  }

  mapResourceTypology(typology: string) {
    return this.translocoService.translate(
      'OBSERVABILITY_FILE.ALERTS.TYPOLOGY.' + typology.toUpperCase()
    );
  }

  mapCategory(value: string) {
    let tmpCategory = '';
    switch (value) {
      case Datasource.Observability:
        tmpCategory = CategoryName.Container;
        break;
      case Datasource.Computing:
        tmpCategory = CategoryName.Compute;
        break;
    }
    return tmpCategory;
  }

  mapResource(value: string) {
    return this.translocoService.translate(
      this.resourceOption.find((item) => item.value == value)?.label || ''
    );
  }

  optionalLink(value: string = '') {
    let url = '';
    let navigationExtras = {};
    let resource;

    /* let resource;  = this.alertService.activeServices.find(
      (item: ActiveServices) => item.resourceName == value
    ); */

    if (value) {
      resource = this.alertService.activeServices.find(
        (item: ActiveServices) => item.resourceName == value
      );
    } else {
      resource = this.alertService.activeServices.find(
        (item: ActiveServices) =>
          item.resourceId ==
          (this.alert.clusterTypology &&
          (this.alert.clusterTypology == 'node' ||
            this.alert.clusterTypology == 'nodePool')
            ? this.alert.cluster
            : this.alert.resourceId)
      );
    }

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

  emitQueryParams(event: any) {
    let field = this.queryParams.find((item) => item.field == 'type');
    if (field) {
      field.value = event.type;
    } else {
      this.queryParams.push({field: 'type', value: event.type});
    }
    this.alertService.getExportChartByDeploymentId(
      this.alert.serviceName,
      this.alert.resourceId,
      this.queryParams,
      this.alert.serviceTypology,
      this.startDate,
      this.endDate,
      this.alert.metric,
      this.alert.serviceTypology == 'vpc'
        ? this.alert.resourceId.toString()
        : ''
    );
  }

  openRuleLink() {
    this.router.navigate([
      'observability/monitoring/performance/alerts/alert-details/alertId/' +
        this.alert.eventId
    ]);
  }

  ngOnDestroy() {
    this.breadcrumbService.setBreadcrumb([]);
    while (this.subscription.length > 0) {
      this.subscription[0].unsubscribe();
      this.subscription.splice(0, 1);
    }
  }
}
