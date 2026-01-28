import {Injectable, inject} from '@angular/core';
import {Observable} from 'rxjs';
import {Configuration, Filter, HttpBaseService, ListItem} from 'shared-lib';
import {
  Alert,
  AlertReceived,
  AlertResponse,
  UserInfo
} from '../../models/alert.model';
import {ActiveServices} from '../../models/common.models';
import {
  CPUmetricConfigsAlerts,
  DISKmetricConfigsAlerts,
  MEMORYmetricConfigsAlerts,
  NETWORKmetricConfigsAlerts
} from '../../models/const/const';
import {Datasource} from '../../models/observability.enum';
import {MetricConfig} from '../../views/observability/resource-container/manage-resources/model/model';
import {Urls} from './urls';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private readonly http = inject(HttpBaseService);

  activeServices: ActiveServices[];
  createdResponse: AlertResponse[];
  receivedResponse: AlertReceived[];
  alertRuleFromAlertReceived: AlertResponse;
  selectedAlert: AlertResponse | null;
  receivedSelectedAlert: AlertReceived | null;
  userInfo: UserInfo;
  alertTypology: string;
  projectId: string = '*';

  opaData: any[] = [
    {
      key: 'manage',
      disabled: false
    },
    {
      key: 'activate/deactivate',
      disabled: false
    },
    {
      key: 'delete',
      disabled: false
    }
  ];

  getAlerts(filters: any, projectId: string): Observable<any> {
    const url = `${Urls().MONITORING_SERVICE.getAlerts(
      projectId
    )}/search?api-version=1.0${filters}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getAlertByID(id: string, projectId: string): Observable<any> {
    const url = `${Urls().MONITORING_SERVICE.getAlerts(
      projectId
    )}/${id}?api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getReceivedAlertByID(id: string, projectId: string): Observable<any> {
    const url = `${Urls().MONITORING_SERVICE.getReceivedAlerts(
      projectId
    )}/${id}?api-version=1.0`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  getReceivedAlerts(filters: any, projectId: string): Observable<any> {
    const url = `${Urls().MONITORING_SERVICE.getReceivedAlerts(
      projectId
    )}/search?api-version=1.0${filters}`;
    return this.http.getObserve(url, {observe: 'response'});
  }

  createAlerts(obj: any, projectId: string) {
    const url = `${Urls().MONITORING_SERVICE.getAlerts(
      projectId
    )}?api-version=1.0`;
    return this.http.post(url, obj);
  }

  editAlerts(obj: any, id: string, projectId: string) {
    const url = `${Urls().MONITORING_SERVICE.getAlerts(
      projectId
    )}?alertRulesId=${id}&api-version=1.0`;
    return this.http.put(url, obj);
  }

  deleteCreatedAlert(id: string, projectId: string) {
    return this.http.delete(
      `${Urls().MONITORING_SERVICE.getAlerts(projectId)}/${id}?api-version=1.0`
    );
  }

  setQueryFilters(page: number, limit: number, filterData: any, old?: boolean) {
    //DA ELIMINARE
    let filters = '';
    if (filterData.startDate) {
      filters +=
        '&filter=timestamp:between(["' +
        encodeURIComponent(filterData.startDate) +
        '","' +
        encodeURIComponent(filterData.endDate) +
        '"])';
    }
    filterData.filters.forEach((element: any) => {
      filters +=
        '&filter=' +
        element.Filter +
        (element.Values &&
        element.Values.From != null &&
        element.Values.From != undefined
          ? ':between(' +
            encodeURIComponent('["' + element.Values.From) +
            '","' +
            encodeURIComponent(element.Values.To + '"]') +
            ')'
          : ':eq("' + element.Values + '")');
    });
    if (filterData.sorts.length) {
      filters +=
        '&sort="' +
        filterData.sorts[0].prop +
        ':' +
        filterData.sorts[0].dir +
        '"';
    }
    if (filterData.search) {
      filters += '&filter=fulltextsearch:eq("' + filterData.search + '")';
    }
    return `&offset=${page}&limit=${limit}${filters}`;
  }

  getMetricLabel(item: Alert | AlertReceived) {
    let metricConfig: MetricConfig;
    let serviceCategoryConfig: ListItem[];
    switch (item?.resourceTypology as string) {
      case 'CPU':
        metricConfig = CPUmetricConfigsAlerts;
        break;
      case 'NETWORK':
        metricConfig = NETWORKmetricConfigsAlerts;
        break;
      case 'MEMORY':
        metricConfig = MEMORYmetricConfigsAlerts;
        break;
      case 'DISK':
        metricConfig = DISKmetricConfigsAlerts;
        break;
      default:
        metricConfig = CPUmetricConfigsAlerts;
        break;
    }

    switch (item?.serviceTypology) {
      case 'observability':
        serviceCategoryConfig = metricConfig.observability;
        break;
      case 'cloud':
        serviceCategoryConfig = metricConfig.cloud;
        break;
      case 'vpc':
        serviceCategoryConfig = metricConfig.vpc;
        break;
      case 'computing':
        serviceCategoryConfig = metricConfig.computing;
        break;
      case Datasource.vpnTunnels:
        serviceCategoryConfig = metricConfig.vpnTunnels;
        break;
      default:
        serviceCategoryConfig = metricConfig.observability;
        break;
    }

    return serviceCategoryConfig;
  }

  getExportChartByDeploymentId(
    resourceName: string,
    deploymentId: string,
    queryParams: Filter[],
    dataSource: any,
    startDate: string,
    endDate: string,
    metric: string,
    vm?: string
  ): void {
    let typology = '';
    switch (dataSource) {
      case 'vpc':
        typology = 'vpc';
        break;
      case 'cloud':
        typology = 'cloud_pro';
        break;
      case 'observability':
        typology = 'k8s';
        break;
      case 'computing':
        typology = 'cloudserver';
        break;
      default:
        typology = 'k8s';
    }
    let queryParamsToSend = structuredClone(queryParams);
    let endDateParam = queryParamsToSend.find(
      (item: Filter) => item.field == 'EndDate'
    );
    if (endDateParam)
      queryParamsToSend.splice(queryParamsToSend.indexOf(endDateParam), 1);
    let startDateParam = queryParamsToSend.find(
      (item: Filter) => item.field == 'StartDate'
    );
    if (startDateParam)
      queryParamsToSend.splice(queryParamsToSend.indexOf(startDateParam), 1);
    let intervalIndex = queryParamsToSend.find(
      (item: Filter) => item.field == 'Interval'
    );
    if (intervalIndex)
      queryParamsToSend.splice(queryParamsToSend.indexOf(intervalIndex), 1);
    let filter = '';
    let type = queryParamsToSend.find((item: Filter) => item.field == 'type');
    let typeValue = type?.value;

    queryParamsToSend.forEach((item: any) => {
      if (item.field == 'deploymentID' || item.field == 'type') {
        // filter += '&filter=objectId:in(["' + item.value + '"])';
      } else if (item.field == 'nodepool_name') {
        filter +=
          '&filter=nodepoolName:in' +
          encodeURIComponent('(["') +
          item.value +
          encodeURIComponent('"])');
      } else if (item.field == 'node_name') {
        filter +=
          '&filter=nodeName:in' +
          encodeURIComponent('([') +
          item.value +
          encodeURIComponent('])');
      } else {
        filter +=
          '&filter=' +
          item.field +
          encodeURIComponent(':eq("') +
          item.value +
          encodeURIComponent('")');
      }
    });

    let idIndex = queryParamsToSend.find(
      (item: Filter) => item.field == 'deploymentID'
    );
    let id = '';
    if (idIndex) {
      id = idIndex.value as string;
      queryParamsToSend.splice(queryParamsToSend.indexOf(idIndex), 1);
    }

    // let deploymentIdString = '[';
    filter += '&filter=objects:in' + encodeURIComponent('([');
    if (dataSource != Datasource.Observability) {
      if (dataSource == Datasource.Vpc) {
        vm?.split(',').forEach((item) => (filter += '"' + item + '",'));
        if (filter.length > 1) filter = filter.substring(0, filter.length - 1);
      } else {
        deploymentId
          .split(',')
          .forEach((item) => (filter += '"' + item + '",'));
        if (filter.length > 1) filter = filter.substring(0, filter.length - 1);
      }
    } else {
      filter += '"' + id + '"';
    }
    filter += encodeURIComponent('])');
    filter += '&filter=resourcesName:in' + encodeURIComponent('([');
    if (dataSource == Datasource.Vpc) {
      vm?.split(',').forEach((item) => (filter += '"' + item + '",'));
      if (filter.length > 1) filter = filter.substring(0, filter.length - 1);
    } else {
      resourceName.split(',').forEach((item) => (filter += '"' + item + '",'));
      if (filter.length > 1) filter = filter.substring(0, filter.length - 1);
    }
    filter += encodeURIComponent('])');
    filter += '&filter=provider:eq("' + typology + '")';
    filter += '&filter=resource:eq("' + metric + '")';
    filter +=
      '&filter=metricsDate:between' +
      encodeURIComponent('(["') +
      encodeURIComponent(startDate) +
      encodeURIComponent('","') +
      encodeURIComponent(endDate) +
      encodeURIComponent('"])');
    const url = new URL(
      `${
        Configuration.host + Urls().MONITORING_SERVICE.exportChart
      }?api-version=1.0&type=${typeValue}${filter}&offset=0&limt=8`
    );
    try {
      window.open(url);
    } catch (e) {
      console.log('Error download Excel:', e);
    }
  }
}
