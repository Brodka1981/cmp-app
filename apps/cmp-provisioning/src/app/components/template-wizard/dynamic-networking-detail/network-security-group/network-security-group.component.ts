import {Component, Input, OnInit, ViewChild, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {ToastLevelEnum, ToastService} from 'shared-lib';
import {DeploymentService} from '../../../../core/services/deployment-service/deployment.service';
import {DynamicModalComponent} from '../../dynamic-modal/dynamic-modal.component';
import {IAction, ISecurityGroup} from '../models/network-detail.models';

@Component({
  selector: 'aru-network-security-group',
  templateUrl: './network-security-group.component.html',
  styleUrls: ['./network-security-group.component.scss'],
  standalone: false
})
export class NetworkSecurityGroupComponent implements OnInit {
  private deploymentService = inject(DeploymentService);
  private translocoService = inject(TranslocoService);
  private toastService = inject(ToastService);

  @Input() index!: number;
  @Input() fieldset: any;
  @ViewChild('securityGroupModal')
  private modalComponentDisconnect!: DynamicModalComponent;
  securityGroups: ISecurityGroup[] = [];
  securityGroupFakes: ISecurityGroup[] = [];
  securityGroupWithFakes: ISecurityGroup[] = [];
  securityGroupSelectedId: string;
  disabledConnect: boolean = false;
  disabledDisconnect: boolean = false;

  ngOnInit(): void {
    this.loadFakeSecurityGroups();
    this.addSecurityGroups(this.fieldset.model.securityGroups);
    this.checkActions();
  }

  loadFakeSecurityGroups() {
    let securityGroupsNotLinked = 4 - this.securityGroups.length;
    for (let index = 0; index < securityGroupsNotLinked; index++) {
      this.securityGroupFakes.push({id: '', name: '', linked: false});
    }
  }

  addSecurityGroup(securityGroup: ISecurityGroup) {
    securityGroup.linked = true;
    this.securityGroups.push(securityGroup);
    this.updateSecurityGroups();
  }

  removeSecurityGroup(securityGroupId: string) {
    this.securityGroups = this.securityGroups.filter(
      (s) => s.id != securityGroupId
    );
    this.updateSecurityGroups();
  }

  addSecurityGroups(securityGroups: ISecurityGroup[]) {
    securityGroups.forEach((s) => {
      s.linked = true;
      this.securityGroups.push(s);
    });
    this.updateSecurityGroups();
  }

  updateSecurityGroups() {
    this.securityGroups.sort((a, b) => a.name.localeCompare(b.name));
    this.securityGroupWithFakes = [
      ...this.securityGroups,
      ...this.securityGroupFakes.slice(
        0,
        this.securityGroupFakes.length - this.securityGroups.length
      )
    ];
  }

  openModalSelect() {
    this.modalComponentDisconnect.fieldset = {
      title:
        'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SG_SECTION.SELECT_MODAL.TITLE',
      button: [
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SG_SECTION.SELECT_MODAL.BUTTON_DELETE',
          skin: 'danger'
        },
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SG_SECTION.SELECT_MODAL.BUTTON_CANCEL',
          skin: 'primary'
        }
      ],
      widget: [
        {
          layout: 'paragraph',
          description:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SG_SECTION.SELECT_MODAL.SUB_TITLE'
        },
        {
          layout: 'form',
          elements: [
            {
              label:
                'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SG_SECTION.SELECT_MODAL.LABEL',
              input: {
                key: 'securityGroup',
                type: 'select',
                model: {
                  value: '{{ key }}',
                  label: '{{ name }}'
                },
                api: {
                  verb: 'get',
                  service: 'deployment',
                  url: `/web/cloudservers/linkableSecurityGroups/${this.fieldset.model.deploymentId}?api-version=1.0`
                }
              }
            }
          ]
        }
      ],
      enableOnInit: true
    };
    this.modalComponentDisconnect.btnDismissCallBack =
      this.connectSecurityGroup.bind(this);
    this.modalComponentDisconnect.open();
  }

  openModalDisconnect(securityGroupId: string) {
    this.securityGroupSelectedId = securityGroupId;
    this.modalComponentDisconnect.fieldset = {
      title:
        'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SG_SECTION.DISCONNECT_MODAL.TITLE',
      button: [
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SG_SECTION.DISCONNECT_MODAL.BUTTON_DELETE',
          skin: 'danger'
        },
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SG_SECTION.DISCONNECT_MODAL.BUTTON_CANCEL',
          skin: 'primary'
        }
      ],
      keyword: true,
      captchaKey:
        'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SG_SECTION.DISCONNECT_MODAL.CAPTCHAKEY',
      widget: [
        {
          layout: 'paragraph',
          description:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.SG_SECTION.DISCONNECT_MODAL.PARAGRAPH'
        }
      ]
    };
    this.modalComponentDisconnect.btnDismissCallBack =
      this.disconnectSecurityGroup.bind(this);
    this.modalComponentDisconnect.open();
  }

  private connectSecurityGroup(data: any) {
    // Recupero il deploymentId
    const uriSplit = data.securityGroup.split('/');
    const securityGroupId = uriSplit[uriSplit.length - 1];

    this.deploymentService
      .postAction(
        'cloudservers',
        this.fieldset.model.projectId,
        this.fieldset.model.deploymentId,
        'associateSecurityGroup',
        {
          uri: data.securityGroup
        }
      )
      .subscribe({
        next: () => {
          this.deploymentService
            .getDetailById(securityGroupId, '', 'securityGroups')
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

  private disconnectSecurityGroup() {
    this.deploymentService
      .postAction(
        'cloudservers',
        this.fieldset.model.projectId,
        this.fieldset.model.deploymentId,
        'deassociateSecurityGroup',
        {
          uri: `/projects/${this.fieldset.model.projectId}/Aruba.Network/vpcs/${this.fieldset.model.vpcId}/securityGroups/${this.securityGroupSelectedId}`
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
      actions.findIndex(
        (_) => _.key === 'associatesecuritygroup' && !_.disabled
      ) > -1
    );
    this.disabledDisconnect = !(
      actions.findIndex(
        (_) => _.key === 'deassociatesecuritygroup' && !_.disabled
      ) > -1
    );
  }
}
