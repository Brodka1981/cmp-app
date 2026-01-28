import {HttpClient, HttpResponse} from '@angular/common/http';
import {
  ChangeDetectorRef,
  Component,
  Input,
  OnDestroy,
  inject
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoService} from '@ngneat/transloco';
import * as _ from 'lodash';
import {Subscription, tap} from 'rxjs';
import {
  BreadcrumbItem,
  BreadcrumbService,
  CmpLegacyService,
  KnowledgeBaseService
} from 'shared-lib';
import {AlertService} from '../../core/services/alerts.service';
import {MfeData} from '../../models/mfeDataType';
import {Datasource, ResourceName} from '../../models/observability.enum';
import {BreadcrumbPath} from './breadcrumb.model';
import {VPCData} from './resource-container/manage-resources/model/model';

@Component({
  selector: 'cmp-pilot-observability',
  templateUrl: './observability.component.html',
  styleUrls: ['./observability.component.scss'],
  standalone: false
})
export class ObservabilityComponent implements OnDestroy {
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);
  private breadcrumbService = inject(BreadcrumbService);
  private translocoService = inject(TranslocoService);
  private router = inject(Router);
  private cd = inject(ChangeDetectorRef);
  private alertService = inject(AlertService);
  private kbService = inject(KnowledgeBaseService);
  private legacyService = inject(CmpLegacyService);

  @Input() data: MfeData;
  dataSource!: any;
  routeSubscription!: Subscription;
  vpcName: string;
  fileName: string = '';
  breadcrumbItems: BreadcrumbItem[] = [];
  breadcrumbPath = BreadcrumbPath;
  title: string = '';
  showTitle: boolean = true;
  showAlert: boolean = false;
  showTitleName: string = '';
  vpcSelected: VPCData;
  creditManagementLink: string = '';
  kb: string = '';
  id: string;
  vpcData = JSON.parse(localStorage.getItem('vpcData') as string);
  btnCreateAlert: any;
  tmpResourceTypology: string;

  constructor() {
    const translocoService = this.translocoService;

    this.btnCreateAlert = {
      key: 'create',
      disabled: true
    };

    this.vpcSelected = this.router.getCurrentNavigation()?.extras?.state?.[
      'vpcSelected'
    ]
      ? this.router.getCurrentNavigation()?.extras?.state?.['vpcSelected']
      : {
          name: this.route.snapshot.params['name'] || '',
          privateCloudOrganizationID: this.route.snapshot.params['id'],
          region: this.route.snapshot.params['position'] || ''
        };

    this.router.events.subscribe(() => {
      const urlSegments = this.router.url
        .split('/')
        .filter((segment) => segment !== '');
      const currentUrl = '/' + urlSegments.join('/');

      if (currentUrl.includes('alert')) {
        return;
      }

      let tmp;
      let breadcrumbItems;
      let findPath = structuredClone(
        BreadcrumbPath.find((item) => item.url == currentUrl)
      );

      if (findPath) {
        breadcrumbItems = findPath.breadcrumbItems?.map((item: any) => ({
          ...item
        }));
        tmp = breadcrumbItems.filter((item: any) => item.url == currentUrl);
        if (tmp && tmp[0]?.label && tmp[0]?.label?.includes('_NAME')) {
          tmp[0].label = translocoService.translate(
            'OBSERVABILITY_FILE.RESOURCE_NAME',
            {vpcName: this.vpcData.name}
          );
          this.showTitle = false;
          this.showTitleName = translocoService.translate(
            'OBSERVABILITY_FILE.RESOURCE_NAME',
            {vpcName: this.vpcData.name}
          );
          this.breadcrumbItems = breadcrumbItems;
        } else {
          if (!currentUrl.includes('create-new-alert')) {
            findPath.breadcrumbItems.splice(
              findPath.breadcrumbItems.length - 1,
              1
            );
            findPath.breadcrumbItems[
              findPath.breadcrumbItems.length - 1
            ].active = true;
          }
          this.breadcrumbItems = findPath.breadcrumbItems;
        }

        this.cd.detectChanges();
        this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
      } else
        for (const path of BreadcrumbPath) {
          if (currentUrl.startsWith(path.url)) {
            let breadcrumbItems = path.breadcrumbItems.map((item) => ({
              ...item
            }));

            if (currentUrl.includes('create-new-alert')) {
              breadcrumbItems.splice(1, 2);
              breadcrumbItems[2].url = `observability/monitoring/performance/virtual-private-cloud/vpcid/${this.vpcSelected?.privateCloudOrganizationID}/vpc/${this.vpcSelected?.name}`;
              breadcrumbItems[2].label = translocoService.translate(
                'OBSERVABILITY_FILE.RESOURCE_NAME',
                {vpcName: this.vpcData?.name}
              );
            } else {
              breadcrumbItems = breadcrumbItems.splice(0, 3);
            }
            let tmp = breadcrumbItems.filter((item) => item.active);
            if (
              tmp &&
              tmp[0]?.label &&
              tmp[0]?.label.includes('_NAME') &&
              !currentUrl.includes('create-new-alert')
            ) {
              tmp[0].label = translocoService.translate(
                'OBSERVABILITY_FILE.RESOURCE_NAME',
                {vpcName: this.vpcData?.name}
              );
              this.showTitle = false;
              this.showTitleName = translocoService.translate(
                'OBSERVABILITY_FILE.RESOURCE_NAME',
                {vpcName: this.vpcData?.name}
              );
            }
            this.breadcrumbItems = breadcrumbItems;

            this.cd.detectChanges();
            this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
            break;
          }
        }
    });
  }

  ngOnInit() {
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;
      this.vpcSelected = this.vpcSelected;
      this.fileName = this.dataSource.dataSource.toUpperCase();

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
        case Datasource.vpnTunnels:
          this.tmpResourceTypology = ResourceName.vpnTunnel;
          break;
        default:
          this.btnCreateAlert.disabled = true;
          break;
      }
      this.alertService.alertTypology = this.tmpResourceTypology;

      let filters =
        '&filter=services:eq("")&sort=' +
        encodeURIComponent('[]') +
        '&limit=50&offset=0';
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
                this.tmpResourceTypology == ResourceName.VirtualPrivateCloud
              ) {
                if (this.vpcSelected?.privateCloudOrganizationID) {
                  let tmp = httpResponse.body.ServicesResponse.filter(
                    (item: any) =>
                      item.resourceId ===
                        this.vpcSelected?.privateCloudOrganizationID.toString() &&
                      item.resourceTypology === this.tmpResourceTypology
                  );
                  this.btnCreateAlert.disabled =
                    !tmp ||
                    !tmp.some(
                      (item: any) =>
                        item.resourceChilds.length &&
                        item.resourceChilds.some(
                          (elem: any) =>
                            elem.resourceGranChilds &&
                            elem.resourceGranChilds.length
                        )
                    );
                } else {
                  let tmp = httpResponse.body.ServicesResponse.filter(
                    (item: any) =>
                      item.resourceTypology === this.tmpResourceTypology
                  );
                  this.btnCreateAlert.disabled =
                    !tmp ||
                    !tmp.some(
                      (item: any) =>
                        item.resourceChilds.length &&
                        item.resourceChilds.some(
                          (elem: any) =>
                            elem.resourceGranChilds &&
                            elem.resourceGranChilds.length
                        )
                    );
                }
              } else {
                this.btnCreateAlert.disabled =
                  !httpResponse.body.ServicesResponse.some(
                    (item: {resourceTypology: string}) =>
                      item.resourceTypology === this.tmpResourceTypology
                  );
              }
            } else {
              this.btnCreateAlert.disabled = true;
            }
            this.cd.detectChanges();
          })
        )
        .subscribe();

      if (this.dataSource.dataSource === 'vpc') {
        this.showAlert = true;
        //this.creditManagementLink = 'https://admin.services.cloud.it/Login.aspx'; //`https://admin.${dc}.computing.cloud.it/Manage/PrivateCloud/PrivateCloudDetails.aspx?id=${this.vpcData.privateCloudOrganizationID}`;
      } else if (this.dataSource.dataSource === 'cloud') {
        this.showAlert = true;
        //this.creditManagementLink = 'https://admin.services.cloud.it/Login.aspx'; //`https://admin.${dc}.computing.cloud.it/Manage/Server/ServerList.aspx`;
      }
    });
  }

  submit(event: any) {
    let dc;
    switch (this.vpcData?.region) {
      case 'IT1':
        dc = 'dc1';
        break;
      case 'IT2':
        dc = 'dc2';
        break;
      case 'CZ1':
        dc = 'dc3';
        break;
      case 'FR1':
        dc = 'dc4';
        break;
      case 'DE1':
        dc = 'dc5';
        break;
      case 'UK1':
        dc = 'dc6';
        break;
      case 'PL1':
        dc = 'dc8';
        break;
      case 'IT3':
        dc = 'dc7';
        break;
      default:
        dc = 'dc1';
    }

    let tmpdc = dc.substring(dc.length - 1, dc.length);
    if (this.dataSource.dataSource == Datasource.Vpc) {
      this.legacyService.goToLegacy(
        `https://admin.${dc}.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=${tmpdc}&ss=True&ssocurrentservice=CloudComputing&path=Manage-PrivateCloud-PrivateCloudDetails.aspx?id=${this.vpcData.privateCloudOrganizationID}`
      );
    } else if (this.dataSource.dataSource === Datasource.Cloud) {
      this.legacyService.goToLegacy(
        `https://admin.${dc}.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=${tmpdc}&ss=True&ssocurrentservice=CloudComputing&path=Manage-Server-ServerList.aspx?ServerType=Pro`
      );
    }
  }

  navigateToKB() {
    if (this.dataSource.dataSource === Datasource.Observability) {
      this.kb = this.kbService.getKBLinkByID('KB_LinkObservabilityContainer');
    } else if (this.dataSource.dataSource === Datasource.Vpc) {
      this.kb = this.kbService.getKBLinkByID('KB_LinkObservabilityVpc');
    } else if (this.dataSource.dataSource === Datasource.Cloud) {
      this.kb = this.kbService.getKBLinkByID('KB_LinkObservabilityCloudPro');
    } else if (this.dataSource.dataSource === Datasource.Computing) {
      this.kb = this.kbService.getKBLinkByID('KB_LinkObservabilityCloudServer');
    } else if (this.dataSource.dataSource === Datasource.vpnTunnels) {
      this.kb = this.kbService.getKBLinkByID('KB_LinkObservabilityVpn');
    }
    window.open(this.kb, '_blank');
  }

  navigateToNewAlert() {
    let url: string = '';
    let resourceTypology = this.dataSource.dataSource;
    switch (resourceTypology) {
      case Datasource.Observability:
        url = 'observability/monitoring/performance/container/create-new-alert';
        break;
      case Datasource.Computing:
        url = 'observability/monitoring/performance/computing/create-new-alert';
        break;
      case Datasource.Cloud:
        url = 'observability/monitoring/performance/cloud-pro/cloud-pro/create-new-alert';
        break;
      case Datasource.Vpc:
        url = `observability/monitoring/performance/virtual-private-cloud/vpcid/${this.vpcSelected.privateCloudOrganizationID}/vpc/${this.vpcSelected.name}/create-new-alert`;
        break;
      case Datasource.vpnTunnels:
        url = `observability/monitoring/performance/${_.kebabCase(
          Datasource.vpnTunnels
        )}/create-new-alert`;
        break;
      default:
        url = `observability/monitoring/performance/${_.kebabCase(
          resourceTypology
        )}/create-new-alert`;
        break;
    }
    this.router.navigate([url]);
  }

  ngOnDestroy() {
    this.vpcName = '';
    this.routeSubscription.unsubscribe();
    this.breadcrumbService.setBreadcrumb([]);
  }
}
