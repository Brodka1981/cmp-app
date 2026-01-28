import {Component, inject} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {
  BreadcrumbComponent,
  BreadcrumbItem,
  ButtonComponent,
  NavigationService,
  SectionHeaderComponent
} from 'shared-lib';
import {ExportService} from '../../../../core/services/export-service';
import {OperationService} from '../../../../core/services/operation-service/operation.service';
import {Charge} from '../model/charge.model';
import {Event} from '../model/eventsType';
import {ResourceDetailCardComponent} from './resource-detail-card/resource-detail-card.component';

@Component({
  selector: 'aru-auditing-resource-detail-container',
  templateUrl: './resource-detail-container.component.html',
  styleUrls: ['./resource-detail-container.component.scss'],
  imports: [
    TranslocoModule,
    BreadcrumbComponent,
    ButtonComponent,
    SectionHeaderComponent,
    ResourceDetailCardComponent
  ]
})
export class ResourceDetailContainerComponent {
  private router = inject(Router);
  private translocoService = inject(TranslocoService);
  private navigationService = inject(NavigationService);
  private exportService = inject(ExportService);
  private operationService = inject(OperationService);

  charge!: Charge;
  breadcrumbItems: BreadcrumbItem[] = [];
  log!: Event;
  tab: boolean = false;
  contentStart = {
    symbol: 'arrow-left'
  };

  constructor() {
    if (this.exportService.logDetail) {
      this.charge = this.log = this.exportService.logDetail;
    } else {
      let id =
        this.router.url.split('/')[this.router.url.split('/').length - 1];

      this.operationService.getEventById(id.toString()).subscribe((resp) => {
        this.charge = resp.values[0];
        this.charge.severityLevelDetails = {
          state: {
            skin: this.charge.severityLevel == 'Error' ? 'danger' : 'info',
            text: this.charge.severityLevel
          }
        };
        // this.charge.severityLevelDetails.state.text = this.charge.severityLevel;
        this.log = resp.values[0];
      });
      //    this.operationService.
    }
    // const state = this.router.getCurrentNavigation()?.extras.state;
    // if (state?.['resource']) {
    //   this.charge = state['resource'];
    //   this.log = state['resource'];
    //   // } else {
    //   //   this.charge = JSON.parse(localStorage.getItem('resource')!).modified;
    //   //   this.log = JSON.parse(localStorage.getItem('resource')!).original;
    // }
    this.setBreadcrumb();
  }

  setBreadcrumb() {
    this.tab = !this.router.url.includes('auditing');
    if (!this.tab) {
      this.breadcrumbItems = [
        {
          label: this.translocoService.translate(
            `AUDITING_FILE.AUDITING.TITLE`
          ),
          url: '/auditing',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `AUDITING_FILE.AUDITING.CHARGE_DETAIL.TITLE`
          ),
          url: '',
          queryParams: {},
          active: true
        }
      ];
    }
  }

  goToBack() {
    this.navigationService.goBack('/auditing');
  }
}
