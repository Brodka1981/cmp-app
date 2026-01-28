import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {catchError, map, Observable, of} from 'rxjs';

@Injectable()
export class SwitchesRequestInterceptor implements HttpInterceptor {
  tableServer = [
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'switch1',
      model: 'model ABC',
      state: 'Active',
      status: 'success',
      connectionNotExists: false,
      badge: 'success',
      folder: 'folderTest',
      dueDate: '2024-09-17T10:40:50.858+00:00',
       typology: {
        id: 'firewallIP'
      },
      actions: [
        {
          key: 'changeName',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'manage',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'switch2',
      connectionNotExists: true,
      status: 'success',
      model: 'model DEF',
      state: 'Failed',
      badge: 'danger',
      folder: 'folderTest',
      dueDate: '2024-09-17T10:40:50.858+00:00',
       typology: {
        id: 'firewallIP'
      },
      actions: [
        {
          key: 'changeName',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'manage',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'switch2',
      status: 'success',
      model: 'model DEF',
      state: 'Failed',
      badge: 'danger',
      folder: 'folderTest',
      dueDate: '2024-09-17T10:40:50.858+00:00',
       typology: {
        id: 'firewallIP'
      },
      actions: [
        {
          key: 'changeName',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'manage',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'switch2',
      status: 'success',
      model: 'model DEF',
      state: 'Failed',
      badge: 'danger',
      folder: 'folderTest',
      dueDate: '2024-09-17T10:40:50.858+00:00',
       typology: {
        id: 'firewallIP'
      },
      actions: [
        {
          key: 'changeName',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'manage',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'switch2',
      status: 'success',
      model: 'model DEF',
      state: 'Failed',
      badge: 'danger',
      folder: 'folderTest',
      dueDate: '2024-09-17T10:40:50.858+00:00',
      deployment: {
        typology: {
          id: 'switch'
        },
        actions: [
          {
            key: 'changeName',
            disabled: false,
            executable: true
          },
          {
            key: 'delete',
            disabled: false,
            executable: true
          },
          {
            key: 'manage',
            disabled: false,
            executable: true
          }
        ]
      }
    }
  ];
  connectionTable = [
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'coonection1',
      serviceType: 'model ABC',
      serviceName: 'Servizio',
      switchName: 'prova',
      badge: 'success',
      status: 'success',
      idVLAN: 'idWlan1',
      deployment: {
        typology: {
          id: 'connection'
        }
      },
      actions: [
        {
          key: 'disassociate',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: true,
          executable: true
        },
        {
          key: 'retry',
          disabled: true,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f12445f2',
      name: 'coonection2',
      serviceType: 'model EFG',
      serviceName: 'Servizio 2',
      switchName: 'prova',
      badge: 'success',
      status: 'folderTest',
      idVLAN: 'idVLAN1',
      deployment: {
        typology: {
          id: 'switch'
        }
      },
      actions: [
        {
          key: 'disassociate',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'retry',
          disabled: true,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f3337f2',
      name: 'coonection3',
      serviceType: 'model CDE',
      serviceName: 'Servizio 3',
      switchName: 'prova',
      badge: 'success',
      status: 'folderTest',
      idVLAN: 'idVLAN2',
      deployment: {
        typology: {
          id: 'switch'
        }
      },
      actions: [
        {
          key: 'disassociate',
          disabled: true,
          executable: false
        },
        {
          key: 'delete',
          disabled: true,
          executable: true
        },
        {
          key: 'retry',
          disabled: false,
          executable: true
        }
      ]
    }
  ];
  virtualTable = [
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'v1',
      serviceType: 'model ABC',
      serviceName: 'Servizio',
      switchName: 'prova',
      connectionNotExists: false,
      badge: 'success',
      status: 'success',
      state: 'Active',
      idVLAN: 'idWlan1',
      typology: {
        id: 'virtualSwitch'
      },
      deployment: {
        typology: {
          id: 'connection'
        }
      },
      actions: [
        {
          key: 'changeName',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f12445f2',
      name: 'v3',
      serviceType: 'model EFG',
      serviceName: 'Servizio 2',
      switchName: 'prova',
      connectionNotExists: false,
      badge: 'success',
      state: 'Active',
      typology: {
        id: 'virtualSwitch'
      },
      status: 'folderTest',
      idVLAN: 'idVLAN1',
      deployment: {
        typology: {
          id: 'switch'
        }
      },
      actions: [
        {
          key: 'changeName',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f3337f2',
      name: 'v2',
      serviceType: 'model CDE',
      serviceName: 'Servizio 3',
      state: 'Active',
      typology: {
        id: 'virtualSwitch'
      },
      switchName: 'prova',
      badge: 'success',
      connectionNotExists: true,
      status: 'folderTest',
      idVLAN: 'idVLAN2',
      deployment: {
        typology: {
          id: 'switch'
        }
      },
      actions: [
        {
          key: 'disassociate',
          disabled: true,
          executable: false
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'retry',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f3337f2',
      name: 'v2',
      serviceType: 'model CDE',
      state: 'Active',
      typology: {
        id: 'virtualSwitch'
      },
      serviceName: 'Servizio 3',
      switchName: 'prova',
      badge: 'success',
      connectionNotExists: true,
      status: 'folderTest',
      idVLAN: 'idVLAN2',
      deployment: {
        typology: {
          id: 'switch'
        }
      },
      actions: [
        {
          key: 'disassociate',
          disabled: true,
          executable: false
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'retry',
          disabled: false,
          executable: true
        }
      ]
    }
  ];

  firewallTable = [
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'firewall1',
      mode: 'modalità 1',
      folder: 'folder 1',
      model: 'model ABC',
      state: 'Active',
      status: 'success',
      IP: "120.106.26",
      dns: "testDNS",
      domain: "Aruba",
      description: "descrizione ip",
      connectionNotExists: false,
      badge: 'success',
      dueDate: '2024-09-17T10:40:50.858+00:00',
      typology: {
        id: 'firewallIP'
      },
      actions: [
        {
          key: 'changeName',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'manage',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'firewall2',
      connectionNotExists: true,
      status: 'success',
      model: 'model DEF',
      mode: 'modalità 2',
      folder: 'folder 2',
      IP: "120.106.26",
      dns: "testDNS",
      domain: "Aruba",
      description: "descrizione ip",
      state: 'Failed',
      badge: 'danger',
      dueDate: '2024-09-17T10:40:50.858+00:00',
      typology: {
        id: 'firewallIP'
      },
      actions: [
        {
          key: 'changeName',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'manage',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'firewall3',
      status: 'success',
      mode: 'modalità 3',
      folder: 'folder 3',
      model: 'model DEF',
      IP: "120.106.26",
      dns: "testDNS",
      domain: "Aruba",
      description: "descrizione ip",
      state: 'Failed',
      badge: 'danger',
      dueDate: '2024-09-17T10:40:50.858+00:00',
       typology: {
        id: 'firewallIP'
      },
      actions: [
        {
          key: 'changeName',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'manage',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'firewall4',
      status: 'success',
      model: 'model DEF',
      mode: 'modalità 4',
      folder: 'folder 4',
      state: 'Failed',
      IP: "120.106.26",
      dns: "testDNS",
      domain: "Aruba",
      description: "descrizione ip",
      badge: 'danger',
      dueDate: '2024-09-17T10:40:50.858+00:00',
       typology: {
        id: 'firewallIP'
      },
      actions: [
        {
          key: 'changeName',
          disabled: false,
          executable: true
        },
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'manage',
          disabled: false,
          executable: true
        }
      ]
    },
    {
      id: '66e95cb3135ed7297f1227f2',
      name: 'firewall5',
      status: 'success',
      model: 'model DEF',
      mode: 'modalità 5',
      folder: 'folder 5',
      state: 'Failed',
      IP: "120.106.26",
      dns: "testDNS",
      domain: "Aruba",
      description: "descrizione ip",
      badge: 'danger',
      dueDate: '2024-09-17T10:40:50.858+00:00',
      deployment: {
        typology: {
          id: 'switch'
        },
        actions: [
          {
            key: 'changeName',
            disabled: false,
            executable: true
          },
          {
            key: 'delete',
            disabled: false,
            executable: true
          },
          {
            key: 'manage',
            disabled: false,
            executable: true
          }
        ]
      }
    }
  ];

  datasourceConnectioCreate = {
    services: [
      {
        value: 'A',
        label: 'prova',
        default: true
      },
      {
        value: 'B',
        label: 'prova1'
      }
    ],
    virtualSwitches: [
      {
        value: 'C',
        label: 'prova2',
        default: true
      },
      {
        value: 'D',
        label: 'prova3'
      }
    ]
  };

  firewallDetail = {
    id: '67691bb4be0194c4c293ac5e',
    name: 'firewall-231224',
    dueDate: '2024-12-23T08:13:40.473+00:00',
    projectName: 'defaultproject',
    state: 'Failed',
    badge: 'danger',
    model: 'model firewall',
    folder: 'folder',
    admin: 'admin',
    IP: 'IP',
    configurationMode: 'ConfigurationMode',
    price: 0.0534,
    servicesPrice: 0,
    totalPrice: 0.0534,
    monthlyTotalPrice: 38.448,
    currency: 'EUR',
    category: {
      id: '6530e28f0e6b6098c952cb5b',
      name: 'Security'
    },
    typology: {
      id: 'firewall'
    },
    deployment: {
      typology: {
        id: 'firewall'
      },
      actions: [
        {
          key: 'delete',
          disabled: false,
          executable: true
        },
        {
          key: 'edit',
          disabled: true,
          executable: true
        },
        {
          key: 'renew',
          disabled: false,
          executable: true
        },
        {
          key: 'rename',
          disabled: false,
          executable: true
        }
      ]
    },
    actions: []
  };

  smartStorageDetail = `
kind: Template_DeploymentDetail_SmartStorage
metadata:
  version: v1

variables:
  actions:
    createSmartFolder: &createSmartFolder
      type: manageContent
      alias: canCreateSmartFolders
      manageParams:
        manageMode: create
        typologyId: smartStorageCreateSmartFolder
        controllerName: smartStorages
        deploymentParentId: "{{ id }}"
        enableCancelCreationModal: false
        enableOnInit: true

    createSnapshot: &createSnapshot
      type: manageContent
      alias: canCreateSnapshots
      manageParams:
        manageMode: create
        typologyId: smartStorageCreateSnapshot
        controllerName: smartStorages
        deploymentParentId: "{{ id }}"
        enableCancelCreationModal: false
        enableOnInit: true

    createManualSnapshot: &createManualSnapshot
      type: manageContent
      alias: canCreateSnapshots
      manageParams:
        manageMode: create
        typologyId: createManualSnapshot
        controllerName: smartStorages
        deploymentParentId: "{{ id }}"
        enableCancelCreationModal: false
        enableOnInit: true

spec:

  details:
    icon: >-
      business-line-server-dedicati
    name: "{{ name }}"
    elements:
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.INFO_LIST_LABELS.STATE
        type: state
        value: "{{ state }}"
        badge: "{{ badge }}"
      # - label: >-
      #     PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.INFO_LIST_LABELS.FOLDER
      #   value: "{{ folder }}"
      #   type: text
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.INFO_LIST_LABELS.PACKAGE
        value: "{{ package }}"
        type: text
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.INFO_LIST_LABELS.REPLY
        value: "{{ replica }}"
        type: text
      - label: >-
          PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.INFO_LIST_LABELS.USERNAME
        value: "{{ username }}"
        type: text

    actions:
      sectionTitle: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.ACTIONS.TITLE
      btn:
        - label: >-
            PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.ACTIONS.EDIT_NAME
          icon: >-
            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAjVBMVEUAAAAAVaoAgL8AZswAgKokbbYAcaocccYSbbYRd7sPeMMUgMQVc70Ucr4Tc74TdL0UdL0Uc7wTdL4TcrwTdLwUc7wUdL4Tc7wVdL0Udb0UdLwTdLwVdL0Udb0UdL0Uc70UdL0UdLwVdL0UdL0UdL4Udb0UdL0UdL0UdL0UdL0UdL0UdL0UdL0UdL3///872ZX7AAAALXRSTlMAAwQFBgcJCQ4PERpJTmpscHN5hpGZnJ2ur7C4ubzIyczO09be4+vu9Pj5+v4uVz44AAAAAWJLR0QuVNMQhwAAAGZJREFUGNNjYCAesIirCSDz2WR05HUFkeQVdUUZZTWY4XwpHRVtYS1pGJ9ZUoefQ1lXiQuJz8CjqcqNylfgwsFnENPhY+DVkuOE8Zm0RFD4DKy6EkLIfAZGdV1daU5kR7NzceDzIwBY4ghZvrJGCQAAAABJRU5ErkJggg==
          action:
            alias: edit
            type: manageContent
            manageParams:
              manageMode: edit
              typologyId: smartStorageChangeName
              controllerName: smartStorages
              deploymentId: "{{ id }}"
              enableCancelCreationModal: false
        - label: >-
            PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.ACTIONS.CHANGE_PASSWORD
          icon: >-
            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAIhSURBVHgBnVTBbtNAEN1Zb25UMoIDN9z8QNMvoE4LEieSL6j6B0Zw4EZ6Q6QF8wf5g4RTDyDZ/QP3D5YbIo1qruDd7RtHrRw3idM+KfF6vPNmdubNkrgH/OgsUEoFvL48eZku20NiAzx9/yMSQn5kzoo5d05MjPl3nMev9UaEfjT2ldoaY9seXs+JxMg5q50jX5LoOUGHINVSmv50+CprJHzy7ueICE5WHM2+7I/q3599SAJjXGKtE8bI3TwOcylWH3OPybA8XkbG+P0p1J5HITL3Pc8M1mbI2UkpX0yH3W3RAOyNOXhRyO2VGSLqDup1UbUFQLvdHuPRq21P8fNbrf/BSkLgMYp/VTUgYybqeZ4XLQZ3OT+5WWoN4RWOEVQN1loug2+MmVTtzrqA5Jx4KSELuJRGLX+tNWcyqO8nKQ8RXLN01F0y1l6LtQcRU180YC561qk7Ksnvkm0lqFaAiOF0GGbNZPIraLLLk+4u29QmZJAFHykW5FJU/gLleI53bhCP4nlR0G3XaZGMOs65/uz0YOJHCWwmgaOP8eIgGsX/C48duPzCERHQxfVLQi2QlSPGZGcBlB/NA1AKPX6HaAd53M1FA3AbPeqwI9Zvb0aspVoDHnxeS2m//fl8MBEbotJle1sza1EbEnp2ut84dmsIRQddgzgJI0dvkHUqHgBVFFB3Scvt5/Hhf8rQuUYNLkPZZb6qqsaiUBnfbeIBuAZ9deWGl5iHDgAAAABJRU5ErkJggg==
          action:
            alias: changePassword
            type: manageContent
            manageParams:
              manageMode: edit
              typologyId: smartStorageChangePassword
              controllerName: smartStorages
              deploymentId: "{{ id }}"
              enableCancelCreationModal: false
        - label: >-
            PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.ACTIONS.RENEW_NOW
          icon: >-
            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAnCAYAAAB9qAq4AAAAAXNSR0IArs4c6QAAAx9JREFUWAnNmN1t2zAQxzWCAdFAHzNCRvAIHSEjCBYF9C3aoNkg3cB5K2Dx5G6QbNBuoBHc/vlhfoiUpcp0G8AQI5HHH493x+MVxcq/TfX9oazF521DT4x3LX5oq3fHx5Xilw/fVIeNhGnEgXEaGKfzld/AGnEo98en5bMtGAGwPyDPM6Gi0GVNPyEDWl8wdVFgdVMrZLyr0mD9wLh4K2vxzWyxatMPxvFtrGGATs3nwaOjERIOUloTJ/PdPuXE7RxNbJvjI+NUbZse2vM129Dhqgy1ajOwaw29Mn65JRehapJuZ/osfcJ2Q1BocxIyBhiDK2t62VSnzVKoWH/GqXW1OQkZAo7h+qHc0809EGHItWsFGVFACMgaQvjQ29oP2+aULZZp+3QcqT+NNO4CYhUWjs5Y5WjAjV+oAG8UgmdXeVO4gC4c7MTrmPGfshYvztyDZ+sTgBfv1YOfczECyPduG02KBYDnXICQy3i3i2rx05fTg0/v2oPXzr7ljPfvFjKwxZzamSvb382IR88VlKsfdtNqkIZc86ySy7j4ZSARJ1cJyzG43Is3AyiTF3O0TZ6HOUgSMv2Y2FVBmHHiT0JA7te+o3TtfwfoHn1oF+6LsqbX3BqaIx9MEg6dddojj7Vt07/PEXDXPjgHjdcgP/MO6ruSTEzmxh6ciRNd/80nz7UbOuSmQGhT3qou+rG2d4FLZhKZSMPE2DExL8ULIHv3evk1E5sUOzN7QnZtM6hAi/iYzRZVUmC3V1/0Pe0prTqAWBrjVovJW9aNVYviQHrLA0Cd7kzfsm4MOL5F0qu1yQAQc7snCzrmOl10lcyBobOaG1tvMvkIoNpq/+aPVByh4VbKU2FGOOm9BJIOMUoWUpPGyhOe26cGXnmfqJRdvHU2IOYJIfWWzy+daVjpCLKKFquUkXdRXwQI+Ui7E3FLVk6VRrqdawJoq7JGV5W1gJ05jqfsS8kchzJzy8R3tK9siP0MbSZAI/HLGHnsaWqLkUKRne7vWmp14xqf9boY0OUdLkPt3bIlXZmqUP5lNX0wTpfbmGzX9KFPiGrN7ew3vzAR/Hu6qScAAAAASUVORK5CYII=
          action:
            alias: renew
            type: createFormAndSubmit
            url: '/web/smartStorages/renewformdata?id={{ id }}'
            verb: 'get'
            service: "deployment"

        - label: >-
            PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.ACTIONS.UPGRADE
          icon: >-
            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAgCAYAAAAIXrg4AAAAAXNSR0IArs4c6QAAAOFJREFUSA3tldsNwyAMRbNDyX6doSLfYa5WdJWOknIJpNQ8bNp8goQCln0PMU48TR3jcrtfMTtC5K5K29XNLcxVHinwJOLnQiri50AY8f8gVHxeni9n86LpOtj67oSKK22N0g8TAWGd7D1YBimJow4oYLcBfFQW3q4NqYnXAF2QlngLIIJw4hygCcGn7wCx5PA0CKCjdAe5z/ed+N/KvNgUUBSHkASw+30g0PaHwOLY0GOFvRQAd4lehukBZMESwwCwWRopGiliM8A6jCoaKWIzwDqgicTWyjUnVqzm8EunegNamrde9khW8QAAAABJRU5ErkJggg==
          action:
            alias: upgrade
            type: createFormAndSubmit
            url: '/web/smartStorages/upgradeformdata?id={{ id }}'
            verb: 'get'
            service: "deployment"
        - label: >-
            PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.ACTIONS.UPGRADE_RENEW
          icon: >-
            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAOCAYAAAAfSC3RAAAAAXNSR0IArs4c6QAAAIhJREFUOBGd0l0KgCAMAOAdIWgPPXZECYPe6kb11kNK3agjVCuFGbVGwvxBP6coACuZGUusXY/WzXJMhjGAoplLtH4RYkXrN5pPoDQ4QBuQHjLUXVdQZOSITqSCd6SCT+gTviERSugVfiGCeeWG5B01iCB9Egrqgxadi2P1C4VsBq1PP23cVWh3jdyP5/46GEoAAAAASUVORK5CYII=
          idIdentifier: change_password_btn
          action:
            alias: renewAndUpgrade
            type: createFormAndSubmit
            url: '/web/smartStorages/renewandupgradeformdata?id={{ id }}'
            verb: 'get'
            service: "deployment"

    costList:
      labelCost: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.COSTS
      valueCost: "{{ monthlyUnitPrice }}"
      iva: true
      currency: "{{ currency }}"
      labelPricing: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.EXPIRATION_DATE
      date: "{{ dueDate }}"
      toggle:
        label: labeltest
        disabled: false
        value: "{{ autoRenewEnabled }}"
        key: toggleManage
        action:
          #          Esempio con toggle service (senza modali)
          #          verb: put
          #          type: toggle
          #          errorMessage: PROVISIONING_FILE.PROVISIONING.SERVER.DETAIL.ERROR_MESSAGE
          #          service: deployment
          #          url: /web/server/{{id}}/testapi
          type: toggleManage
          modalData:
            value: value
          options:
            true:
              type: manageContent
              alias: renew
              manageParams:
                manageMode: create
                typologyId: smartStorageRenew
                controllerName: smartStorages
                deploymentParentId: "{{ id }}"
                enableCancelCreationModal: false
                enableOnInit: true
                otherParams:
                  dueDate: "{{dueDate}}"
                  encodedDueDate: "{{encodedDueDate}}"
                  paymentMethodId: "{{autoRenewDeviceId}}"
                closeCallBack:
                  type: toggleOldValue

            false:
              type: manageContent
              alias: renew
              manageParams:
                manageMode: create
                typologyId: smartStorageDisableRenew
                controllerName: smartStorages
                deploymentParentId: "{{ id }}"
                enableCancelCreationModal: false
                enableOnInit: true
                otherParams:
                  dueDate: "{{dueDate}}"
                  encodedDueDate: "{{encodedDueDate}}"
                  paymentMethodId: "{{autoRenewDeviceId}}"
                closeCallBack:
                  type: toggleOldValue
        options:
          - value: "true"
            label: >-
              PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TOGGLE.TRUE
          - value: "false"
            label: >-
              PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TOGGLE.FALSE
      widget:
        - layout: paragraph
          paddingButton: 0.5
          description: >-
            PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TOGGLE.DESCRIPTION

        - layout: conditional
          if: "{{autoRenewEnabled}}"
          then:
            - layout: header

            - layout: button
              buttons:
                - label: >-
                    PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.MANAGE_PAYMENT
                  kind: solid
                  skin: primary
                  action:
                    type: manageContent
                    alias: activate
                    manageParams:
                      manageMode: create
                      typologyId: smartStorageActivate
                      controllerName: smartStorages
                      deploymentParentId: "{{ id }}"
                      enableCancelCreationModal: false
                      enableOnInit: true
                      otherParams:
                        dueDate: "{{dueDate}}"
                        encodedDueDate: "{{encodedDueDate}}"
                        paymentMethodId: "{{autoRenewDeviceId}}"


    widget:
      - layout: header

      - layout: message
        title: >-
          PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.GUIDE_BANNER.TITLE
        type: info
        direction: horizontal
        buttons:
          - text: >-
              PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.GUIDE_BANNER.BTN
            href: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.GUIDE_BANNER.HREF
            kind: ghost

      - layout: conditional
        if: "{{isFirstSetupDone}}"
        then:
        else:
        - layout: message
          title: >-
            PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.ACTIVE_BANNER.TITLE
          type: info
          direction: horizontal
          buttons:
            - text: >-
                PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.ACTIVE_BANNER.BTN
              kind: ghost
              description:
                PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.ACTIVE_BANNER.DESCRIPTION
              action:
                type: manageContent
                alias: renew
                manageParams:
                  manageMode: create
                  typologyId: smartStorageActivate
                  controllerName: smartStorages
                  deploymentParentId: "{{ id }}"
                  deploymentId: "{{ id }}"
                  enableCancelCreationModal: false
                  enableOnInit: true
                  otherParams:
                    username: "{{username}}"


      - layout: tabs
        tabData:
          - tabKey: information
            tabTitle: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.GENERAL_INFORMATION.TAB_TITLE
            disabled: "{{tabDisabled}}"
            widget:
              - layout: conditional
                if: "{{isFirstSetupDone}}"
                then:
                  - layout: keyValue
                    labels:
                      - text: >-
                          PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.GENERAL_INFORMATION.SERVER
                        info: "{{server}}"
                      - text: >-
                          PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.GENERAL_INFORMATION.USERNAME
                        info: "{{ username}}"
                      - text: >-
                          PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.GENERAL_INFORMATION.SAMBA
                        info: "{{samba}}"

          - tabKey: protocol
            tabTitle: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TAB_TITLE
            disabled: "{{tabDisabled}}"
            widget:
              - layout: message
                description: >-
                  PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.BANNER
                type: info
                direction: horizontal

              - layout: keyValue
                api:
                  verb: get
                  loader: true
                  service: deployment
                  url: "/web/smartstorages/{{id}}/protocols"
                  model:
                    rows:
                      - widget:
                          - layout: paragraph
                            paddingButton: 0.5
                            description: >-
                              PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.SAMBA
                          - layout: form
                            elements:
                              - summaryType: optionLabel
                                input:
                                  key: samba
                                  type: toggle
                                  apiCallbackDataTrue:
                                    verb: post
                                    loader: true
                                    service: deployment
                                    url: "/web/smartstorages/{{id}}/protocols"
                                    message: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TOAST_MESSAGE_ACTIVE
                                    data:
                                      name: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.SAMBA
                                      protocolType: "samba"
                                  apiCallbackDataFalse:
                                    verb: delete
                                    loader: true
                                    service: deployment
                                    url: "/web/smartstorages/{{id}}/protocols?protocolType=samba"
                                    message: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TOAST_MESSAGE_INACTIVE
                                    data:
                                      name: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.SAMBA
                                  textPlacement: "left"
                                  value: "{{[[samba]]}}"
                                  disabled: "{{[[sambaUnknowValue]]}}"
                                  options:
                                    - value: 'true'
                                      label: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.STATE.ACTIVE
                                    - value: 'false'
                                      label: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.STATE.INACTIVE
                      - widget:
                          - layout: paragraph
                            paddingButton: 0.5
                            description: >-
                              PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.SSH
                          - layout: form
                            elements:
                              - summaryType: optionLabel
                                input:
                                  key: ssh
                                  type: toggle
                                  textPlacement: "left"
                                  value: "{{[[ssh]]}}"
                                  disabled: "{{[[sshUnknowValue]]}}"
                                  apiCallbackDataTrue:
                                    verb: post
                                    loader: true
                                    service: deployment
                                    url: "/web/smartstorages/{{id}}/protocols"
                                    message: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TOAST_MESSAGE_ACTIVE
                                    data:
                                      protocolType: "ssh"
                                      name: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.SSH
                                  apiCallbackDataFalse:
                                    verb: delete
                                    loader: true
                                    service: deployment
                                    url: "/web/smartstorages/{{id}}/protocols?protocolType=ssh"
                                    message: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TOAST_MESSAGE_INACTIVE
                                    data:
                                      name: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.SSH
                                  options:
                                    - value: 'true'
                                      label: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.STATE.ACTIVE
                                    - value: 'false'
                                      label: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.STATE.INACTIVE
                      - widget:
                          - layout: paragraph
                            paddingButton: 0.5
                            description: >-
                              PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.WEBDAV
                          - layout: form
                            elements:
                              - summaryType: optionLabel
                                input:
                                  key: webDav
                                  type: toggle
                                  textPlacement: "left"
                                  value: "{{[[webDav]]}}"
                                  disabled: "{{[[webDavUnknowValue]]}}"
                                  apiCallbackDataTrue:
                                    verb: post
                                    loader: true
                                    service: deployment
                                    url: "/web/smartstorages/{{id}}/protocols"
                                    message: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TOAST_MESSAGE_ACTIVE
                                    data:
                                      protocolType: "webDav"
                                      name: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.WEBDAV
                                  apiCallbackDataFalse:
                                    verb: delete
                                    loader: true
                                    service: deployment
                                    url: "/web/smartstorages/{{id}}/protocols?protocolType=webDav"
                                    message: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TOAST_MESSAGE_INACTIVE
                                    data:
                                      name: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.WEBDAV
                                  options:
                                    - value: 'true'
                                      label: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.STATE.ACTIVE
                                    - value: 'false'
                                      label: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.STATE.INACTIVE
                      - widget:
                          - layout: paragraph
                            paddingButton: 0.5
                            description: >-
                              PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.EXTERNAL_REACHABILITY
                          - layout: form
                            elements:
                              - summaryType: optionLabel
                                input:
                                  key: externalReachability
                                  type: toggle
                                  textPlacement: "left"
                                  value: "{{[[externalReachability]]}}"
                                  disabled: "{{[[externalReachabilityUnknowValue]]}}"
                                  apiCallbackDataTrue:
                                    verb: post
                                    loader: true
                                    service: deployment
                                    url: "/web/smartstorages/{{id}}/protocols"
                                    message: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TOAST_MESSAGE_ACTIVE
                                    data:
                                      protocolType: "externalReachability"
                                      name: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.EXTERNAL_REACHABILITY
                                  apiCallbackDataFalse:
                                    verb: delete
                                    loader: true
                                    service: deployment
                                    url: "/web/smartstorages/{{id}}/protocols?protocolType=externalReachability"
                                    message: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TOAST_MESSAGE_INACTIVE
                                    data:
                                      name: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.EXTERNAL_REACHABILITY
                                  options:
                                    - value: 'true'
                                      label: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.STATE.ACTIVE
                                    - value: 'false'
                                      label: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.STATE.INACTIVE
                      - widget:
                          - layout: paragraph
                            paddingButton: 0.5
                            description: >-
                              PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.SNAPSHOT
                          - layout: form
                            elements:
                              - summaryType: optionLabel
                                input:
                                  key: snapShotDirectoryDisplay
                                  type: toggle
                                  textPlacement: "left"
                                  value: "{{[[snapShotDirectoryDisplay]]}}"
                                  disabled: "{{[[snapShotDirectoryDisplayUnknowValue]]}}"
                                  apiCallbackDataTrue:
                                    verb: post
                                    loader: true
                                    service: deployment
                                    url: "/web/smartstorages/{{id}}/protocols"
                                    message: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TOAST_MESSAGE_ACTIVE
                                    data:
                                      protocolType: "snapShotDirectoryDisplay"
                                      name: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.SNAPSHOT
                                  apiCallbackDataFalse:
                                    verb: delete
                                    loader: true
                                    service: deployment
                                    url: "/web/smartstorages/{{id}}/protocols?protocolType=snapShotDirectoryDisplay"
                                    message: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.TOAST_MESSAGE_INACTIVE
                                    data:
                                      name: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.SNAPSHOT
                                  options:
                                    - value: 'true'
                                      label: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.STATE.ACTIVE
                                    - value: 'false'
                                      label: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.PROTOCOL.STATE.INACTIVE

          - tabKey: smartFolder
            tabTitle: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SMART_FOLDER.TAB_TITLE
            disabled: "{{tabDisabled}}"
            widget:
              - layout: accordionTreeGraph
                api:
                  verb: get
                  service: deployment
                  url: '/web/smartstorages/{{id}}/smartfolders'
                  model:
                    data:
                      name: "{{[[name]]}}"
                      children: "{{[[children]]}}"

              - layout: header
                actions:
                  - label: >-
                      PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.FOLDER.BTN_CREATE_SMART_FOLDER
                    skin: primary
                    contentStart:
                      symbol: add
                    action: *createSmartFolder
              - layout: table
                tableTemplateId: smartStoragesFolder
                deploymentId: '{{ id }}'


          - tabKey: snapshot
            tabTitle: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.TAB_TITLE
            disabled: "{{tabDisabled}}"
            widget:
              - layout: header
                actions:
                  - label: >-
                      PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.BTN_CREATE_SNAPSHOT
                    skin: primary
                    contentStart:
                      symbol: add
                    action: *createSnapshot
              - layout: table
                tableTemplateId: automaticSnapshot
                deploymentId: '{{ id }}'

              - layout: header
                actions:
                  - label: >-
                      PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.BTN_CREATE_MANUAL_SNAPSHOT
                    skin: primary
                    contentStart:
                      symbol: add
                    action: *createSnapshot
              - layout: table
                tableTemplateId: manualSnapshot
                deploymentId: '{{ id }}'

          - tabKey: statistics
            tabTitle: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.TAB_TITLE
            disabled: "{{tabDisabled}}"
            widget:
            - layout: message
              title: >-
                 PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.BANNER.TITLE
              description: >-
                 PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.BANNER.MESSAGE
              type: info
              direction: vertical
            - layout: containerCard
              datasourceCard: true
              classData: col-md-4 p-2
              api:
                verb: get
                service: deployment
                url: '/web/smartstorages/{{id}}/statistics'

              data:
                - id: smart_Storage
                  title: "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.SPACE_AVAILABLE_CHART.TITLE"
                  bodyCustom:
                    widget:
                        - layout: chart
                          type: "donut"
                          model:
                            title: "{{[[availableSpaceChart.title]]}}"
                            data: "{{[[availableSpaceChart.data]]}}"
                          title: "66%"
                          subtitle: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.USED
                  hasFooter: false
                - id: test
                  title: "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.SMART_FOLDER_CHART.TITLE"

                  switchButtons:
                    - id: "test"
                      text: "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.SMART_FOLDER_CHART.BUTTONS.SHOW_TABLE"
                      skin: "primary"
                      hasBackground: true
                      kind: "solid"
                      isLink: false
                      isInModal: true
                      openPath: ""
                      hasSeparator: true;
                    - id: "test2"
                      text: "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.SMART_FOLDER_CHART.BUTTONS.HIDE_TABLE"
                      skin: "primary"
                      hasBackground: true
                      kind: "outline"
                      isLink: false
                      openPath: ""
                      hasSeparator: true;
                      # widget:
                      # - layout: table
                      #   tableTemplateId: smartFolderSpaceUsed
                      #   deploymentId: '{{ id }}'
                  bodyCustom:
                    widget:
                        - layout: chart
                          type: "donut"
                          model:
                            title: "{{[[smartFolderChart.title]]}}"
                            data: "{{[[smartFolderChart.data]]}}"
                          subtitle: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.USED
                  hasFooter: true
                  footerClass: "d-flex justify-content-center"

                - id: test2
                  title: "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.SNAPSHOT_CHART.TITLE"
                  bodyCustom:
                    widget:
                        - layout: chart
                          type: "donut"
                          model:
                            title: "{{[[snapshotChart.title]]}}"
                            data: "{{[[snapshotChart.data]]}}"
                          title: "66%"
                          subtitle: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.USED
                  switchButtons:
                    - id: "test"
                      text: "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.SNAPSHOT_CHART.BUTTONS.SHOW_TABLE"
                      skin: "primary"
                      hasBackground: true
                      kind: "solid"
                      isLink: false
                      openPath: ""
                      hasSeparator: true;
                    - id: "test2"
                      text: "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.STATISTICS.SNAPSHOT_CHART.BUTTONS.HIDE_TABLE"
                      skin: "primary"
                      hasBackground: true
                      kind: "outline"
                      isLink: false
                      openPath: ""
                      hasSeparator: true;
                      # widget:
                      #   - layout: table
                      #     tableTemplateId: snapshotsSpaceUsed
                      #     deploymentId: '{{ id }}'
                  hasFooter: true

          # - tabKey: activityLog
          #   tabTitle: PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.ACTIVITY_LOG.TAB_TITLE
          #   disabled: "{{tabDisabled}}"

      - width: 1.2

  `

  smartStorageManualTable = {
    "_id": {
      "$oid": "67f3b1049bdf80de7e10e8dd"
    },
    "entity": "manualSnapshot",
    "emptyTemplate": {
      "icon": "snapshot",
      "titles": [
        {
          "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.EMPTY_TEMPLATE_TABLE.ROW_1",
          "classCustom": "fw-bold"
        },
        {
          "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.EMPTY_TEMPLATE_TABLE.ROW_2",
          "classCustom": ""
        }
      ],
      "buttons": [
        {
          "id": "manualSnapshot",
          "label": "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.EMPTY_TEMPLATE_TABLE.CREATE_BTN",
          "opaKey": "manualSnapshot",
          "morningstar": true,
          "contentEnd": {
            "symbol": "arrow-right"
          }
        }
      ]
    },
    "api": {
      "endpoint": "/web/smartStorages/{deploymentId}/snapshots/search",
      "parameters": {
        "page": 0,
        "limit": 8,
        "filters": [],
        "orders": [],
        "search": "",
        "externalPaging": true,
        "dataLimits": [
          {
            "name": "8",
            "value": 8
          },
          {
            "name": "15",
            "value": 15
          },
          {
            "name": "25",
            "value": 25
          },
          {
            "name": "50",
            "value": 50
          }
        ]
      },
      "service": "deployment",
      "verb": "get"
    },
    "filters": {
      "data": [],
      "search": {
        "keys": [
          "snapshot"
        ],
        "name": "FILTER_TABLE.SEARCH_PLACEHOLDER_KMS"
      },
      "manageColumns": true,
      "selectionType": "none"
    },
    "modal": {
      "deleteAction": {
        "title": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MODAL.MANUAL_SNAPSHOT.DELETE.TITLE",
        "keyword": true,
        "button": [
          {
            "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MODAL.MANUAL_SNAPSHOT.DELETE.CONFIRM_BTN",
            "skin": "danger"
          },
          {
            "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MODAL.MANUAL_SNAPSHOT.DELETE.CANCEL_BTN",
            "skin": "primary"
          }
        ],
        "widget": [
          {
            "layout": "paragraph",
            "description": "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MODAL.MANUAL_SNAPSHOT.DELETE.PARAGRAPH"
          }
        ]
      },
      "disassociateAction": {
        "title": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MODAL.MANUAL_SNAPSHOT.APPLY.TITLE",
        "button": [
          {
            "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MODAL.MANUAL_SNAPSHOT.APPLY.CONFIRM_BTN",
            "skin": "primary"
          },
          {
            "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MODAL.MANUAL_SNAPSHOT.APPLY.CANCEL_BTN",
            "skin": "primary"
          }
        ],
        "widget": [
          {
            "layout": "paragraph",
            "description": "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MODAL.MANUAL_SNAPSHOT.APPLY.PARAGRAPH"
          }
        ]
      }
    },
    "multipleActions": [
      {
        "name": "PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MULTIPLE_ACTION.XLS",
        "key": "export",
        "endpoint": "/typology/{typologyId}/export-deployments",
        "disabled": false,
        "service": "deployment",
        "verb": "get"
      }
    ],
    "excelOptions": {
      "rows": [
        {
          "id": 1,
          "name": "FILTER_TABLE.EXPORT_DATA.RADIO_KMS_FILTERED",
          "nameTranslate": true,
          "checked": false
        },
        {
          "id": 2,
          "name": "FILTER_TABLE.EXPORT_DATA.RADIO_KMS_SELECTED",
          "nameTranslate": true,
          "checked": false
        },
        {
          "id": 3,
          "name": "FILTER_TABLE.EXPORT_DATA.RADIO_KMS_ALL",
          "nameTranslate": true,
          "checked": true
        }
      ],
      "columns": [
        {
          "id": 4,
          "name": "FILTER_TABLE.EXPORT_DATA.RADIO_SHOW_COLUMNS",
          "nameTranslate": true,
          "checked": false
        },
        {
          "id": 5,
          "name": "FILTER_TABLE.EXPORT_DATA.RADIO_ALL_COLUMNS",
          "nameTranslate": true,
          "checked": true
        }
      ]
    },
    "columns": [
      {
        "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.COLUMN.SMART_FOLDER",
        "flexGrow": 1,
        "width": 100,
        "frozenLeft": false,
        "frozenRight": false,
        "key": "smartFolder",
        "sort": true,
        "type": "default",
        "show": {
          "value": true,
          "disabled": false,
          "persistence": true,
          "order": 2
        },
        "tags": [],
        "more": []
      },
      {
        "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.COLUMN.SNAPSHOT",
        "flexGrow": 1,
        "width": 100,
        "frozenLeft": false,
        "frozenRight": false,
        "key": "snapshot",
        "sort": true,
        "type": "default",
        "show": {
          "value": true,
          "disabled": true,
          "persistence": true,
          "order": 2
        },
        "tags": [],
        "more": []
      },
      {
        "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.COLUMN.CREATION_DATE",
        "flexGrow": 1,
        "width": 100,
        "frozenLeft": false,
        "frozenRight": false,
        "key": "creationDate",
        "sort": true,
        "type": "date",
        "show": {
          "value": true,
          "disabled": false,
          "persistence": true,
          "order": 2
        },
        "tags": [],
        "more": []
      },
      {
        "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.COLUMN.USED",
        "flexGrow": 1,
        "width": 100,
        "frozenLeft": false,
        "frozenRight": false,
        "key": "snapshotSizeInfo.size",
        "sort": true,
        "type": "default",
        "show": {
          "value": true,
          "disabled": false,
          "persistence": true,
          "order": 2
        },
        "tags": [],
        "more": []
      },
      {
        "label": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.COLUMN.REFERENCED",
        "flexGrow": 1,
        "width": 100,
        "frozenLeft": false,
        "frozenRight": false,
        "key": "snapshotSizeInfo.referencedSize",
        "sort": true,
        "type": "default",
        "show": {
          "value": true,
          "disabled": false,
          "persistence": true,
          "order": 2
        },
        "tags": [],
        "more": []
      },
      {
        "flexGrow": 1,
        "width": 100,
        "frozenLeft": false,
        "frozenRight": true,
        "key": "",
        "sort": false,
        "type": "more",
        "show": {
          "value": true,
          "disabled": false,
          "persistence": true,
          "order": 8
        },
        "tags": [],
        "more": []
      }
    ],
    "actions": [
      {
        "name": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.MORE_ACTION.APPLY",
        "key": "disassociate",
        "endpoint": "/web/smartStorages/{deploymentId}/snapshots/{id}/apply",
        "deploymentParentId": false,
        "service": "deployment",
        "verb": "post",
        "enableCancelCreationModal": false,
        "fields": [],
        "alias": "apply",
        "toast": {
          "message": "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.ACTION_MESSAGES.APPLY.MESSAGE",
          "button": "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.ACTION_MESSAGES.DELETE.GHOST_BUTTON"
        }
      },
      {
        "name": "PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.MORE_ACTION.DELETE",
        "key": "delete",
        "endpoint": "/web/smartstorages/{deploymentId}/snapshots?snapshotId={id}",
        "toast": {
          "message": "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.ACTION_MESSAGES.DELETE.MESSAGE",
          "button": "PROVISIONING_FILE.PROVISIONING.SMARTSTORAGE.DETAIL.TABS.SNAPSHOT.MANUAL_SNAPSHOT_TABLE.ACTION_MESSAGES.DELETE.GHOST_BUTTON"
        },
        "deploymentParentId": true,
        "service": "deployment",
        "verb": "delete",
        "enableCancelCreationModal": false,
        "fields": []
      }
    ]
  }

  constructor() {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    let url = request.url;
    //request = this.getNewRequest(request, url);

    if (
      !url.includes('smartStorage') && !url.includes('napshot')
    ) {
      return next.handle(request);
    }

    if (url.includes('/select?')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            // newRes['body'].content = this.selectResponse.body;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('/datasource')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            //newRes['body'] = this.connectionTable;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('/multiselect')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
           // newRes['body'] = this.datasourceConnectioCreate;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('/virtualSwitch')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            let test = true;
            // @ts-ignore
            newRes['body'] = this.virtualTable;
            // @ts-ignore
            newRes['body'] = newRes['body'].map((x: any) => {
              test = !test;
              x.connectionNotExists = test;
              return x;
            });
            //newRes['body'] = [];
            // @ts-ignore
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('/firewalls/search')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            newRes['body'] = this.firewallTable;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('/firewalls/66e95cb3135ed7297f1227f2')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            newRes['body'] = this.firewallDetail;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('/templates/detail?id=smartStorage')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            let test = true;
           // newRes['body'].content = this.smartStorageDetail;
            // newRes['body'].values = newRes['body'].values.map((x: any) => {
            //   test = !test;
            //   x.connectionNotExists = false;
            //   return x;
            // });
            // // @ts-ignore
            // newRes['body'] = newRes['body'].values;
            // //newRes['body'] = [];
            // // @ts-ignore
            // return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('/templates/filters?id=manualSnapshot')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            let test = true;
            // @ts-ignore
            newRes['body'] = this.smartStorageManualTable;
            // newRes['body'].values = newRes['body'].values.map((x: any) => {
            //   test = !test;
            //   x.connectionNotExists = false;
            //   return x;
            // });
            // // @ts-ignore
            // newRes['body'] = newRes['body'].values;
            // //newRes['body'] = [];
            // // @ts-ignore
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('/actions')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            // newRes["body"].content = this.actionsResponse.body
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else {
      return next.handle(request);
    }
  }

  getNewRequest(request: any, url: string) {
    if (
      url.includes('/servers') ||
      url.includes('/virtualSwitches') ||
      url.includes('/switches') ||
      url.includes('id=switches') ||
      url.includes('/swaases/') ||
      (url.includes('firewall') && !url.includes('templates/filters'))
    ) {
      url = url.replaceAll('servers', 'kms');
      url = url.replaceAll('switches', 'kms');
      url = url.replaceAll('firewalls', 'kms');

      if (!url.includes('select') && !url.includes('datasource')) {
        url = url.replaceAll('swaases/3/virtualSwitches', 'kms/search');
      }

      //url = url.replaceAll('switches', 'loadBalancers');
      url = url.replaceAll(
        '66e95cb3135ed7297f1227f2',
        '676e2a7c451b8179b06bd085'
      );
      return request.clone({url});
    } else {
      return request;
    }
  }
}
