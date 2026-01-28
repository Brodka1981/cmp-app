import {HttpClient} from '@angular/common/http';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  EventEmitter,
  Output,
  inject
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {
  BreadcrumbItem,
  BreadcrumbService,
  CmpLegacyService,
  SharedLibModule
} from 'shared-lib';
import {ObservabilityService} from '../../core/services/observability.service';
import {Datasource} from '../../models/observability.enum';
import {
  VPCCard,
  VPCCardResponse
} from '../observability/resource-container/manage-resources/model/model';
import {SummaryCardComponent} from './summary-card/summary-card.component';

@Component({
  selector: 'aru-observability-entry-card',
  templateUrl: './entry-card.component.html',
  styleUrls: ['./entry-card.component.scss'],
  imports: [TranslocoModule, SharedLibModule, SummaryCardComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class EntryCardComponent {
  private router = inject(Router);
  private http = inject(HttpClient);
  private observabilityService = inject(ObservabilityService);
  private route = inject(ActivatedRoute);
  private readonly translocoService = inject(TranslocoService);
  private breadcrumbService = inject(BreadcrumbService);
  private legacyService = inject(CmpLegacyService);

  @Output() sendDataToSummary = new EventEmitter<any>();

  dataSource!: any;
  routeSubscription!: Subscription;
  vpcName: string;
  fileName: string = '';

  entries: VPCCard[] = [];
  creditManagementLink: string = '';
  breadcrumbItems: BreadcrumbItem[] = [];

  ngOnInit() {
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;
      this.fileName = this.dataSource.dataSource.toUpperCase();
    });
    this.observabilityService
      .getCardDetail(this.dataSource.dataSource)
      .subscribe((resp: VPCCardResponse) => {
        if (resp && (resp as unknown as VPCCard[]).length) {
          this.entries = resp as unknown as VPCCard[];
        } else if (resp) {
          this.entries = resp.values;
        }

        if (this.entries && this.entries.length > 0 && this.entries[0].childs) {
          if (this.route.snapshot.params['position']) {
            this.router.navigate([
              'observability/monitoring/performance/cloud-pro/position/' +
                this.entries[0].id +
                '/cloud-pro/' +
                this.entries[0].childs[0].id
            ]);
          } else {
            this.router.navigate([
              'observability/monitoring/performance/cloud-pro/cloud-pro'
            ]);
          }
        }

        if (
          this.router.url === '/observability/monitoring/performance/virtual-private-cloud'
        ) {
          this.breadcrumbItems = [
            {
              label: 'OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE',
              url: '/observability/monitoring/performance',
              queryParams: {},
              active: false
            },
            {
              label: 'OBSERVABILITY_FILE.VPC.TITLE',
              url: '',
              queryParams: {},
              active: true
            }
          ];
          this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
        } else if (this.router.url === '/observability/monitoring/performance/cloud-pro') {
          this.breadcrumbItems = [
            {
              label: 'OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE',
              url: '/observability/monitoring/performance',
              queryParams: {},
              active: false
            },
            {
              label: 'OBSERVABILITY_FILE.CLOUD.TITLE',
              url: '',
              queryParams: {},
              active: true
            }
          ];
          this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
        }
      });

    this.entries.sort((a, b) => a.name.localeCompare(b.name));
    this.sendDataToSummary.emit(this.entries);
  }

  navigate() {
    if (this.dataSource.dataSource == Datasource.Vpc) {
      this.legacyService.goToLegacy(
        `https://admin.dc7.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=7&ss=True&ssocurrentservice=CloudComputing&path=Manage-PrivateCloud-PrivateCloudList.aspx`
      );
    } else if (this.dataSource.dataSource === Datasource.Cloud) {
      this.legacyService.goToLegacy(
        `https://admin.dc7.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=7&ss=True&ssocurrentservice=CloudComputing&path=Manage-Server-ServerList.aspx?ServerType=Pro`
      );
    }
  }

  ngOnDestroy() {
    this.routeSubscription.unsubscribe();
    this.breadcrumbService.setBreadcrumb([]);
  }
}
