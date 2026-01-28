import {
  AfterViewInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
  ViewEncapsulation,
  inject
} from '@angular/core';
import {UntypedFormControl, UntypedFormGroup} from '@angular/forms';
import {TagModel} from 'ngx-chips/core/tag-model';
import {Subscription} from 'rxjs';
import {ManageController} from '../../../../controllers/manage-controller/manage.controller';
import {WidgetController} from '../../../../controllers/widget-controller/widget.controller';
import {ManageModeEnum} from '../../../../core/enums/mange-mode-enum';
import {WidgetConfigAction} from '../../../../core/enums/widget-config-action.enum';
import {
  WidgetUpdatePayload,
  widgetValidationBeRequest
} from '../../../../core/models/widgets.model';
import {CartService} from './../../../../core/services/cart-service/cart-service.service';
import {DynamicService} from './../../../../core/services/dynamic-service/dynamic.service';

@Component({
  selector: 'aru-dynamic-tag',
  templateUrl: './dynamic-tag.component.html',
  styleUrls: ['./dynamic-tag.component.scss'],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class DynamicTagComponent implements OnInit, AfterViewInit, OnDestroy {
  private dynamicService = inject(DynamicService);
  private widgetController = inject(WidgetController);
  private manageController = inject(ManageController);
  private cartService = inject(CartService);

  @ViewChild('tagInput')
  tagInput!: any;
  @Input() index: number;
  @Input() attributes: any;
  @Input() formGroupRef!: UntypedFormGroup;
  @Input() context: string;

  fieldControl!: UntypedFormControl;
  beValidationPending = false;
  characterError = '';
  isInvalid: boolean | null = false;
  public validateTag = this.validateTags.bind(this);

  updateSubscription!: Subscription;

  ngOnInit() {
    this.fieldControl = this.formGroupRef.get(
      this.attributes.key
    ) as UntypedFormControl;

    this.widgetController.checkDisabled(this.attributes);

    this.updateDisableField();

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.attributes?.observeScope,
          this.context,
          this.updateTag.bind(this),
          payload
        );
      }
    );
  }

  private updateTag(payload: WidgetUpdatePayload) {
    let observe = null;
    if (Array.isArray(this.attributes?.observe)) {
      observe = this.attributes?.observe.find(
        (o: any) => o.observeKey === payload.key
      );
    } else if (payload.key === this.attributes?.observe) {
      observe = this.attributes.observe;
    }

    if (observe) {
      if (payload.value !== null && this.attributes.observeCallback)
        this.verifyObservedCallback(
          this.attributes.observeCallback,
          payload.value
        );
    }
  }

  ngAfterViewInit(): void {
    this.updateDisableField();
  }

  private updateDisableField() {
    if (this.attributes.disabled && this.tagInput) {
      this.fieldControl.disable();
      this.tagInput.inputForm.input.nativeElement.disabled = true;
      this.tagInput.inputForm.input.nativeElement.readOnly = true;
    }
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
    this.formGroupRef.removeControl(this.attributes.key);
  }

  private validateTags(event: any) {
    const tagList = this.tagInput.control.value;
    const errors = [];
    for (let index = 0; index < tagList.length; index++) {
      errors.push(this.validatorMinLength(this, `${tagList[index]}`));
      errors.push(this.validatorPattern(this, `${tagList[index]}`));
      if (errors.includes(true)) return;
    }
    if (!errors.includes(true) || errors.length === 0) {
      this.triggerValidationBE(tagList);

      this.tagSelectionCallBack(tagList);
    }
  }

  private triggerValidationBE(tagList: TagModel[]) {
    if (
      (this.attributes.validationBE &&
        this.widgetController.getParsingMode() !== ManageModeEnum.Edit) ||
      (this.widgetController.getParsingMode() === ManageModeEnum.Edit &&
        this.attributes.validationBE &&
        this.attributes.disabledOnEdit != true)
    ) {
      this.beValidationInputField(tagList);
    }
  }

  private validatorMinLength(tag: any, value: string) {
    const error = value.length < tag.attributes.minLength;
    if (error) {
      this.fieldControl.setErrors({
        ...this.fieldControl.errors,
        minlength: {
          requiredLength: this.attributes.minLength,
          actualLength: value.length
        }
      });
    }
    return error;
  }
  private validatorPattern(tag: any, value: string) {
    let error = null;
    if (tag.attributes.pattern) {
      const pattern = new RegExp(tag.attributes.pattern, 'g');
      error = !pattern.test(value);
      if (error) {
        const patternError = {
          pattern: {
            actualValue: value,
            requiredPattern: tag.attributes.pattern
          }
        };
        tag.getMismatchedCharacterOnPattern(tag, patternError.pattern);
        this.fieldControl.setErrors({
          ...this.fieldControl.errors,
          ...patternError
        });
      }
    }
    return error;
  }

  /* not remove, reference on validatorPattern */
  private getMismatchedCharacterOnPattern(tag: any, errors: any) {
    if (errors) {
      const pattern = errors.requiredPattern.replace('^', '').replace('$', '');
      const characterError = [
        ...errors.actualValue.replace(new RegExp(pattern, 'g'), '')
      ];
      errors.character = [...new Set(characterError)];
    }
  }

  private async beValidationInputField(tagList: any) {
    if (this.attributes.validationBE && tagList.length > 0) {
      const {
        verb,
        service,
        url,
        body,
        onEdit,
        filterErrorByKey,
        filterError
      }: widgetValidationBeRequest = this.attributes.validationBE;

      this.fieldControl.markAsPending();
      this.beValidationPending = true;

      const {newUrl, newBody} =
        await this.widgetController.setValidationRequestParams(
          url,
          body,
          onEdit,
          {[this.attributes.key]: tagList.toString()}
        );

      this.dynamicService
        .dynamicAction(service, verb, newUrl, false, newBody)
        .subscribe({
          error: (err) => {
            let errors = this.widgetController.filterErrors(
              err,
              filterErrorByKey,
              filterError,
              this.index
            );
            this.beValidationPending = false;
            this.fieldControl?.setErrors(errors);
          },
          next: (e: any) => {
            this.beValidationPending = false;
            this.fieldControl.updateValueAndValidity();
          }
        });
    }
  }

  private tagSelectionCallBack(tags: any) {
    this.attributes.value = tags;

    if (this.manageController.initialized) {
      if (this.attributes.onCart) this.widgetController.requireCartUpdate();
      // this.checkToWizardUpdate(newValue);
    }
  }

  checkInputIsValid() {
    return (
      this.fieldControl.value != null &&
      this.fieldControl.value.length > 0 &&
      this.fieldControl.valid &&
      this.fieldControl.dirty
    );
  }
  checkInputIsInvalid() {
    return (this.isInvalid =
      !this.fieldControl.pending &&
      !this.fieldControl.valid &&
      this.fieldControl.dirty);
  }

  handleKeyDown(keyBoardEvent: KeyboardEvent, input: any) {
    if (this.attributes.disabled) {
      keyBoardEvent.preventDefault();
      return input.value;
    }
    // check maxdigit
    if (
      this.attributes.maxLength &&
      input.value.length >= this.attributes.maxLength
    ) {
      switch (keyBoardEvent.keyCode) {
        case 8: // backCancel
        case 37: // 37 to 40 - Arrow key
        case 38:
        case 39:
        case 40:
        case 46: //cancel
          break;
        default:
          keyBoardEvent.preventDefault();
          return input.value;
      }
    }

    // check maxItems
    if (
      this.tagInput.maxItems === this.tagInput.tags.length ||
      this.fieldControl.invalid
    )
      return false;

    if (/./.test(keyBoardEvent.key) && keyBoardEvent.keyCode != 9) {
      // exclude tab
      this.fieldControl.markAsPending();
    }
    return true;
  }
  updateOnBlur(tagsList: string[] | string) {
    const newTag = Array.isArray(tagsList)
      ? tagsList[tagsList.length - 1]
      : tagsList;
    if (
      (!newTag || this.fieldControl.value?.includes(newTag)) &&
      this.fieldControl.pending
    ) {
      this.fieldControl.updateValueAndValidity();
    }
  }

  private verifyObservedCallback(callbackData?: any, observedValue?: any) {
    if (callbackData && callbackData.if && observedValue !== null) {
      let callBackActions =
        callbackData.if === observedValue ||
        (callbackData.if === 'valued' && observedValue)
          ? callbackData.then
          : callbackData.else;
      callBackActions?.forEach((action: any) => {
        this.execObservedCallback(action);
      });
    }
  }

  private execObservedCallback(callBackAction: any) {
    switch (callBackAction) {
      case WidgetConfigAction.TriggerValidation:
        if (
          this.fieldControl.getRawValue()?.length > 0 &&
          this.attributes.validationBE
        ) {
          this.triggerValidationBE(this.tagInput.items);
        }
        break;
      case WidgetConfigAction.Hide:
      case WidgetConfigAction.Show:
      case WidgetConfigAction.Disable:
      case WidgetConfigAction.Enable:
      case WidgetConfigAction.Reset:
      case WidgetConfigAction.Required:
      case WidgetConfigAction.NotRequired:
      /* TO DO */
      default:
        break;
    }
  }
}
