import {CatalogueService} from '@/apps/cmp-provisioning/src/app/core/services/catalogue-service/catalogue.service';
import {Component, Input, OnInit, ViewChild, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {ToastLevelEnum, ToastService} from 'shared-lib';
import {ManagePageEnum} from '../../../../core/enums/provisioning-pages.enum';
import {Typology} from '../../../../core/models/Typology.model';
import {DeploymentService} from '../../../../core/services/deployment-service/deployment.service';
import {ProvisioningNavigationService} from '../../../../core/services/provisioning-navigation/provisioning-navigation.service';
import {DynamicModalComponent} from '../../dynamic-modal/dynamic-modal.component';
import {IAction, IElasticIp} from '../models/network-detail.models';

@Component({
  selector: 'aru-network-elastic-ip',
  templateUrl: './network-elastic-ip.component.html',
  styleUrls: ['./network-elastic-ip.component.scss'],
  standalone: false
})
export class NetworkElasticIpComponent implements OnInit {
  private catalogueService = inject(CatalogueService);
  private deploymentService = inject(DeploymentService);
  protected navigationService = inject(ProvisioningNavigationService);
  private translocoService = inject(TranslocoService);
  private toastService = inject(ToastService);

  @Input() index!: number;
  @Input() fieldset: any;
  @ViewChild('ipModal')
  private modalComponentDisconnect!: DynamicModalComponent;
  elasticIps: IElasticIp[] = [];
  elasticIpFakes: IElasticIp[] = [];
  elasticIpWithFakes: IElasticIp[] = [];
  elasticIpSelectedId: string;
  disabledConnect: boolean = false;
  disabledDisconnect: boolean = false;

  ngOnInit(): void {
    this.catalogueService.getAllTypologies().subscribe({
      next: (res) => {
        const typology = res.find((_) => _.id == 'elasticIp');
        this.loadElasticIps(typology);
        this.addElasticIps(this.fieldset.model.elasticIps, typology);
        this.checkActions();
      },
      error: () => {
        this.loadElasticIps(undefined);
        this.addElasticIps(this.fieldset.model.elasticIps, undefined);
        this.checkActions();
      }
    });
  }

  private loadElasticIps(typology: Typology | undefined) {
    let elasticIpsNotLinked = 4 - this.elasticIps.length;
    for (let index = 0; index < elasticIpsNotLinked; index++) {
      this.elasticIpFakes.push({
        id: '',
        name: '',
        address: '',
        linked: false,
        category: {
          id: typology ? typology.categoryId : '628e41b1f174da4517e20629',
          name: typology ? typology.category : 'Networking'
        },
        typologyId: typology ? typology.id : 'elasticIp'
      });
    }
  }

  private addElasticIps(ips: IElasticIp[], typology: Typology | undefined) {
    if (ips) {
      ips.forEach((s) => {
        s.linked = true;
        s.category = {
          id: typology ? typology.categoryId : '628e41b1f174da4517e20629',
          name: typology ? typology.category : 'Networking'
        };
        s.typologyId = typology ? typology.id : 'elasticIp';
        this.elasticIps.push(s);
      });
      this.updateElasticIps();
    }
  }

  private updateElasticIps() {
    this.elasticIps.sort((a, b) => a.name.localeCompare(b.name));
    this.elasticIpWithFakes = [
      ...this.elasticIps,
      ...this.elasticIpFakes.slice(
        0,
        this.elasticIpFakes.length - this.elasticIps.length
      )
    ];
  }

  openDetail(elasticIp: IElasticIp) {
    window.open(
      '#/' +
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Typology,
          elasticIp.category.id,
          elasticIp.typologyId,
          elasticIp.id
        ) +
        `?typologies=${elasticIp.category.name}`
    );
  }

  openCreate(elasticIp: IElasticIp) {
    window.open(
      '#/' +
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Create,
          elasticIp.category.id,
          elasticIp.typologyId
        ) +
        `?typologies=${elasticIp.category.name}&nameTypology=PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.IP`,
      '_blank'
    );
  }

  openModalSelect() {
    this.modalComponentDisconnect.fieldset = {
      title:
        'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.ELASTIC_IP_SECTION.SELECT_MODAL.TITLE',
      button: [
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.ELASTIC_IP_SECTION.SELECT_MODAL.BUTTON_DELETE',
          skin: 'danger'
        },
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.ELASTIC_IP_SECTION.SELECT_MODAL.BUTTON_CANCEL',
          skin: 'primary'
        }
      ],
      widget: [
        {
          layout: 'paragraph',
          description:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.ELASTIC_IP_SECTION.SELECT_MODAL.SUB_TITLE'
        },
        {
          layout: 'form',
          elements: [
            {
              label:
                'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.ELASTIC_IP_SECTION.SELECT_MODAL.LABEL',
              input: {
                key: 'ip',
                type: 'select',
                model: {
                  value: '{{ key }}',
                  label: '{{ name }}'
                },
                api: {
                  verb: 'get',
                  service: 'deployment',
                  url: `/web/elasticIps/select?field=name&Location=${this.fieldset.model.location}&ProjectId=${this.fieldset.model.projectId}&Status=NotUsed&api-version=1.0`
                }
              }
            }
          ]
        }
      ],
      enableOnInit: true
    };
    this.modalComponentDisconnect.btnDismissCallBack =
      this.connectIP.bind(this);
    this.modalComponentDisconnect.open();
  }

  openModalDisconnect(elasticIpId: string) {
    this.elasticIpSelectedId = elasticIpId;
    this.modalComponentDisconnect.fieldset = {
      title:
        'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.ELASTIC_IP_SECTION.DISCONNECT_MODAL.TITLE',
      button: [
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.ELASTIC_IP_SECTION.DISCONNECT_MODAL.BUTTON_DELETE',
          skin: 'danger'
        },
        {
          label:
            'PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.ELASTIC_IP_SECTION.DISCONNECT_MODAL.BUTTON_CANCEL',
          skin: 'primary'
        }
      ],
      keyword: true,
      captchaKey:
        'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.ELASTIC_IP_SECTION.DISCONNECT_MODAL.CAPTCHAKEY',
      widget: [
        {
          layout: 'paragraph',
          description:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.COMPUTING.DETAIL.NETWORKING.ELASTIC_IP_SECTION.DISCONNECT_MODAL.PARAGRAPH'
        }
      ]
    };
    this.modalComponentDisconnect.btnDismissCallBack =
      this.disconnectIp.bind(this);
    this.modalComponentDisconnect.open();
  }

  private connectIP(data: any) {
    // Recupero il deploymentId
    const uriSplit = data.ip.split('/');
    const ipId = uriSplit[uriSplit.length - 1];

    this.deploymentService
      .postAction(
        'cloudservers',
        this.fieldset.model.projectId,
        this.fieldset.model.deploymentId,
        'associateElasticIp',
        {
          uri: data.ip
        }
      )
      .subscribe({
        next: () => {
          this.deploymentService
            .getDetailById(ipId, '', 'elasticIps')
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

  private disconnectIp() {
    this.deploymentService
      .postAction(
        'cloudservers',
        this.fieldset.model.projectId,
        this.fieldset.model.deploymentId,
        'deassociateElasticIp',
        {
          uri: `/projects/${this.fieldset.model.projectId}/Aruba.Network/elasticIps/${this.elasticIpSelectedId}`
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

  private checkActions() {
    const actions: IAction[] = this.fieldset.model.actions;
    this.disabledConnect = !(
      actions.findIndex((_) => _.key === 'associateip' && !_.disabled) > -1
    );
    this.disabledDisconnect = !(
      actions.findIndex((_) => _.key === 'deassociateip' && !_.disabled) > -1
    );
  }
}
