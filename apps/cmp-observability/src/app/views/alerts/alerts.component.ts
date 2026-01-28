import {HttpResponse} from '@angular/common/http';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectorRef,
  Component,
  Input,
  OnInit,
  inject
} from '@angular/core';
import {ActivatedRoute, NavigationExtras, Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {Subscription, tap} from 'rxjs';
import {
  BreadcrumbItem,
  BreadcrumbService,
  ButtonComponent,
  KnowledgeBaseService,
  SectionHeaderComponent
} from 'shared-lib';
import {AlertService} from '../../core/services/alerts.service';
import {CreatedAlertsListComponent} from './created-alerts-list/created-alerts-list.component';
import {ReceivedAlertsListComponent} from './received-alerts-list/received-alerts-list.component';

@Component({
  selector: 'aru-observability-alerts',
  templateUrl: './alerts.component.html',
  styleUrls: ['./alerts.component.scss'],
  imports: [
    TranslocoModule,
    SectionHeaderComponent,
    ButtonComponent,
    CreatedAlertsListComponent,
    ReceivedAlertsListComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AlertsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private alertService = inject(AlertService);
  private router = inject(Router);
  private cd = inject(ChangeDetectorRef);
  private breadcrumbService = inject(BreadcrumbService);
  private kbService = inject(KnowledgeBaseService);

  @Input() tabSelected: string;
  @Input() tmpResourceTypology: string;
  dataSource: any;
  routeSubscription!: Subscription;
  fileName: string = '';
  btnCreateAlert: any;
  resp: any;
  breadcrumbItems: BreadcrumbItem[] = [];

  constructor() {
    this.btnCreateAlert = {
      key: 'create',
      disabled: true
    };
  }

  ngOnInit() {
    //localStorage.removeItem('tmpResourceTypology');
    this.alertService.alertTypology = '';
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;
      this.fileName = this.dataSource.dataSource.toUpperCase();
    });

    this.router.events.subscribe(() => {
      const urlSegments = this.router.url
        .split('/')
        .filter((segment) => segment !== '');
      const currentUrl = '/' + urlSegments.join('/');
      if (currentUrl == '/observability/monitoring/performance/alerts') {
        this.breadcrumbItems = [
          {
            label: 'OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE',
            url: '/observability/monitoring/performance',
            queryParams: {},
            active: false
          },
          {
            label: `OBSERVABILITY_FILE.ALERTS.TITLE`,
            url: '/observability/monitoring/performance/alerts',
            queryParams: {},
            active: true
          }
        ];
        this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
      }
    });

    let filters =
      '&filter=services:eq("")&sort=' +
      encodeURIComponent('[]') +
      '&limit=50&offset=0';
    /* filters += '&sort=%5B%5D&limit=50&offset=0'; */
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
            this.btnCreateAlert.disabled = false;
          } else {
            this.btnCreateAlert.disabled = true;
          }
          this.cd.detectChanges();
        })
      )
      .subscribe();
  }

  navigateToNewAlert() {
    const navigationExtras: NavigationExtras = {
      state: {
        data: JSON.stringify(this.resp)
      }
    };
    this.router.navigate(['observability/monitoring/performance/alerts/create-new-alert']);
  }

  navigateToKB() {
    window.open(this.kbService.getKBLinkByID('KB_alertRules'), '_blank');
  }

  ngOnDestroy(): void {
    this.breadcrumbService.setBreadcrumb([]);
  }
}
