import {Component, Input, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {AruButtonInterface} from '@morningstar/morningstar/elements';
import {TranslocoModule} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {BreadcrumbItem, BreadcrumbService, SharedLibModule} from 'shared-lib';
import {VPCData} from '../../observability/resource-container/manage-resources/model/model';

@Component({
  selector: 'aru-observability-summary-card',
  templateUrl: './summary-card.component.html',
  styleUrls: ['./summary-card.component.scss'],
  imports: [TranslocoModule, SharedLibModule]
})
export class SummaryCardComponent {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private breadcrumbService = inject(BreadcrumbService);

  @Input() entrie: any;
  isOpen: boolean = false;

  dataSource!: any;
  routeSubscription!: Subscription;
  fileName: string = '';

  buttons: AruButtonInterface[] = [
    {
      id: '1',
      text: 'Vai al monitoraggio',
      skin: 'primary',
      hasBackground: true,
      kind: 'outline'
    }
  ];

  breadcrumbItems: BreadcrumbItem[] = [];

  ngOnInit() {
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;

      this.fileName = this.dataSource.dataSource.toUpperCase();
    });

    if (this.router.url === '/observability/monitoring/performance/virtual-private-cloud') {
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
    }
  }

  navigateToMonitoring() {
    let vpcData: VPCData = {
      name: this.entrie.name,
      privateCloudOrganizationID: this.entrie.privateCloudOrganizationID,
      region: this.entrie.region
    };

    localStorage.setItem('vpcData', JSON.stringify(vpcData));

    this.router.navigate(
      [
        `observability/monitoring/performance/virtual-private-cloud/vpcid/${this.entrie.privateCloudOrganizationID.toString()}/vpc/${
          this.entrie.name
        }`
      ],
      {state: {vpcSelected: this.entrie}}
    );
  }

  ngOnDestroy(): void {
    this.breadcrumbService.setBreadcrumb([]);
  }
}
