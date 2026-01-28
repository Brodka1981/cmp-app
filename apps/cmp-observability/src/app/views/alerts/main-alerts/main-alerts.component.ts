import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Subscription} from 'rxjs';
import {AlertService} from '../../../core/services/alerts.service';

@Component({
  selector: 'aru-observability-main-alerts',
  templateUrl: './main-alerts.component.html',
  styleUrls: ['./main-alerts.component.scss'],
  standalone: false
})
export class MainAlertsComponent {
  private route = inject(ActivatedRoute);
  private alertService = inject(AlertService);

  dataSource: any;
  routeSubscription!: Subscription;
  fileName: string = '';
  btnCreateAlert: any;

  constructor() {
    this.btnCreateAlert = {
      key: 'create',
      disabled: false
    };
  }

  ngOnInit() {
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;
      this.fileName = this.dataSource.dataSource.toUpperCase();
    });
  }

  createNewAlert() {
    console.log('New alert create');
  }
}
