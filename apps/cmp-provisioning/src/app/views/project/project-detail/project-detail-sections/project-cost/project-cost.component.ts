import {
  Consumption,
  ConsumptionPeriod
} from '@/apps/cmp-provisioning/src/app/core/models/ProjectDetail.model.';
import {ProjectService} from '@/apps/cmp-provisioning/src/app/core/services/project-service/project.service';
import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
  inject
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {
  CustomModalComponent,
  ProfileService,
  SharedLibModule,
  User
} from 'shared-lib';
import {LocalizedDate} from '../../../../../core/pipe/localized_date.pipe';
import {Subscription} from 'rxjs';


@Component({
  selector: 'aru-project-cost',
  templateUrl: './project-cost.component.html',
  styleUrls: ['./project-cost.component.scss'],
  imports: [TranslocoModule, SharedLibModule, LocalizedDate]
})
export class ProjectCostComponent implements OnInit, OnDestroy {
  private projectService = inject(ProjectService);
  private profileService = inject(ProfileService);

  @Input() projectId: string;
  @Output() debitModeEdited = new EventEmitter();
  consumptions: Record<ConsumptionPeriod, Consumption>;
  @ViewChild('costInfoModal')
  private modalComponentCostInfo!: CustomModalComponent;

  private modalComponentPayment!: CustomModalComponent;
  formDataEditPayment: any;

  user: User;
  updateDetailSubject: Subscription;
  loader: boolean = true;

  constructor() {
    this.user = this.profileService.userProfile;
  }

  ngOnInit() {
    this.getCosumption();
    this.updateDetailSubject = this.projectService.UpdateDetail.subscribe(
      (obj: any) => {
        if (obj) {
          this.loader = true;
          this.getCosumption();
        }
      }
    );
  }

  ngOnDestroy() {
    this.updateDetailSubject.unsubscribe();
  }

  getCosumption() {
    this.projectService.getConsumptions(this.projectId).subscribe(
      (res: any) => {
        this.loader = false;
        if (res?.consumptions) this.consumptions = res?.consumptions;
      },
      (error) => {
        this.loader = false;
      }
    );
  }

  openModal() {
    this.modalComponentPayment.btnDismissDisabled = true;
    return this.modalComponentPayment.open();
  }

  dismissCallback() {
    // this.editPaymentProject();
  }

  closeCallbackEditPayment() {
    this.closeEditModal();
  }

  // private editPaymentProject() {
  //   this.projectService
  //     .editPaymentMethodProject(this.projectId, this.formDataEditPayment)
  //     .subscribe({
  //       next: (res) => {
  //         this.debitModeEdited.emit(this.formDataEditPayment);
  //         this.modalComponentPayment.close();
  //       },
  //       error: (e) => {
  //         this.modalComponentPayment.close();
  //         console.error(e);
  //       }
  //     });
  // }

  setFormDataValue(event: any) {
    this.formDataEditPayment = event;
  }

  setDisabledConfirm(event: any) {
    this.modalComponentPayment.btnDismissSkin = event;
  }

  private closeEditModal() {
    this.modalComponentPayment.close();
  }

  openCostInfoModal() {
    return this.modalComponentCostInfo.open();
  }

  closeCallbackEdit() {
    this.closeCostInfoModal();
  }

  private closeCostInfoModal() {
    this.modalComponentCostInfo.close();
  }
}
