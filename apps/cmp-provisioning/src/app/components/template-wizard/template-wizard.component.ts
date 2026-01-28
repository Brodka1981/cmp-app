import {ManageModeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/mange-mode-enum';
import {
  AfterViewChecked,
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  QueryList,
  ViewChild,
  ViewChildren,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {NgForm, UntypedFormBuilder} from '@angular/forms';
import {ActivatedRoute} from '@angular/router';
import {TranslocoService} from '@ngneat/transloco';
import * as df from 'd-forest';
import * as _ from 'lodash';
import {Subscription} from 'rxjs';
import {GoogleTagManagerService, GtmView} from 'shared-lib';
import {ManageController} from '../../controllers/manage-controller/manage.controller';
import {AccordionCustomComponent} from './accordion/accordion-custom.component';

@Component({
  selector: 'aru-template-wizard',
  templateUrl: './template-wizard.component.html',
  styleUrls: ['./template-wizard.component.scss'],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class TemplateWizardComponent
  implements OnInit, AfterViewInit, AfterViewChecked, OnDestroy
{
  private activatedRoute = inject(ActivatedRoute);
  private manageController = inject(ManageController);
  private googleTagManagerService = inject(GoogleTagManagerService);
  private translocoService = inject(TranslocoService);
  private fb = inject(UntypedFormBuilder);
  private cdRef = inject(ChangeDetectorRef);

  @Input() typologyId!: string;
  @Input() template: any | '' = '';
  @Input() mode: ManageModeEnum = ManageModeEnum.Create;
  @Input() externalButtonSubmit = false;
  @Input() cancelButtonLabel = 'PROVISIONING_FILE.PROVISIONING.BTN.CANCEL';
  @Output() wizardState = new EventEmitter();
  @Output() hasChanges = new EventEmitter();
  @Output() wizardData = new EventEmitter();
  @Output() backCancel = new EventEmitter();
  @ViewChild('wizardForm') wizardForm!: NgForm;

  @ViewChildren(AccordionCustomComponent)
  accordionList!: QueryList<AccordionCustomComponent>;

  onDuplicate = false;
  onEdit = false;
  allStepOnceOpened = false;
  wizardComplete = false;
  currentStep = 0;
  stepLength = 0;

  formData!: any;

  private _formValue!: any;

  get formValue(): any {
    return this._formValue;
  }
  set formValue(value: any) {
    this._formValue = value;
    this.manageController.setWidgetValue(value);
  }
  formValid = false;
  valuesChangeOnEdit = false;
  formValueChangeSubscription!: Subscription;
  errorsSubscription!: Subscription;
  fragmentSubscription!: Subscription;
  loadCompleteSubscription: Subscription[] = [];

  constructor() {
    this.formData = this.fb.group({});
  }

  ngOnInit() {
    this.onDuplicate = this.mode === ManageModeEnum.Duplicate;
    this.onEdit = this.mode === ManageModeEnum.Edit;
    this.stepLength = this.template.steps.length;
    this.allStepOnceOpened =
      this.stepLength === 1 ? true : this.mode != ManageModeEnum.Create;
    this.manageController.setWizardForm(this.formData);
    this.errorsSubscription =
      this.manageController.getManageSubmitErrors?.subscribe((errors: any) => {
        this.setErrorsOnTargetField(errors);
      });

    this.formValueChangeSubscription = this.formData.valueChanges.subscribe(
      () => {
        this.hasChanges.emit(this.formData.dirty);

        if (this.onEdit) {
          this.valuesChangeOnEdit = !_.isEqual(
            this.manageController.getCleanedValuesFromStepIndex(
              this.formData.getRawValue(),
              true
            ),
            this.manageController.GetInitValues
          );
        }

        if (this.accordionList) {
          this.wizardComplete = this.checkAllStepConfirmed(
            this.accordionList.toArray()
          );
        }
      }
    );
  }

  ngAfterViewChecked() {
    if (this.formData) {
      this.formValid = this.onEdit
        ? this.valuesChangeOnEdit && this.formData.valid && this.formData.dirty
        : this.formData.valid;
      this.wizardState.emit(
        this.formValid && this.allStepOnceOpened && this.wizardComplete
      );
      this.formValue = this.formData.getRawValue();
      this.cdRef.detectChanges();
    }
  }

  ngAfterViewInit() {
    if (this.onEdit) {
      this.loadCompleteSubscription.push(
        this.manageController.loadComplete?.subscribe(() => {
          this.setScrollToFragment();
        })
      );
    }
  }
  ngOnDestroy() {
    this.loadCompleteSubscription.forEach((l) => l.unsubscribe());
    this.formValueChangeSubscription?.unsubscribe();
    this.errorsSubscription?.unsubscribe();
    this.fragmentSubscription?.unsubscribe();
  }
  updateCurrentStep(index: number): void {
    this.currentStep = index;
    this.accordionList.map((el: any) => {
      el.isOpen = el.index == index ? !el.isOpen : false;
      if (el.isOpen) this.trackGTM(el.stepData);
    });
  }

  updateWizardState(stepConfirmed: boolean) {
    if (!stepConfirmed) this.wizardComplete = false;
  }

  openNext(index: number): void {
    this.accordionList.map((el: any) => {
      if (el.index == index) {
        el.disabled = false;
        el.isOpen = true;
        el.onceOpened = true;
        this.trackGTM(el.stepData);
      }
    });
    this.checkStepConfirm(true);
  }

  checkStepConfirm(confirm: boolean): void {
    if (this.onDuplicate === false || this.onEdit === false) {
      this.allStepOnceOpened = !this.accordionList.some(
        (a) => a.onceOpened === false
      );

      this.wizardComplete = this.checkAllStepConfirmed(
        this.accordionList.toArray()
      );
    }

    if ((this.onEdit || this.onDuplicate) && confirm !== false) {
      this.wizardComplete = this.checkAllStepConfirmed(
        this.accordionList.toArray()
      );
    }
  }

  submitWizardForm() {
    this.wizardForm.ngSubmit.emit();
  }

  onSubmit(form: any) {
    if (form.valid) this.wizardData.emit(form);
  }

  goBackToProvisioningPage() {
    this.backCancel.emit();
  }
  private setScrollToFragment() {
    this.fragmentSubscription = this.activatedRoute.fragment.subscribe(
      (fragment: any) => {
        if (fragment) {
          let path = df.findPath(
            this.template,
            (node) => (node.key || node.groupId) == fragment
          );
          if (path.length == 0) {
            path = df.findPath(
              this.template,
              (node) => node.groupKey == fragment.split('-')[0]
            );
          }
          if (path.length > 0) {
            const accordionIndex = path[1] as number;
            this.manageController.setScrollToFragment(accordionIndex, fragment);
          }
        }
      }
    );
  }

  private setErrorsOnTargetField(errors: any) {
    errors.forEach((error: any) => {
      const errorBe: any[] = [];
      errorBe.push(error);
      Object.keys(this.formData.controls).map((form: any) => {
        const currentErrors = this.formData.controls[form].get(
          error.property
        ).errors;
        if (currentErrors) {
          currentErrors.errorBe.push(error);
        } else {
          this.formData.controls[form]
            .get(error.property)
            ?.setErrors({errorBe});
        }
      });
    });
  }

  private checkAllStepConfirmed(steps: any[]) {
    return steps.find((a) => a.confirmed === false) ? false : true;
  }

  trackGTM(stepData: any) {
    this.googleTagManagerService.pageView(
      `${GtmView.Template} - ${this.mode} - ${
        this.typologyId
      } - ${this.translocoService.translate(stepData?.title)}`
    );
  }
}
