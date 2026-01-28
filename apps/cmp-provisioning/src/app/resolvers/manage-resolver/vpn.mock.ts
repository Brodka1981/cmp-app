export const VPN = {
  mockDatasource: {
    context: {
      enableEcommerce: false,
      vpc: {
        name: 'vpc-01'
      },
      subnets: [
        {
          key: '/projects/66b9b833d1050bdec7e4dae6/providers/Aruba.Network/vpcs/6751b8bb6473268f07437832/subnets/6751b8cb6473268f07437848',
          name: 'automatic-subnet-1-08',
          default: true,
          address: {
            rete: '192.168.1.0/12'
          }
        },
        {
          key: '/projects/66b9b833d1050bdec7e4dae6/providers/Aruba.Network/vpcs/66f28fb1433ff3971ceb0e72/subnets/6710bb72262861cbe9594307',
          name: 'test',
          default: false,
          address: {
            rete: '192.168.0.0/12'
          }
        },
        {
          key: '/projects/66b9b833d1050bdec7e4dae6/providers/Aruba.Network/vpcs/66f28fb1433ff3971ceb0e72/subnets/6741eb689e08d3dec185794e',
          name: 'nodecidr-otc-1',
          default: false,
          address: {
            rete: '192.168.123.0/24'
          }
        }
      ]
    }
  },
  mockDetail: {
    deployment: {
      deploymentId: '66f28fb1433ff3971ceb0e75',
      uri: '/projects/66b9b833d1050bdec7e4dae6/providers/Aruba.Network/vpcs/66f28fb1433ff3971ceb0e75',
      name: 'test-vpn',
      tag: ['tagVpn'],
      project: {
        id: '66f28fb1433ff3971ceb0e96',
        name: 'project-name'
      },
      region: {
        name: 'Bergamo - Nord Italia',
        value: 'ITBG-Bergamo',
        flag: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/AhEBAxEBnX2Q=='
      },
      state: {
        name: 'Active',
        badge: 'success'
      },
      elasticIp: 'elastic-ip-name',
      subnet: 'subnet-name',
      peerClientPublicIp: '192.168.0.1',
      route: {
        routeNumber: 2,
        actives: true
      },
      creationDate: '2024-10-09T12:36:17.014+00:00',
      category: {
        name: 'Networking'
      },
      typology: {
        id: 'vpn',
        name: 'VPN',
        controllerName: 'vpns'
      },
      totalPrice: '0.00000',
      routePrice: '0.00003',
      pricing: 'hour',
      keyExchange: {
        name: 'IKEv1'
      },
      ike: {
        lifetime: 200,
        encryption: {
          name: 'Use Diffie-Hellman group 32 (curve448)'
        },
        hash: {
          name: 'SHA1_160 HMAC'
        },
        dhGroup: {
          name: 'Diffie-Hellman group 1 (modp768)'
        },
        dpdAction: {
          name: 'trap'
        },
        dpdInterval: 500,
        dpdTimeout: 800
      },
      psk: {
        idAruba: 'mock-id-aruba',
        idCustomer: 'mock-id-customer'
      },
      esp: {
        lifetime: 600,
        pfs: {
          name: 'Use Diffie-Hellman group 1 (modp768)'
        },
        encryption: {
          name: 'Use Diffie-Hellman group 32 (curve448)'
        },
        hash: {
          name: 'SHA1_160 HMAC'
        }
      },
      actions: [
        {
          key: 'edit',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'addRoute',
          disabled: false,
          executable: true
        }
      ]
    }
  }
};
