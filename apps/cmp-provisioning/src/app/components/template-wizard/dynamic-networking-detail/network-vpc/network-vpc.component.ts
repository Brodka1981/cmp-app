import {Component, Input, OnInit, inject} from '@angular/core';
import {ProvisioningNavigationService} from '../../../../core/services/provisioning-navigation/provisioning-navigation.service';
import {ManagePageEnum} from '../../../../core/enums/provisioning-pages.enum';
import {IVpc} from '../models/network-detail.models';
import {CatalogueService} from '@/apps/cmp-provisioning/src/app/core/services/catalogue-service/catalogue.service';
import {Typology} from '../../../../core/models/Typology.model';

@Component({
  selector: 'aru-network-vpc',
  templateUrl: './network-vpc.component.html',
  styleUrls: ['./network-vpc.component.scss'],
  standalone: false
})
export class NetworkVpcComponent implements OnInit {
  private catalogueService = inject(CatalogueService);
  protected navigationService = inject(ProvisioningNavigationService);

  @Input() index!: number;
  @Input() fieldset: any;
  vpc: IVpc;

  ngOnInit(): void {
    this.catalogueService.getAllTypologies().subscribe({
      next: (res) => {
        const typology = res.find((_) => _.id === 'vpc');
        this.setVpc(typology);
      },
      error: () => this.setVpc(undefined)
    });
  }

  openDetail(vpc: IVpc) {
    window.open(
      '#/' +
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Detail,
          vpc.category.id,
          vpc.typologyId,
          vpc.id
        ) +
        `?typologies=${vpc.category.name}&nameTypology=PROVISIONING_FILE.PROVISIONING.LAYOUT.HEADER.TITLE.VPC`,
      '_blank'
    );
  }

  private setVpc(typology: Typology | undefined) {
    this.vpc = {
      id: this.fieldset.model.id,
      name: this.fieldset.model.name,
      project: {
        name: this.fieldset.model.projectName
      },
      category: {
        id: typology ? typology.categoryId : '628e41b1f174da4517e20629',
        name: typology ? typology.category : 'Networking'
      },
      typologyId: typology ? typology.id : 'vpc'
    };
  }
}
