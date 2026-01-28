import {
  ChangeDetectorRef,
  Component,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';
import {FormGroup, UntypedFormBuilder} from '@angular/forms';
import * as _ from 'lodash';
import {Subscription} from 'rxjs';
import {CustomModalComponent} from 'shared-lib';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {WidgetUpdatePayload} from '../../../core/models/widgets.model';

@Component({
  selector: 'aru-dynamic-modal',
  templateUrl: './dynamic-modal.component.html',
  styleUrls: ['./dynamic-modal.component.scss'],
  standalone: false
})
export class DynamicModalComponent implements OnInit, OnDestroy {
  private fb = inject(UntypedFormBuilder);
  private templateController = inject(TemplateController);
  private widgetController = inject(WidgetController);
  private manageController = inject(ManageController);
  private cdr = inject(ChangeDetectorRef);

  dynamicForm!: FormGroup;
  @Input() index: number;
  @Input() fieldset: any;
  @Input() context: string;
  @Input() childTemplate: any;
  @Input() childTemplateBottom: any;

  @Input() dismissDisabled = false;
  @Input() btnCloseCustom = false;
  @Input() btnDismissCallBack?: (data: any) => any;
  @Input() btnCloseCallBack?: (data?: any) => any;

  @ViewChild('customModal')
  private customModal!: CustomModalComponent;

  private widgetActionSubscription!: Subscription;

  updateSubscription!: Subscription;
  valueChangeSubscription!: Subscription;
  cloneFieldset: any;
  isForm: boolean = false;

  constructor() {
    this.dynamicForm = this.fb.group({});
  }

  ngOnInit() {
    this.widgetActionSubscription =
      this.widgetController.HandleAction.subscribe((res: any) => {
        if (res?.captchaKey) {
          this.fieldset.captchaKey = res?.captchaKey;
          this.cdr.detectChanges();
        }
      });

    this.valueChangeSubscription = this.dynamicForm.valueChanges.subscribe(
      (res: any) => {
        this.widgetController.ModalFormData = this.dynamicForm.value;
        this.isForm = !!Object.keys(this.dynamicForm.controls).length;
      }
    );

    this.updateSubscription = this.manageController?.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateModal.bind(this),
          payload
        );
      }
    );
  }

  private updateModal(payload: WidgetUpdatePayload) {
    if (payload.key === this.fieldset?.observe) {
      this.open();
    }
  }

  ngOnDestroy(): void {
    this.widgetActionSubscription?.unsubscribe();
    this.updateSubscription?.unsubscribe();
    this.valueChangeSubscription?.unsubscribe();
  }

  open(data?: any, modalDimension = 'md') {
    if (this.fieldset?.widget) {
      this.cloneFieldset = _.cloneDeep(this.fieldset);
      if (data) {
        if (this.fieldset?.keyword) {
          this.fieldset.keyword = this.templateController.interpolateOnTemplate(
            this.fieldset?.keyword,
            data
          );
        }
        this.cloneFieldset.widget =
          this.templateController.interpolateOnTemplate(
            this.cloneFieldset?.widget,
            data
          );
        if (this.cloneFieldset?.widgetBottom) {
          this.cloneFieldset.widgetBottom =
            this.templateController.interpolateOnTemplate(
              this.cloneFieldset?.widgetBottom,
              data
            );
        }
      }
    }
    this.fieldset.showBtnClose =
      this.fieldset.showBtnClose === false ? this.fieldset.showBtnClose : true;
    this.customModal.showBtnClose = this.fieldset.showBtnClose;
    this.customModal.open(data, modalDimension);
  }

  dismiss() {
    if (this.btnDismissCallBack)
      return this.btnDismissCallBack(this.formatFormData());
  }

  close(execCallback = true) {
    if (this.btnCloseCallBack && execCallback) {
      this.customModal.close();
      return this.btnCloseCallBack();
    } else {
      this.customModal.close();
    }
  }

  formatFormData() {
    let formatedData: any = {};
    const rawFormValue = this.dynamicForm.getRawValue();
    Object.keys(rawFormValue).forEach((section: any) => {
      Object.entries(rawFormValue[section]).forEach((entry) => {
        const [key, value] = entry;
        formatedData[key] = value;
      });
    });
    return Object.keys(formatedData).length === 0 ? null : formatedData;
  }
}
