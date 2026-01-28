import {Component, Input, OnInit, ViewChild, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {ToastLevelEnum, ToastService} from 'shared-lib';
import {DeploymentService} from '../../../../core/services/deployment-service/deployment.service';
import {DynamicModalComponent} from '../../dynamic-modal/dynamic-modal.component';
import {IAction, ISubnet} from '../models/network-detail.models';

@Component({
  selector: 'aru-network-subnet',
  templateUrl: './network-subnet.component.html',
  styleUrls: ['./network-subnet.component.scss'],
  standalone: false
})
export class NetworkSubnetComponent implements OnInit {
  private deploymentService = inject(DeploymentService);
  private translocoService = inject(TranslocoService);
  private toastService = inject(ToastService);

  @Input() index!: number;
  @Input() fieldset: any;
  @ViewChild('subnetModal')
  private modalComponentDisconnect!: DynamicModalComponent;
  subnets: ISubnet[] = [];
  subnetFakes: ISubnet[] = [];
  subnetWithFakes: ISubnet[] = [];
  subnetSelectedId: string;
  disabledConnect: boolean = false;
  disabledDisconnect: boolean = false;

  ngOnInit(): void {
    this.loadFakeSubnets();
    this.addSubnets(this.fieldset.model.subnets);
    this.checkActions();
  }

  loadFakeSubnets() {
    let subnetsNotLinked = 4 - this.subnets.length;
    for (let index = 0; index < subnetsNotLinked; index++) {
      this.subnetFakes.push({id: '', name: '', linked: false});
    }
  }

  addSubnet(subnet: ISubnet) {
    subnet.linked = true;
    this.subnets.push(subnet);
    this.updateSubnets();
  }

  removeSubnet(subnetId: string) {
    this.subnets = this.subnets.filter((s) => s.id != subnetId);
    this.updateSubnets();
  }

  addSubnets(subnet: ISubnet[]) {
    subnet.forEach((s) => {
      s.linked = true;
      this.subnets.push(s);
    });
    this.updateSubnets();
  }

  updateSubnets() {
    this.subnets.sort((a, b) => a.name.localeCompare(b.name));
    this.subnetWithFakes = [
      ...this.subnets,
      ...this.subnetFakes.slice(
        0,
        this.subnetFakes.length - this.subnets.length
      )
    ];
  }

  openModalSelect() {
    this.modalComponentDisconnect.fieldset = {
      title:
        'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SUBNET_SECTION.SELECT_MODAL.TITLE',
      button: [
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SUBNET_SECTION.SELECT_MODAL.BUTTON_DELETE',
          skin: 'danger'
        },
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SUBNET_SECTION.SELECT_MODAL.BUTTON_CANCEL',
          skin: 'primary'
        }
      ],
      widget: [
        {
          layout: 'paragraph',
          description:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SUBNET_SECTION.SELECT_MODAL.SUB_TITLE'
        },
        {
          layout: 'form',
          elements: [
            {
              label:
                'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SUBNET_SECTION.SELECT_MODAL.LABEL',
              input: {
                key: 'subnet',
                type: 'select',
                required: true,
                model: {
                  value: '{{ key }}',
                  label: '{{ name }}'
                },
                api: {
                  verb: 'get',
                  service: 'deployment',
                  url: `/web/cloudservers/linkableSubnets/${this.fieldset.model.deploymentId}?api-version=1.0`
                }
              }
            }
          ]
        }
      ],
      enableOnInit: true
    };
    this.modalComponentDisconnect.btnDismissCallBack =
      this.connectSubnet.bind(this);
    this.modalComponentDisconnect.open();
  }

  openModalDisconnect(subnetId: string) {
    this.subnetSelectedId = subnetId;
    this.modalComponentDisconnect.fieldset = {
      title:
        'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SUBNET_SECTION.DISCONNECT_MODAL.TITLE',
      button: [
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SUBNET_SECTION.DISCONNECT_MODAL.BUTTON_DELETE',
          skin: 'danger'
        },
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SUBNET_SECTION.DISCONNECT_MODAL.BUTTON_CANCEL',
          skin: 'primary'
        }
      ],
      keyword: true,
      captchaKey:
        'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SUBNET_SECTION.DISCONNECT_MODAL.CAPTCHAKEY',
      widget: [
        {
          layout: 'paragraph',
          description:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SUBNET_SECTION.DISCONNECT_MODAL.PARAGRAPH'
        }
      ]
    };
    this.modalComponentDisconnect.btnDismissCallBack =
      this.disconnectSubnet.bind(this);
    this.modalComponentDisconnect.open();
  }

  private connectSubnet(data: any) {
    // Recupero il deploymentId
    const uriSplit = data.subnet.split('/');
    const subnetId = uriSplit[uriSplit.length - 1];

    this.deploymentService
      .postAction(
        'cloudservers',
        this.fieldset.model.projectId,
        this.fieldset.model.deploymentId,
        'associateSubnet',
        {
          uri: data.subnet
        }
      )
      .subscribe({
        next: () => {
          this.deploymentService
            .getDetailById(subnetId, '', 'subnets')
            .subscribe({
              next: (res: any) => {
                window.location.reload();
              },
              error: (e) => {
                if (e.status === 400 && e.error.errors) {
                  e.error.errors?.forEach((er: any) => {
                    this.toastService.showToast(
                      this.translocoService.translate(er.message, er.params),
                      ToastLevelEnum.Danger
                    );
                  });
                }
              }
            });
        },
        error: (e) => {
          if (e.status === 400 && e.error.errors) {
            e.error.errors?.forEach((er: any) => {
              this.toastService.showToast(
                this.translocoService.translate(er.message, er.params),
                ToastLevelEnum.Danger
              );
            });
          }
        }
      });
  }

  private disconnectSubnet() {
    this.deploymentService
      .postAction(
        'cloudservers',
        this.fieldset.model.projectId,
        this.fieldset.model.deploymentId,
        'deassociateSubnet',
        {
          uri: `/projects/${this.fieldset.model.projectId}/Aruba.Network/vpcs/${this.fieldset.model.vpcId}/subnets/${this.subnetSelectedId}`
        }
      )
      .subscribe({
        next: () => {
          window.location.reload();
        },
        error: (e) => {
          if (e.status === 400 && e.error.errors) {
            e.error.errors?.forEach((er: any) => {
              this.toastService.showToast(
                this.translocoService.translate(er.message, er.params),
                ToastLevelEnum.Danger
              );
            });
          }
        }
      });
  }

  checkActions() {
    const actions: IAction[] = this.fieldset.model.actions;
    this.disabledConnect = !(
      actions.findIndex((_) => _.key === 'associatesubnet' && !_.disabled) > -1
    );
    this.disabledDisconnect = !(
      actions.findIndex((_) => _.key === 'deassociatesubnet' && !_.disabled) >
      -1
    );
  }
}
