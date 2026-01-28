import {Routes} from '@angular/router';
import {ConfirmGuard} from 'shared-lib';
import {Datasource} from '../models/observability.enum';
import {AlertsDetailComponent} from '../views/alerts/alerts-detail/alerts-detail.component';
import {AlertsComponent} from '../views/alerts/alerts.component';
import {NewAlertComponent} from '../views/alerts/new-alert/new-alert.component';
import {ReceivedAlertsDetailComponent} from '../views/alerts/received-alerts-list/received-alerts-detail/received-alerts-detail.component';
import {ObservabilityListComponent} from '../views/observability-list/observability-list.component';
import {ObservabilityComponent} from '../views/observability/observability.component';
import {EntryCardComponent} from '../views/vpc-entry-card/entry-card.component';
import { AvailabilityComponent } from '../views/availability/availability.component';
export const APP_ROUTES: Routes = [
  {
    path: 'monitoring/performance',
    component: ObservabilityListComponent
  },
  {
    path: 'monitoring/availability',
    component: AvailabilityComponent
  },
  {
    path: 'monitoring/performance/container',
    data: {dataSource: Datasource.Observability},
    component: ObservabilityComponent
  },
  {
    path: 'monitoring/performance/container/edit-alert/alertId/:idAlert',
    data: {dataSource: Datasource.Observability},
    component: NewAlertComponent
  },
  {
    path: 'monitoring/performance/container/alert-details/alertId/:idAlert',
    data: {dataSource: Datasource.Observability},
    component: AlertsDetailComponent
  },
  {
    path: 'monitoring/performance/container/received-alert-details/:idAlert',
    data: {dataSource: Datasource.Observability},
    component: ReceivedAlertsDetailComponent
  },
  /* {
    path: `monitoring/performance/${_.kebabCase(Datasource.vpnTunnels)}`,
    data: {dataSource: Datasource.vpnTunnels},
    component: ObservabilityComponent
  },
  {
    path: `monitoring/performance/${_.kebabCase(
      Datasource.vpnTunnels
    )}/edit-alert/alertId/:idAlert`,
    data: {dataSource: Datasource.vpnTunnels},
    component: NewAlertComponent
  },
  {
    path: `monitoring/performance/${_.kebabCase(Datasource.vpnTunnels)}/create-new-alert`,
    data: {dataSource: Datasource.vpnTunnels},
    component: NewAlertComponent,
    canDeactivate: [ConfirmGuard]
  },
  {
    path: `monitoring/performance/${_.kebabCase(
      Datasource.vpnTunnels
    )}/alert-details/alertId/:idAlert`,
    data: {dataSource: Datasource.vpnTunnels},
    component: AlertsDetailComponent
  },
  {
    path: `monitoring/performance/${_.kebabCase(
      Datasource.vpnTunnels
    )}/received-alert-details/:idAlert`,
    data: {dataSource: Datasource.vpnTunnels},
    component: ReceivedAlertsDetailComponent
  }, */
  {
    path: 'monitoring/performance/virtual-private-cloud',
    data: {dataSource: 'vpc'},
    loadComponent: () => import('../views/vpc-entry-card/entry-card.component').then(m => m.EntryCardComponent)
  },
  {
    path: 'monitoring/performance/virtual-private-cloud/vpcid/:id/vpc/:name',
    data: {dataSource: Datasource.Vpc},
    component: ObservabilityComponent
  },
  {
    path: 'monitoring/performance/virtual-private-cloud/vpcid/:id/vpc/:name/alert-details/alertId/:idAlert',
    data: {dataSource: Datasource.Vpc},
    component: AlertsDetailComponent
  },
  {
    path: 'monitoring/performance/virtual-private-cloud/vpcid/:id/vpc/:name/edit-alert/alertId/:idAlert',
    data: {dataSource: Datasource.Vpc},
    component: NewAlertComponent
  },
  {
    path: 'monitoring/performance/virtual-private-cloud/vpcid/:id/vpc/:name/received-alert-details/:idAlert',
    data: {dataSource: Datasource.Vpc},
    component: ReceivedAlertsDetailComponent
  },
  {
    path: 'monitoring/performance/cloud-pro',
    data: {dataSource: 'cloud'},
    loadComponent: () => import('../views/vpc-entry-card/entry-card.component').then(m => m.EntryCardComponent)
  },
  {
    path: 'monitoring/performance/cloud-pro/cloud-pro',
    data: {dataSource: Datasource.Cloud},
    component: ObservabilityComponent
  },
  {
    path: 'monitoring/performance/cloud-pro/position/:position/cloud-pro/:id',
    data: {dataSource: Datasource.Cloud},
    component: ObservabilityComponent
  },
  {
    path: 'monitoring/performance/cloud-pro/position/:position/cloud-pro/:id/edit-alert/alertId/:idAlert',
    data: {dataSource: Datasource.Cloud},
    component: NewAlertComponent
  },
  {
    path: 'monitoring/performance/cloud-pro/position/:position/cloud-pro/:id/alert-details/alertId/:idAlert',
    data: {dataSource: Datasource.Cloud},
    component: AlertsDetailComponent
  },
  {
    path: 'monitoring/performance/cloud-pro/cloud-pro/edit-alert/alertId/:idAlert',
    data: {dataSource: Datasource.Cloud},
    component: NewAlertComponent
  },
  {
    path: 'monitoring/performance/cloud-pro/cloud-pro/alert-details/alertId/:idAlert',
    data: {dataSource: Datasource.Cloud},
    component: AlertsDetailComponent
  },
  {
    path: 'monitoring/performance/cloud-pro/cloud-pro/received-alert-details/:idAlert',
    data: {dataSource: Datasource.Cloud},
    component: ReceivedAlertsDetailComponent
  },
  {
    path: 'monitoring/performance/computing',
    data: {dataSource: Datasource.Computing},
    component: ObservabilityComponent
  },
  {
    path: 'monitoring/performance/computing/edit-alert/alertId/:idAlert',
    data: {dataSource: Datasource.Computing},
    component: NewAlertComponent
  },
  {
    path: 'monitoring/performance/computing/alert-details/alertId/:idAlert',
    data: {dataSource: Datasource.Computing},
    component: AlertsDetailComponent
  },
  {
    path: 'monitoring/performance/computing/received-alert-details/:idAlert',
    data: {dataSource: Datasource.Computing},
    component: ReceivedAlertsDetailComponent
  },
  {
    path: 'monitoring/performance/alerts',
    data: {dataSource: Datasource.Alerts},
    component: AlertsComponent
  },
  {
    path: 'monitoring/performance/alerts/create-new-alert',
    data: {dataSource: Datasource.Alerts},
    component: NewAlertComponent,
    canDeactivate: [ConfirmGuard]
  },
  {
    path: 'monitoring/performance/computing/create-new-alert',
    data: {dataSource: Datasource.Computing},
    component: NewAlertComponent,
    canDeactivate: [ConfirmGuard]
  },
  {
    path: 'monitoring/performance/container/create-new-alert',
    data: {dataSource: Datasource.Observability},
    component: NewAlertComponent,
    canDeactivate: [ConfirmGuard]
  },
  {
    path: 'monitoring/performance/cloud-pro/cloud-pro/create-new-alert',
    data: {dataSource: Datasource.Cloud},
    component: NewAlertComponent,
    canDeactivate: [ConfirmGuard]
  },
  {
    path: 'monitoring/performance/virtual-private-cloud/vpcid/:id/vpc/:name/create-new-alert',
    data: {dataSource: Datasource.Vpc},
    component: NewAlertComponent,
    canDeactivate: [ConfirmGuard]
  },
  {
    path: 'monitoring/performance/alerts/edit-alert/alertId/:idAlert',
    data: {dataSource: Datasource.Edit},
    component: NewAlertComponent,
    canDeactivate: [ConfirmGuard]
  },
  {
    path: 'monitoring/performance/alerts/alert-details/alertId/:idAlert',
    data: {dataSource: Datasource.Alerts},
    component: AlertsDetailComponent
  },
  {
    path: 'monitoring/performance/alerts/received-alert-details/:idAlert',
    data: {dataSource: Datasource.Alerts},
    component: ReceivedAlertsDetailComponent
  },
  {
    path: '**',
    redirectTo: '' /**redirect to communication */
  }
];
