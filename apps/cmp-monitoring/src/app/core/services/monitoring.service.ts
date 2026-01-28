import {Injectable, inject} from '@angular/core';
import {Observable} from 'rxjs';
import {
  Configuration,
  Filter,
  HttpBaseService,
  Metric,
  MetricResponse
} from 'shared-lib';
import {Urls} from './urls';

@Injectable({
  providedIn: 'root'
})
export class MonitoringService {
  private readonly http = inject(HttpBaseService);

  getMetricsByDeploymentId(
    deploymentId: string,
    queryParams: Filter[]
  ): Observable<MetricResponse> {
    let queryParamsToSend = structuredClone(queryParams);
    let filter = '';
    let startDate = '';
    let endDate = '';
    let intervalIndex = queryParamsToSend.find(
      (item: Filter) => item.field == 'Interval'
    );
    filter += '&filter=objectId:eq("' + deploymentId + '")';
    if (intervalIndex)
      queryParamsToSend.splice(queryParamsToSend.indexOf(intervalIndex), 1);
    let endDateParam = queryParamsToSend.find(
      (item: Filter) => item.field == 'EndDate'
    );
    if (endDateParam) {
      queryParamsToSend.splice(queryParamsToSend.indexOf(endDateParam), 1);
      endDate = endDateParam.value as string;
    }
    let startDateParam = queryParamsToSend.find(
      (item: Filter) => item.field == 'StartDate'
    );
    if (startDateParam) {
      queryParamsToSend.splice(queryParamsToSend.indexOf(startDateParam), 1);
      startDate = startDateParam.value as string;
    }
    let typeIndex = queryParamsToSend.find(
      (item: Filter) => item.field == 'type'
    );
    if (typeIndex)
      queryParamsToSend.splice(queryParamsToSend.indexOf(typeIndex), 1);
    queryParamsToSend.forEach((item: any) => {
      if (item.field == 'NodeName') {
        filter +=
          '&filter=' +
          item.field +
          ':in(' +
          encodeURIComponent('["') +
          item.value +
          encodeURIComponent('"]') +
          ')';
      } else if (item.field == 'NodepoolName') {
        filter +=
          '&filter=' +
          item.field +
          ':in(' +
          encodeURIComponent(item.value) +
          ')';
      } else {
        filter += '&filter=' + item.field + ':eq("' + item.value + '")';
      }
    });
    if (startDate) {
      filter +=
        '&filter=metricsDate:between' +
        encodeURIComponent('(["' + startDate + '","' + endDate + '"])');
    }
    let idIndex = queryParamsToSend.find(
      (item: Filter) => item.field == 'deploymentID'
    );
    let id = '';
    if (idIndex) {
      id = idIndex.value as string;
      queryParamsToSend.splice(queryParamsToSend.indexOf(idIndex), 1);
    }
    filter += '&filter=provider:eq("k8s")';
    return this.http.getwithParams<MetricResponse>(
      `${Urls().MONITORING_SERVICE.getMetrics}?api-version=1.0${filter}`
    );
    // if (!startDateParam || !startDateParam.value) {
    //   return this.http.getwithParams<MetricResponse>(`${Urls().MONITORING_SERVICE.getMetrics}?filters=${encodeURIComponent(queryParamstring)}&objectId=${deploymentId}&provider=k8s&api-version=1.0`)
    // }
    // return this.http.getwithParams<MetricResponse>(`${Urls().MONITORING_SERVICE.getMetrics}?startDate=${encodeURIComponent(startDateParam? startDateParam.value as string : startDate)}&endDate=${encodeURIComponent(endDateParam? endDateParam.value as string : endDate)}&filters=${encodeURIComponent(queryParamstring)}&objectId=${deploymentId}&provider=k8s&api-version=1.0`)
    // return this.http.getwithParams<MetricResponse>(`${Urls().MONITORING_SERVICE.getMetrics}/resources/${deploymentId}?startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}&filters=${encodeURIComponent(queryParamstring)}&api-version=1.0`);
  }

  getExportChartByDeploymentId(
    resourceName: string,
    deploymentId: string,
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

    let singleMetric = [
      'Aruba.CloudMonitoring.CPU.Average',
      'Aruba.CloudMonitoring.CPU.Mhz.Average',
      'Aruba.CloudMonitoring.Memory.Size',
      'Aruba.CloudMonitoring.Memory.Average',
      'Aruba.CloudMonitoring.Memory.Percent.Average',
      'Aruba.CloudMonitoring.Net.Average',
      'Aruba.CloudMonitoring.Disk.Usage.Average',
      'Aruba.CloudMonitoring.Disk.Latency.Average'
    ];

    queryParamsToSend.forEach((item: any) => {
      if (
        item.field == 'deploymentID' ||
        item.field == 'type' ||
        item.field == 'resourceName' ||
        item.field == 'NodeName'
      ) {
        // filter += '&filter=objectId:in(["' + item.value + '"])';
      } else if (item.field == 'NodepoolName') {
        filter +=
          '&filter=' +
          item.field +
          ':in' +
          encodeURIComponent('([') +
          item.value.toString().replace('[', '').replace(']', '') +
          encodeURIComponent('])');
      } else if (item.field == 'Resource') {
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
    filter +=
      '&filter=objects:in' +
      encodeURIComponent('(["') +
      deploymentId +
      encodeURIComponent('"])');
    filter +=
      '&filter=resourcesName:in' +
      encodeURIComponent('(["') +
      resourceName +
      encodeURIComponent('"])');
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
