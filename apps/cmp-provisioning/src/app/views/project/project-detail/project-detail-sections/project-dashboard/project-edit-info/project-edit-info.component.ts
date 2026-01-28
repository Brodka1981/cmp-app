import {ManageController} from '@/apps/cmp-provisioning/src/app/controllers/manage-controller/manage.controller';
import {WidgetLayoutEnum} from '@/apps/cmp-provisioning/src/app/core/enums/widget-layout.enum';
import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewEncapsulation,
  inject
} from '@angular/core';
import { UntypedFormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {ActivatedRoute} from '@angular/router';
import {Subscription, combineLatest} from 'rxjs';
import {editProjectWizardConfig} from './edit-project-wizard-config';
import { WidgetHostDirective } from '../../../../../../core/directive/widget-host/widget-host.directive';

@Component({
    selector: 'aru-project-edit-info',
    templateUrl: './project-edit-info.component.html',
    styleUrls: ['./project-edit-info.component.scss'],
    encapsulation: ViewEncapsulation.None,
    imports: [FormsModule, ReactiveFormsModule, WidgetHostDirective]
})
export class ProjectEditInfoComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  private fb = inject(UntypedFormBuilder);
  private manageController = inject(ManageController);
  private readonly activatedRoute = inject(ActivatedRoute);

  @Input() projectDetail: any;
  @Output() editFormValue = new EventEmitter<any>();

  formChangesSubscription!: Subscription;
  template = editProjectWizardConfig.widget;
  formData!: any;

  constructor() {
    this.formData = this.fb.group({});
  }

  ngOnInit(): void {
    this.template = editProjectWizardConfig.widget;
    this.manageController.init();
    this.manageController.setDeploymentId(
      this.activatedRoute.snapshot.paramMap.get('id') ?? ''
    );

    const form = this.template.find((w) => w.layout == WidgetLayoutEnum.Form);
    if (form) {
      form.elements.forEach((element: any) => {
        this.assignValueToInputFields(element);
      });
    }

    combineLatest([
      this.formData.valueChanges,
      this.formData.statusChanges
    ]).subscribe(() => {
      this.manageController.setWidgetValue(this.formData.getRawValue());
    });

    const projectDefault = localStorage.getItem('defaultProject');
    (this.template as Array<any>)[0].elements[3].input.params.name =
      projectDefault ?? '';
  }

  ngAfterViewInit(): void {
    this.formChangesSubscription = this.formData.statusChanges.subscribe(() => {
      if (this.formData) {
        const editForm = {
          valid: this.formData.valid,
          data: this.formData.getRawValue()
        };
        this.editFormValue.emit(editForm);
      }
    });
  }

  ngOnDestroy() {
    this.formChangesSubscription.unsubscribe();
    this.manageController.cleanManageData();
  }

  private assignValueToInputFields(element: any) {
    if (element.input.key === 'defaultProject') {
      delete element.input.disabled;
      delete element.input.checked;
      element.input.value = false;
    }
    const templateElement = this.projectDetail[element.input.key] ?? null;
    element.input.value = templateElement;

    if (
      element.input.key === 'defaultProject' &&
      element.input.value === true
    ) {
      element.input.disabled = true;
    }
  }
}
