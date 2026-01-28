import {ManageController} from '@/apps/cmp-provisioning/src/app/controllers/manage-controller/manage.controller';
import {
  animate,
  AUTO_STYLE,
  state,
  style,
  transition,
  trigger
} from '@angular/animations';
import {
  AfterViewChecked,
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation
} from '@angular/core';
import {
  AbstractControl,
  ControlContainer,
  FormArray,
  FormControl,
  FormGroup,
  FormGroupDirective
} from '@angular/forms';
import {ActivatedRoute} from '@angular/router';
import {TranslocoService} from '@ngneat/transloco';
import * as df from 'd-forest';
import * as _ from 'lodash';
import {
  distinctUntilChanged,
  pairwise,
  startWith,
  Subscription,
  throttleTime,
  timer
} from 'rxjs';
import {
  GoogleTagManagerService,
  GtmEvent,
  GtmType,
  GtmView,
  Utils
} from 'shared-lib';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {ManageModeEnum} from '../../../core/enums/mange-mode-enum';
import {WidgetLayoutEnum} from '../../../core/enums/widget-layout.enum';
import {dynamicWidgets} from '../../../core/models/widgetList';
import {UpgradeWindowComponent} from '../upgrade-window/upgrade-window.component';

const DEFAULT_DURATION = 350;

const toggleCollpaseAnimation = trigger('toggleCollapse', [
  state('true', style({height: AUTO_STYLE})),
  state('false', style({height: '0'})),
  transition(
    'false => true',
    animate(DEFAULT_DURATION + 'ms ease-in', style({height: AUTO_STYLE}))
  ),
  transition(
    'true => false',
    animate(DEFAULT_DURATION + 'ms ease-out', style({height: '0'}))
  )
]);

@Component({
  selector: 'aru-accordion-custom',
  templateUrl: './accordion-custom.component.html',
  styleUrls: ['./accordion-custom.component.scss'],
  animations: [toggleCollpaseAnimation],
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class AccordionCustomComponent
  implements OnInit, AfterViewChecked, AfterViewInit, OnDestroy
{
  private elRef = inject(ElementRef);
  private viewContainerRef = inject(ViewContainerRef);
  private parentForm = inject(FormGroupDirective);
  private activatedRoute = inject(ActivatedRoute);
  protected manageController = inject(ManageController);
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private translocoService = inject(TranslocoService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  @Input() typologyId!: string;
  @Input() allCollapsed = false;
  @Input() showSummary = false;
  @Input() externalButtonSubmit = false;
  @Input() mode: ManageModeEnum = ManageModeEnum.Create;
  @Input() index!: number;
  @Input() stepData: any;
  @Input() stepLength!: number;
  @Input() set accordionData(values: any) {
    if (!this._stepValuesOnState && this.manageController.isFullLoaded) {
      this._stepValuesOnState = values ? values[this.index] : null;
      this._stepWidgetsOnState = _.cloneDeep(this.stepData.widget);
    }
    this._accordionData = values;
  }
  get accordionData(): any {
    return this._accordionData;
  }
  private _accordionData: any;
  private _stepValuesOnState: any | null = null;
  private _stepWidgetsOnState: any | null = null;
  @Input() set currentStep(value: number) {
    this._currentStep = value;
  }
  get currentStep(): number {
    return this._currentStep;
  }
  private _currentStep!: number;

  get currentStepForm(): FormGroup | null {
    return this._currentStepForm;
  }
  set currentStepForm(form: FormGroup | null) {
    if (form && !this._currentStepForm) {
      this._currentStepForm = form;
      this.currentStepFormChangeSubscription =
        this._currentStepForm?.valueChanges
          .pipe(
            distinctUntilChanged(),
            throttleTime(500),
            startWith(null),
            pairwise()
          )
          .subscribe(([prev, next]: [any, any]) => {
            if (this.isOpen) this.confirmed = false;
            if (!this.cancelConfirmed && this.isOpen) {
              this.stepDirty = true;
              this.handleWaitToConfirm.emit(this.stepDirty);
              this.stepValueOnChange = !_.isEqual(
                this._stepValuesOnState,
                next
              );
            }
          });
    }
  }
  private _currentStepForm: FormGroup | null;

  @Output() handleOpenNext = new EventEmitter<number>();
  @Output() handleStepChanges = new EventEmitter<boolean>();
  @Output() handleUpdateCurrent = new EventEmitter<number>();
  @Output() handleWaitToConfirm = new EventEmitter<boolean>();

  @ViewChild('accordionBody') accordionBody!: ElementRef<HTMLElement>;
  @ViewChild('hostConfirmComponent', {read: ViewContainerRef})
  dynamicContainerRef!: ViewContainerRef;

  readonly ManageMode = ManageModeEnum;
  isOpen = false;
  onceOpened = false;
  confirmed = false;
  contentEditable = true;
  stepOnEditInCreation = false;
  stepDirty = false;
  stepValueOnChange = false;
  cancelConfirmed = false;
  stepValid = false;
  warning = false;
  hasErrors = false;
  runConfirmCallBack = false;
  confirmCallBackData: any | null = null;
  fragment: string | null = null;
  scrollSubscription!: Subscription;
  loadCompleteSubscription!: Subscription;
  fragmentSubscription!: Subscription;
  widgetValueChangeSubscription!: Subscription;
  currentStepFormChangeSubscription: Subscription | undefined = undefined;

  ngOnInit() {
    this.confirmed = this.mode != ManageModeEnum.Create;
    this.activatedRoute.fragment.subscribe((fragment: any) => {
      this.setIsOpen(fragment);
      this.onceOpened = this.index == 0 || this.showSummary;
    });
    this.fragmentSubscription =
      this.manageController.getScrollToFragment?.subscribe((data: any) => {
        if (data.index === this.index) {
          this.fragment = data.fragment;
          if (!this._stepValuesOnState) {
            this._stepValuesOnState = this.accordionData[this.index];
            this._stepWidgetsOnState = _.cloneDeep(this.stepData.widget);
          }
          this.updateCurrentStep(data.index);
        }
      });

    if (this.mode == ManageModeEnum.Edit) {
      this.manageConfirmCallback();
    }
  }
  ngAfterViewInit() {
    this.checkContentEditable();

    this.loadCompleteSubscription =
      this.manageController.loadComplete?.subscribe(() => {
        this.checkContentEditable();
      });
  }

  ngOnDestroy() {
    this.scrollSubscription?.unsubscribe();
    this.loadCompleteSubscription?.unsubscribe();
    this.fragmentSubscription?.unsubscribe();
    this.widgetValueChangeSubscription?.unsubscribe();
    this.currentStepFormChangeSubscription?.unsubscribe();
  }

  ngAfterViewChecked() {
    if (!this.currentStepForm)
      this.currentStepForm = <FormGroup>(
        this.parentForm.form.controls[this.index]
      );
    const notIncludeInputs = this.checkInputTypeWidgets();
    if (notIncludeInputs) {
      this.stepValid = true;
      return;
    } else {
      if (this.currentStepForm) {
        if (this.currentStepForm.disabled) {
          this.stepValid = true;
        } else {
          this.checkStepFormValid(this.currentStepForm);
        }

        this.checkContentEditable();

        this.warning =
          this.mode == ManageModeEnum.Duplicate &&
          this.stepData?.duplicateWarning &&
          !this.currentStepForm.dirty;
      } else {
        this.stepValid = false;
        this.parentForm.form.setErrors({incorrect: true});
      }
    }
  }

  private setIsOpen(fragment: any) {
    this.isOpen =
      this.index === this._currentStep &&
      this.mode != ManageModeEnum.Duplicate &&
      fragment === null;
    if (this.isOpen)
      this.googleTagManagerService.pageView(
        `${GtmView.Template} - ${this.mode} - ${
          this.typologyId
        } - ${this.translocoService.translate(this.stepData?.title)}`
      );
  }

  private checkStepFormValid(fieldControl: AbstractControl<any, any>) {
    const controls = (fieldControl as FormGroup).controls;
    this.stepValid =
      Object.keys(controls).length === 0
        ? false
        : fieldControl.status === 'PENDING' &&
            !fieldControl.dirty &&
            fieldControl.valid
          ? true // Duplicate case
          : fieldControl.valid;
  }

  private checkInputTypeWidgets() {
    const widgetsOnAccordion = [];
    for (let i in this.stepData.widget) {
      widgetsOnAccordion.push(this.stepData.widget[i].layout);
      if (this.stepData.widget[i].layout === WidgetLayoutEnum.Tabs) {
        const findResult = df.findNode(this.stepData.widget[i], (node) =>
          Object.prototype.hasOwnProperty.call(node, 'widget')
        ) as any;

        if (findResult) {
          const widgetOnTabs = findResult.widget;
          for (let w in widgetOnTabs) {
            widgetsOnAccordion.push(widgetOnTabs[w].layout);
          }
        }
      }
      if (this.stepData.widget[i].layout === WidgetLayoutEnum.Conditional) {
        const showed = this.stepData.widget[i].showed;

        const widgetOnConditional = this.stepData.widget[i][showed];
        for (let w in widgetOnConditional) {
          widgetsOnAccordion.push(widgetOnConditional[w].layout);
        }
      }
    }

    const inputTypeWidgets = Object.keys(dynamicWidgets)
      .filter((key) => dynamicWidgets[key as WidgetLayoutEnum].type === 'input')
      .reduce((obj: Array<string>, key) => [...obj, key], []);

    const notIncludeInputs = !widgetsOnAccordion.some((layout) =>
      inputTypeWidgets.includes(layout)
    );

    return notIncludeInputs;
  }

  private checkContentEditable() {
    // if (this.mode === ManageModeEnum.Edit) {
    const input =
      this.accordionBody.nativeElement.querySelectorAll('[w-readOnly]');
    if (input.length > 0) {
      const readOnlyValues = Array.from(input).map(
        (value) => value.getAttribute('w-readOnly') as string
      );
      this.contentEditable = !readOnlyValues.every(
        (value) => JSON.parse(value) === true
      );
    }
    // }
  }

  updateCurrentStep(index: number): void {
    if (this.mode == ManageModeEnum.Create) {
      this.stepOnEditInCreation = this.confirmed;
    }
    this.cancelConfirmed = false;
    this.currentStep = index;
    this.handleUpdateCurrent.emit(index);
  }
  openNext(index: number): void {
    if (
      this.runConfirmCallBack &&
      this.mode === ManageModeEnum.Edit &&
      !this.confirmed
    ) {
      this.openConfirmCallBackModal();
    } else {
      this.trackGTM('PROVISIONING_FILE.PROVISIONING.BTN.NEXT');

      if (this.stepValid) {
        this.isOpen = false;
        this.confirmed = true;
        this.stepOnEditInCreation = false;
        this.saveWidgetsAndValuesOnState();
        this.handleOpenNext.emit(index + 1);
      }

      if (this.mode !== ManageModeEnum.Edit)
        Utils.ScrollHelper.scrollToNode(this.elRef.nativeElement);
    }
  }

  confirm(): void {
    if (
      this.runConfirmCallBack &&
      this.mode === ManageModeEnum.Edit &&
      !this.confirmed
    ) {
      this.openConfirmCallBackModal();
    } else {
      if (this.stepValid) {
        this.confirmed = true;
        this.isOpen = this.stepDirty = this.stepValueOnChange = !this.confirmed;
        this.saveWidgetsAndValuesOnState();
        this._currentStepForm?.updateValueAndValidity();
        this.handleStepChanges.emit(this.confirmed);
      }

      this.trackGTM('PROVISIONING_FILE.PROVISIONING.BTN.CONFIRM');
    }
  }

  private saveWidgetsAndValuesOnState(initValue = false) {
    let placeholders;

    if (initValue) {
      placeholders = this.manageController.GetInitValues;
    } else {
      placeholders = this.manageController.getCleanedValuesFromStepIndex(
        this.parentForm.form.getRawValue(),
        true
      );
    }
    const widgetConfigOnState = this.templateController.fillTemplate(
      placeholders,

      _.cloneDeep(this.stepData.widget)
    );
    this._stepValuesOnState = initValue
      ? placeholders
      : this._currentStepForm?.getRawValue();

    this._stepWidgetsOnState = _.cloneDeep(widgetConfigOnState);
  }

  cancel(gtm = true): void {
    this.cancelConfirmed = true;
    this.confirmed = this.cancelConfirmed;

    this.isOpen =
      this.stepDirty =
      this.stepValueOnChange =
      this.stepOnEditInCreation =
        !this.cancelConfirmed;

    if (!this._stepWidgetsOnState) this.saveWidgetsAndValuesOnState(true);

    this.stepData.widget = _.cloneDeep(this._stepWidgetsOnState);
    this.handleStepChanges.emit(false);

    if (gtm) this.trackGTM('PROVISIONING_FILE.PROVISIONING.BTN.CANCEL');
  }

  private trackGTM(text: string) {
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.CtaClick,
      link_text: text,
      link_url: ``,
      type: GtmType.Wizard,
      name: `${this.index + 1} ${this.translocoService.translate(
        this.stepData.title
      )}`,
      index: `${this.index + 1}`
    });
  }

  cancelOthersNotConfirmedChange() {
    if (this.mode !== ManageModeEnum.Create) {
      if (this.manageController.isFullLoaded) {
        if (!this.isOpen && this.stepValueOnChange) {
          this.cancel(false);
        }
      }
    } else {
      if (this.stepOnEditInCreation) {
        if (!this.isOpen && this.stepValueOnChange) {
          this.cancel(false);
        }
      } else {
        if (this.onceOpened && !this.warning) {
          this.hasErrors = this.checkStepError();
        }
      }
    }
  }

  scrollToAnchor(event: any) {
    if (this.fragment) {
      let htmlNodes: any;
      htmlNodes = document.querySelectorAll(`[anchor="${this.fragment}"`);
      if (htmlNodes) {
        if (htmlNodes[0].hasAttribute('anchorarray')) {
          htmlNodes = htmlNodes[0].children[htmlNodes[0].childElementCount - 1];
        } else {
          htmlNodes = htmlNodes[htmlNodes.length - 1];
        }

        this.scrollSubscription = timer(300).subscribe(() => {
          htmlNodes = Utils.ScrollHelper.scrollToNode(htmlNodes);
          htmlNodes
            ?.getElementsByTagName('input')[0]
            ?.focus({preventScroll: true});
        });
      }
      this.fragment = null;
    }
  }

  setAccordionNumber() {
    return !this.stepData.hideIndex ? `${this.index + 1}. ` : '';
  }

  private checkStepError() {
    const stepControls = this.currentStepForm?.controls;
    if (stepControls) {
      for (const ctrlKey in stepControls) {
        if (this.checkValuesOnError(stepControls[ctrlKey])) return true;
      }
    }
    return false;
  }

  private checkValuesOnError(formItem: AbstractControl | undefined): any {
    if (formItem instanceof FormArray) {
      for (const ctrlKey in formItem.controls) {
        if (this.checkValuesOnError(formItem.controls[ctrlKey])) return true;
      }
    }

    if (formItem instanceof FormGroup) {
      for (const ctrlKey in formItem.controls) {
        if (this.checkValuesOnError(formItem.controls[ctrlKey])) return true;
      }
    }

    if (formItem instanceof FormControl) {
      return (
        (formItem.dirty && formItem.touched && formItem.errors !== null) ||
        formItem.hasError('service')
      );
    }
  }

  private manageConfirmCallback() {
    this.widgetValueChangeSubscription =
      this.widgetController.ValueIsChange.subscribe(
        (widgetCallbackData: any) => {
          if (this.index === widgetCallbackData.index) {
            if (widgetCallbackData.changed) {
              this.runConfirmCallBack = true;
              this.confirmCallBackData = widgetCallbackData;
              this.confirmed = !this.runConfirmCallBack;
              this.handleWaitToConfirm.emit(this.confirmed);
            } else {
              this.runConfirmCallBack = false;
              this.confirmCallBackData = null;
              this.confirmed = true;
            }
          }
        }
      );
  }

  private openConfirmCallBackModal() {
    let configModalData = _.cloneDeep(this.confirmCallBackData);
    configModalData.upgradeData = this.templateController.interpolateOnTemplate(
      configModalData.upgradeData,
      configModalData,
      /\{\[(.*?)\]\}/g /* specific placeholder for upgradable selected value es. {[ **** ]} */
    );

    const confirmComponent = this.viewContainerRef.createComponent(
      UpgradeWindowComponent
    );
    confirmComponent.instance.fieldset = configModalData;
    this.dynamicContainerRef.insert(confirmComponent.hostView);
    confirmComponent.instance.closeModal.subscribe((data: any) => {
      if (data) {
        this.manageController.setValueToUpgrade(data);
        this.runConfirmCallBack = false;
        this.confirmed = true;
        this.dynamicContainerRef.clear();
        this.confirm();
        this.confirmCallBackData = null;
      } else {
        this.dynamicContainerRef.clear();
      }
    });
  }
}
