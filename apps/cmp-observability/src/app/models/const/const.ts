import {ChartCardConfig, ChartFilter, Filter, ListItem} from 'shared-lib';
import {MetricConfig} from '../../views/observability/resource-container/manage-resources/model/model';
import {Datasource, ResourceName} from '../observability.enum';

export const timeframes = [
  new ListItem('H', 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.TIME.BTN.HOUR'),
  new ListItem('D', 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.TIME.BTN.DAY'),
  new ListItem('W', 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.TIME.BTN.WEEK'),
  new ListItem('M', 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.TIME.BTN.MONTH')
];

export const resourceTypeOptionsDefault: ListItem[] = [
  {
    value: 'C',
    label: 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.CLUSTER'
  }
];

export const resourceMetric: any = {
  [Datasource.vpnTunnels]: 'NETWORK',
  [Datasource.Volume]: 'DISK'
};

export const breadcrumbResourceData: any = {
  [ResourceName.vpnTunnel]: Datasource.vpnTunnels,
  [ResourceName.Volume]: Datasource.Volume
};

export const chartsfilterDefault: ChartFilter[] = [
  {
    value: 'cpu',
    name: 'OBSERVABILITY.FILTERS.CPU',
    checked: true
  },
  {
    name: 'OBSERVABILITY.FILTERS.MEMORY',
    value: 'memory',
    checked: true
  },
  {
    name: 'OBSERVABILITY.FILTERS.NET',
    value: 'net',
    checked: true
  },
  {
    name: 'OBSERVABILITY.FILTERS.DISK',
    value: 'disk',
    checked: true
  }
];

export const queryParams: Filter[] = [
  {field: 'Interval', value: 'H'},
  {field: 'group', value: 'C'},
  {field: 'deploymentID', value: ''},
  {field: 'StartDate', value: ''},
  {field: 'EndDate', value: ''}
];

export const CPUmetricConfigs: MetricConfig = {
  observability: [
    {
      value: 'Aruba.CloudMonitoring.CPU.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED'
    }
  ],
  cloud: [
    {
      value: 'Aruba.CloudMonitoring.CPU.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED'
    },
    {
      value: 'Aruba.CloudMonitoring.CPU.Mhz.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED_MHZ'
    }
  ],
  vpc: [
    {
      value: 'Aruba.CloudMonitoring.CPU.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED'
    },
    {
      value: 'Aruba.CloudMonitoring.CPU.Mhz.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED_MHZ'
    }
  ],
  computing: [
    {
      value: 'Aruba.CloudMonitoring.CPU.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED'
    }
  ],
  dbaas: [
    {
      value: 'Aruba.CloudMonitoring.CPU.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED'
    }
  ],
  volumes: [],
  [Datasource.vpnTunnels]: []
};

export const NETWORKmetricConfigs: MetricConfig = {
  observability: [
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
    }
  ],
  vpc: [
    {
      value: 'Aruba.CloudMonitoring.Net.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_I/O'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Errors',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.ERRORS_I/O'
    }
  ],
  cloud: [
    {
      value: 'Aruba.CloudMonitoring.Net.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_I/O'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Errors',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.ERRORS_I/O'
    }
  ],
  computing: [
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Errors',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.ERRORS_I/O'
    }
  ],
  dbaas: [
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Errors',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.ERRORS_I/O'
    }
  ],
  volumes: [],
  [Datasource.vpnTunnels]: [
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_I/O'
    }
  ]
};

export const MEMORYmetricConfigs: MetricConfig = {
  observability: [
    {
      value: 'Aruba.CloudMonitoring.Memory.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED_GB'
    }
  ],
  vpc: [
    {
      value: 'Aruba.CloudMonitoring.Memory.Percent.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED'
    },
    {
      value: 'Aruba.CloudMonitoring.Memory.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED_GB'
    },
    {
      value: 'Aruba.CloudMonitoring.Memory.Size',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.ASSIGNED'
    }
  ],
  cloud: [
    {
      value: 'Aruba.CloudMonitoring.Memory.Percent.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED'
    },
    {
      value: 'Aruba.CloudMonitoring.Memory.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED_GB'
    },
    {
      value: 'Aruba.CloudMonitoring.Memory.Size',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.ASSIGNED'
    }
  ],
  computing: [
    {
      value: 'Aruba.CloudMonitoring.Memory.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED_GB'
    }
  ],
  dbaas: [
    {
      value: 'Aruba.CloudMonitoring.Memory.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.USED_GB'
    }
  ],
  volumes: [],
  [Datasource.vpnTunnels]: []
};

export const DISKmetricConfigs: MetricConfig = {
  observability: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.DISK_I/O'
    }
  ],
  vpc: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Usage.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_R/W'
    }
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Request',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_R/W',
    // },
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Latency.Average',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.LATENCY',
    // }
  ],
  cloud: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Usage.Average',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.THROUGHPUT_R/W'
    }
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Request',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_R/W',
    // },
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Latency.Average',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.LATENCY',
    // }
  ],
  computing: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.DISK_I/O'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Request',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_R/W'
    }
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Latency.Average',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.LATENCY',
    // }
  ],
  volumes: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.DISK_I/O'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Request',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_R/W'
    }
  ],
  dbaas: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.DISK_I/O'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Request',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_R/W'
    },    
    {
      value: 'Aruba.CloudMonitoring.Disk.Used',
      label: 'OBSERVABILITY_FILE.CHART.METRIC.DISK_USED'
    }
  ],
  [Datasource.vpnTunnels]: []
};

export const infoModalConfigs = [
  {
    id: 'cpu',
    hasFooter: false,
    header: 'OBSERVABILITY.MODAL.INFO.HEADER',
    hasTitle: true,
    title: 'OBSERVABILITY.MODAL.INFO.CPU_TITLE',
    text: 'OBSERVABILITY.MODAL.INFO.CPU',
    buttons: [],
    hasRadio: false,
    options: []
  },
  {
    id: 'disk',
    hasFooter: false,
    header: 'OBSERVABILITY.MODAL.INFO.HEADER',
    hasTitle: true,
    title: 'OBSERVABILITY.MODAL.INFO.DISK_TITLE',
    text: 'OBSERVABILITY.MODAL.INFO.DISK',
    buttons: [],
    hasRadio: false,
    options: []
  },
  {
    id: 'memory',
    hasFooter: false,
    header: 'OBSERVABILITY.MODAL.INFO.HEADER',
    hasTitle: true,
    title: 'OBSERVABILITY.MODAL.INFO.MEMORY_TITLE',
    text: 'OBSERVABILITY.MODAL.INFO.MEMORY',
    buttons: [],
    hasRadio: false,
    options: []
  },
  {
    id: 'network',
    hasFooter: false,
    header: 'OBSERVABILITY.MODAL.INFO.HEADER',
    hasTitle: true,
    title: 'OBSERVABILITY.MODAL.INFO.NETWORK_TITLE',
    text: 'OBSERVABILITY.MODAL.INFO.NETWORK',
    buttons: [],
    hasRadio: false,
    options: []
  },
  {
    id: 'disk',
    hasFooter: false,
    header: 'OBSERVABILITY.MODAL.INFO.HEADER',
    hasTitle: true,
    title: 'OBSERVABILITY.MODAL.INFO.DISK_TITLE',
    text: 'OBSERVABILITY.MODAL.INFO.DISK',
    buttons: [],
    hasRadio: false,
    options: []
  }
];

export const chartCard: ChartCardConfig = {
  modalInfoHeader: 'OBSERVABILITY_FILE.OBSERVABILITY.MODAL.INFO.HEADER',
  modalInfoTitle: 'OBSERVABILITY_FILE.OBSERVABILITY.MODAL.INFO.',
  modalInfoText: 'OBSERVABILITY_FILE.OBSERVABILITY.MODAL.INFO.',
  title: 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.',
  buttons: [
    {
      text: '',
      skin: 'primary',
      hasBackground: true,
      kind: 'ghost',
      contentEnd: {symbol: 'info', color: 'neutral'}
    }
  ],
  selectOptionsList: []
};

export const RuleOption: ListItem[] = [
  {
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.GREATER',
    value: 'GREATER'
  },
  {
    label:
      'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.GREATER_OR_EQUAL',
    value: 'GREATER_OR_EQUAL'
  },
  {
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.LESS',
    value: 'LESS'
  },
  {
    label:
      'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.LESS_OR_EQUAL',
    value: 'LESS_OR_EQUAL'
  }
];
export const ResourceOption: ListItem[] = [
  {value: 'CPU', label: 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.CPU'},
  {value: 'DISK', label: 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.DISK'},
  {value: 'MEMORY', label: 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.MEMORY'},
  {value: 'NETWORK', label: 'OBSERVABILITY_FILE.OBSERVABILITY.FILTERS.NET'}
];

export const TimeOptions: ListItem[] = [
  {
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.TIME.5',
    value: '5'
  },
  {
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.TIME.10',
    value: '10'
  },
  {
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.TIME.30',
    value: '30'
  },
  {
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.TIME.60',
    value: '60'
  }
];

export const typologyOptions: ListItem[] = [
  {
    value: 'observability',
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.CLUSTER'
  },
  {
    value: 'vpc',
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.VPC'
  },
  {
    value: 'cloud',
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.CLOUD_PRO'
  },
  {
    value: 'computing',
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.CLOUD_SERVER'
  },
  {
    value: 'volumes',
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.VOLUME'
  },
  {
    value: Datasource.vpnTunnels,
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.VPNTUNNEL'
  }
];

export const ClusterOptions: ListItem[] = [
  {
    value: 'cluster',
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.CLUSTER_OPTION'
  },
  {
    value: 'nodePool',
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.NODEPOOL'
  },
  {
    value: 'node',
    label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.NODE'
  }
];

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

export const CPUmetricConfigsAlerts: MetricConfig = {
  observability: [
    {
      value: 'Aruba.CloudMonitoring.CPU.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.CPU.AVERAGE'
    }
  ],
  cloud: [
    {
      value: 'Aruba.CloudMonitoring.CPU.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.CPU.AVERAGE'
    },
    {
      value: 'Aruba.CloudMonitoring.CPU.Mhz.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.CPU.MHZ.AVERAGE'
    }
  ],
  vpc: [
    {
      value: 'Aruba.CloudMonitoring.CPU.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.CPU.AVERAGE'
    },
    {
      value: 'Aruba.CloudMonitoring.CPU.Mhz.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.CPU.MHZ.AVERAGE'
    }
  ],
  computing: [
    {
      value: 'Aruba.CloudMonitoring.CPU.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.CPU.AVERAGE'
    }
  ],
  volumes: [],
  dbaas:[],
  [Datasource.vpnTunnels]: []
};

export const NETWORKmetricConfigsAlerts: MetricConfig = {
  observability: [
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.INCOMING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Outgoing',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.OUTGOING'
    }
  ],
  vpc: [
    {
      value: 'Aruba.CloudMonitoring.Net.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.AVERAGE'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.INCOMING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Outgoing',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.OUTGOING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Errors.Incoming',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.ERRORS.INCOMING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Errors.Outgoing',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.ERRORS.OUTGOING'
    }
  ],
  cloud: [
    {
      value: 'Aruba.CloudMonitoring.Net.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.AVERAGE'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.INCOMING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Outgoing',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.OUTGOING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Errors.Incoming',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.ERRORS.INCOMING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Errors.Outgoing',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.ERRORS.OUTGOING'
    }
  ],
  computing: [
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.INCOMING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Outgoing',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.OUTGOING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Errors.Incoming',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.ERRORS.INCOMING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Errors.Outgoing',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.ERRORS.OUTGOING'
    }
  ],
  volumes: [],
  dbaas:[],
  [Datasource.vpnTunnels]: [
    {
      value: 'Aruba.CloudMonitoring.Net.Incoming',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.INCOMING'
    },
    {
      value: 'Aruba.CloudMonitoring.Net.Outgoing',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.NET.OUTGOING'
    }
  ]
};

export const MEMORYmetricConfigsAlerts: MetricConfig = {
  observability: [
    {
      value: 'Aruba.CloudMonitoring.Memory.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.MEMORY.AVERAGE'
    }
  ],
  vpc: [
    {
      value: 'Aruba.CloudMonitoring.Memory.Percent.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.MEMORY.PERCENT.AVERAGE'
    },
    {
      value: 'Aruba.CloudMonitoring.Memory.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.MEMORY.AVERAGE'
    },
    {
      value: 'Aruba.CloudMonitoring.Memory.Size',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.MEMORY.SIZE'
    }
  ],
  cloud: [
    {
      value: 'Aruba.CloudMonitoring.Memory.Percent.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.MEMORY.PERCENT.AVERAGE'
    },
    {
      value: 'Aruba.CloudMonitoring.Memory.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.MEMORY.AVERAGE'
    },
    {
      value: 'Aruba.CloudMonitoring.Memory.Size',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.MEMORY.SIZE'
    }
  ],
  computing: [
    {
      value: 'Aruba.CloudMonitoring.Memory.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.MEMORY.AVERAGE'
    }
  ],
  volumes: [],
  dbaas:[],
  [Datasource.vpnTunnels]: []
};

export const DISKmetricConfigsAlerts: MetricConfig = {
  observability: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes.Read',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.BYTES.READ'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes.Write',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.BYTES.WRITE'
    }
  ],
  vpc: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Usage.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.USAGE.AVERAGE'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes.Read',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.BYTES.READ_CLOUD_VPC'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes.Write',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.BYTES.WRITE_CLOUD_VPC'
    }
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Request',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_R/W',
    // },
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Latency.Average',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.LATENCY',
    // }
  ],
  cloud: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Usage.Average',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.USAGE.AVERAGE'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes.Read',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.BYTES.READ_CLOUD_VPC'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes.Write',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.BYTES.WRITE_CLOUD_VPC'
    }
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Request',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.OPERATION_R/W',
    // },
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Latency.Average',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.LATENCY',
    // }
  ],
  computing: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes.Read',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.BYTES.READ'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes.Write',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.BYTES.WRITE'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Request.Read',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.REQUEST.READ'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Request.Write',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.REQUEST.WRITE'
    }
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Latency.Average',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.LATENCY',
    // }
  ],
  volumes: [
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes.Read',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.BYTES.READ'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Bytes.Write',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.BYTES.WRITE'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Request.Read',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.REQUEST.READ'
    },
    {
      value: 'Aruba.CloudMonitoring.Disk.Request.Write',
      label:
        'OBSERVABILITY_FILE.ALERTS.METRIC.ARUBA.CLOUDMONITORING.DISK.REQUEST.WRITE'
    }
    // {
    //   value: 'Aruba.CloudMonitoring.Disk.Latency.Average',
    //   label: 'OBSERVABILITY_FILE.CHART.METRIC.LATENCY',
    // }
  ],
  dbaas:[],
  [Datasource.vpnTunnels]: []
};
