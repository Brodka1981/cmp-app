import {Metric} from '@/apps/cmp-monitoring/src/app/models/common.models';

export const mockNoYData: Metric[] = [
  {
    label: 'cpu',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: '',
    resource_id_r: '',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '-1'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '-1'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '-1'
      }
    ]
  }
];
export const mockC: Metric[] = [
  {
    label: 'network_incoming_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: '',
    resource_id_r: '',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '5'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '11'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '13'
      }
    ]
  },
  {
    label: 'network_outgoing_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: '',
    resource_id_r: '',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '1'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '4'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '7'
      }
    ]
  },
  {
    label: 'cpu',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: '',
    resource_id_r: '',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '1'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '4'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '7'
      }
    ]
  }
];

export const mockP: Metric[] = [
  {
    label: 'network_incoming_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool1',
    resource_id_r: '',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '7'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '20'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '15'
      }
    ]
  },
  {
    label: 'network_outgoing_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool1',
    resource_id_r: '',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '0'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '1'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '10'
      }
    ]
  },
  {
    label: 'cpu',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool1',
    resource_id_r: '',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '1'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '0'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '9'
      }
    ]
  },
  {
    label: 'network_incoming_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool2',
    resource_id_r: '',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '3'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '2'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '11'
      }
    ]
  },
  {
    label: 'network_outgoing_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool2',
    resource_id_r: '',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '1'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '3'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '4'
      }
    ]
  },
  {
    label: 'cpu',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool2',
    resource_id_r: '',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '0'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '8'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '5'
      }
    ]
  }
];

export const mockN: Metric[] = [
  {
    label: 'network_incoming_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool1',
    resource_id_r: 'node 1',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '7'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '20'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '15'
      }
    ]
  },
  {
    label: 'network_outgoing_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool1',
    resource_id_r: 'node 1',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '0'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '1'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '10'
      }
    ]
  },
  {
    label: 'cpu',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool1',
    resource_id_r: 'node 1',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '1'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '0'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '9'
      }
    ]
  },
  {
    label: 'network_incoming_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool1',
    resource_id_r: 'node 2',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '3'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '9'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '12'
      }
    ]
  },
  {
    label: 'network_outgoing_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool1',
    resource_id_r: 'node 2',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '4'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '5'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '8'
      }
    ]
  },
  {
    label: 'cpu',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool1',
    resource_id_r: 'node 2',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '3'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '6'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '10'
      }
    ]
  },
  {
    label: 'network_incoming_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool2',
    resource_id_r: 'node 1',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '3'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '2'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '11'
      }
    ]
  },
  {
    label: 'network_outgoing_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool2',
    resource_id_r: 'node 1',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '1'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '3'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '4'
      }
    ]
  },
  {
    label: 'cpu',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool2',
    resource_id_r: 'node 1',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '0'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '8'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '5'
      }
    ]
  },
  {
    label: 'network_incoming_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool2',
    resource_id_r: 'node 2',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '6'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '7'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '8'
      }
    ]
  },
  {
    label: 'network_outgoing_bytes',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool2',
    resource_id_r: 'node 2',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '0'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '1'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '4'
      }
    ]
  },
  {
    label: 'cpu',
    deployment_id: '64e8c4e6645b4e2560e55014',
    cluster_name: 'cltest02',
    nodepool_name: 'nodePool2',
    resource_id_r: 'node 2',
    data: [
      {
        x: '10/01/2023 08:02:27',
        y: '0'
      },
      {
        x: '10/02/2023 09:07:27',
        y: '8'
      },
      {
        x: '10/03/2023 10:12:27',
        y: '5'
      }
    ]
  }
];
