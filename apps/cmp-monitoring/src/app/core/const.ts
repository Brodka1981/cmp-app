import {Filter, ListItem} from 'shared-lib';
import {ChartCardConfig, ChartFilter} from 'shared-lib';

export const timeframes = [
  new ListItem('H', 'MONITORING_FILE.MONITORING.FILTERS.TIME.BTN.HOUR'),
  new ListItem('D', 'MONITORING_FILE.MONITORING.FILTERS.TIME.BTN.DAY'),
  new ListItem('W', 'MONITORING_FILE.MONITORING.FILTERS.TIME.BTN.WEEK'),
  new ListItem('M', 'MONITORING_FILE.MONITORING.FILTERS.TIME.BTN.MONTH')
];

export const resourceTypeOptionsDefault: ListItem[] = [
  {
    value: 'C',
    label: 'MONITORING_FILE.MONITORING.FILTERS.TYPE_RESOURCES.CLUSTER'
  },
  {
    value: 'P',
    label: 'MONITORING_FILE.MONITORING.FILTERS.TYPE_RESOURCES.NODEPOOLS'
  },
  {
    value: 'N',
    label: 'MONITORING_FILE.MONITORING.FILTERS.TYPE_RESOURCES.NODES'
  }
];

export const chartsfilterDefault: ChartFilter[] = [
  {
    value: 'cpu',
    name: 'MONITORING.FILTERS.CPU',
    checked: true
  },
  {
    name: 'MONITORING.FILTERS.MEMORY',
    value: 'memory',
    checked: true
  },
  {
    name: 'MONITORING.FILTERS.NET',
    value: 'net',
    checked: true
  },
  {
    name: 'MONITORING.FILTERS.DISK',
    value: 'disk',
    checked: true
  }
];

export const queryParams: Filter[] = [
  {field: 'Interval', value: 'H'}, //H D W M
  {field: 'StartDate', value: ''},
  {field: 'EndDate', value: ''},
  {field: 'group', value: 'C'}, //C P N
  // {field:"NodepoolName", value: ''},
  {field: 'Resource', value: ''}, //export
  {field: 'NodeName', value: ''},
  {field: 'type', value: ''}
];

export const chartCard: ChartCardConfig = {
  modalInfoHeader: 'MONITORING_FILE.MONITORING.MODAL.INFO.HEADER',
  modalInfoTitle: 'MONITORING_FILE.MONITORING.MODAL.INFO.',
  modalInfoText: 'MONITORING_FILE.MONITORING.MODAL.INFO.',
  title: 'MONITORING_FILE.MONITORING.FILTERS.',
  buttons: [
    {
      text: '',
      skin: 'primary',
      hasBackground: true,
      kind: 'ghost',
      contentEnd: {symbol: 'info', color: 'neutral'}
    }
  ]
};

export const ChartBorderColor: string[] = [
  'rgba(54,162,235,255)',
  'rgba(255,99,132,255)',
  'rgba(255,159,64,255)',
  'rgba(255,205,86,255)',
  'rgba(75,192,192,255)',
  'rgba(153,102,255,255)',
  'rgba(201,203,207,255)'
];

export const ChartBackgroundColor: string[] = [
  'rgba(154,208,245,255)',
  'rgba(255,177,193,255)',
  'rgba(255,207,159,255)',
  'rgba(255,230,170,255)',
  'rgba(165,223,223,255)',
  'rgba(204,178,255,255)',
  'rgba(228,229,231,255)'
];
