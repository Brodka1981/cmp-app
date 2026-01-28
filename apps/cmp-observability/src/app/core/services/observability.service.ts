import {Injectable, inject} from '@angular/core';
import {Observable} from 'rxjs';
import {
  Configuration,
  Filter,
  HttpBaseService,
  MetricResponse
} from 'shared-lib';
import {Datasource} from '../../models/observability.enum';
import {Urls} from './urls';

@Injectable({
  providedIn: 'root'
})
export class ObservabilityService {
  private readonly http = inject(HttpBaseService);

  getMetricsByDeploymentId(
    dataSource: string,
    queryParams: Filter[],
    startDate: string,
    endDate: string
  ): Observable<MetricResponse> {
    let queryParamsToSend = structuredClone(queryParams);
    let filter = '';
    let intervalIndex = queryParamsToSend.find(
      (item: Filter) => item.field == 'Interval'
    );
    if (intervalIndex)
      queryParamsToSend.splice(queryParamsToSend.indexOf(intervalIndex), 1);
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
    let typeIndex = queryParamsToSend.find(
      (item: Filter) => item.field == 'type'
    );
    if (typeIndex)
      queryParamsToSend.splice(queryParamsToSend.indexOf(typeIndex), 1);
    queryParamsToSend.forEach((item: any) => {
      if (item.field == 'deploymentID') {
        filter += '&filter=objectId:eq("' + item.value + '")';
      } else if (item.field == 'nodepool_name') {
        filter += '&filter=NodepoolName:in' + encodeURIComponent('([');
        if (Array.isArray(item.value)) {
          item.value.forEach((el: string) => (filter += '"' + el + '",'));
          if (filter.length > 1)
            filter = filter.substring(0, filter.length - 1);
        } else {
          filter += '"' + item.value + '"';
        }
        filter += encodeURIComponent('])');
      } else {
        filter += '&filter=' + item.field + ':eq("' + item.value + '")';
      }
    });
    filter +=
      '&filter=metricsDate:between' +
      encodeURIComponent(
        '(["' + startDateParam?.value + '","' + endDateParam?.value + '"])'
      );
    let idIndex = queryParamsToSend.find(
      (item: Filter) => item.field == 'deploymentID'
    );
    let id = '';
    if (idIndex) {
      id = idIndex.value as string;
      queryParamsToSend.splice(queryParamsToSend.indexOf(idIndex), 1);
    }

    let url = '';
    switch (dataSource) {
      case 'observability':
        url = 'k8s';
        //        return this.http.getwithParams<MetricResponse>(`${Urls().MONITORING_SERVICE.getMetrics}/${id}`, queryParamsToSend);
        break;
      case 'cloud':
        url = 'cloud_pro';
        break;
      case 'vpc':
        url = 'vpc';
        break;
      case 'computing':
        url = 'cloudserver';
        break;
      case 'dbaas':
        url = 'dbaas';
        break;        
      case Datasource.vpnTunnels:
        url = Datasource.vpnTunnels.toLocaleLowerCase();
        break;
      default:
        url = dataSource;
        break;
    }
    filter += '&filter=provider:eq("' + url + '")';
    // let queryParamstring = '[';
    // queryParamsToSend.forEach((item: Filter) => queryParamstring += JSON.stringify(item) + ',')
    // if (queryParamstring.length > 1) queryParamstring = queryParamstring.substring(0, queryParamstring.length - 1);
    // queryParamstring += ']';
    return this.http.getwithParams<MetricResponse>(
      `${Urls().MONITORING_SERVICE.getMetrics}?api-version=1.0${filter}`
    );
    //return this.http.getwithParams<MetricResponse>(`${Urls().MONITORING_SERVICE.getMetrics}/${url}/resources/${id}?startDate=${encodeURIComponent(startDateParam? startDateParam.value as string : startDate)}&endDate=${encodeURIComponent(endDateParam? endDateParam.value as string : endDate)}&filters=${encodeURIComponent(queryParamstring)}&api-version=1.0`);
  }

  getCardDetail(dataSource: string, vpcId?: string): Observable<any> {
    let url = '';
    switch (dataSource) {
      case 'vpc':
        url = 'vpcs';
        return this.http.getwithParams<MetricResponse>(
          `${Urls().MONITORING_SERVICE.getMetering}web/${url}?api-version=1.0`
        );
        break;
      case 'cloud':
        url = 'cloud_pro';
        break;
      case 'volumes':
        url = 'volume';
        break;
    }
    return this.http.getwithParams<MetricResponse>(
      `${
        Urls().MONITORING_SERVICE.getFilterChart
      }typologies/${url}?api-version=1.0`
    );
  }

  getMetricsFiltersChart(dataSource: string, vpc?: any): Observable<any> {
    let url = '';
    switch (dataSource) {
      case 'vpc':
        url = 'vpc';
        return this.http.getwithParams<MetricResponse>(
          `${
            Urls().MONITORING_SERVICE.getFilterChart
          }typologies/${url}/resources/${vpc.name}?api-version=1.0`
        );
        break;
      case 'cloud':
        url = 'cloud_pro';
        break;
      case 'observability':
        url = 'k8s';
        break;
      case 'computing':
        url = 'cloudserver';
        break;
      case 'dbaas':
          url = 'dbaas';
          break;  
      case 'volumes':
        url = 'volume';
        break;
      default:
        url = dataSource;
    }
    return this.http.getwithParams<MetricResponse>(
      `${
        Urls().MONITORING_SERVICE.getFilterChart
      }typologies/${url}?api-version=1.0`
    );
  }

  getExportChartByDeploymentId(
    resourceName: string[],
    deploymentId: string[],
    queryParams: Filter[],
    dataSource: string,
    startDate: string,
    endDate: string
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
      case 'dbaas':
        typology = 'dbaas';
        break;        
      case 'volumes':
        typology = 'volume';
        break;
      default:
        typology = dataSource;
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
    let singleMetric = [
      'Aruba.CloudMonitoring.CPU.Average',
      'Aruba.CloudMonitoring.CPU.Mhz.Average',
      'Aruba.CloudMonitoring.Memory.Size',
      'Aruba.CloudMonitoring.Memory.Average',
      'Aruba.CloudMonitoring.Memory.Percent.Average',
      'Aruba.CloudMonitoring.Net.Average',
      'Aruba.CloudMonitoring.Disk.Usage.Average',
      'Aruba.CloudMonitoring.Disk.Latency.Average',
      'Aruba.CloudMonitoring.Disk.Bytes',
      'Aruba.CloudMonitoring.Disk.Request',
      'Aruba.CloudMonitoring.Net.Errors',
      'Aruba.CloudMonitoring.Disk.Used'
    ];

    queryParamsToSend.forEach((item: any) => {
      if (
        item.field == 'deploymentID' ||
        item.field == 'type' ||
        item.field == 'resourceName' ||
        item.field == 'nodepool_name'
      ) {
        // filter += '&filter=objectId:in(["' + item.value + '"])';
      } else if (item.field == 'resource') {
        if (singleMetric.includes(item.value)) {
          filter +=
            '&filter=' +
            item.field +
            encodeURIComponent(':eq("') +
            item.value +
            encodeURIComponent('")');
        } else {
          let mp = item.value.split('.');
          mp = mp.splice(0, mp.length - 1);
          filter +=
            '&filter=' +
            item.field +
            encodeURIComponent(':eq("') +
            mp.join('.') +
            encodeURIComponent('")');
        }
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
    deploymentId.forEach((item: string) => (filter += '"' + item + '"' + ','));
    if (filter.length > 1) filter = filter.substring(0, filter.length - 1);
    filter += encodeURIComponent('])');
    filter += '&filter=resourcesName:in' + encodeURIComponent('([');
    resourceName.forEach((item: string) => (filter += '"' + item + '"' + ','));
    if (filter.length > 1) filter = filter.substring(0, filter.length - 1);
    filter += encodeURIComponent('])');
    filter += '&filter=provider:eq("' + typology + '")';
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
