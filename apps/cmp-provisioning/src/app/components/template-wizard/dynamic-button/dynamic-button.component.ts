import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {OpaPolicyService, SharedLibModule} from 'shared-lib';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {Opa} from '../../../core/models/Opa.model';
import {WidgetUpdatePayload} from '../../../core/models/widgets.model';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';

@Component({
  selector: 'aru-dynamic-button',
  standalone: true,
  imports: [TranslocoModule, SharedLibModule],
  templateUrl: './dynamic-button.component.html',
  styleUrls: ['./dynamic-button.component.scss']
})
export class DynamicButtonComponent implements OnInit, OnDestroy {
  private opaPolicyService = inject(OpaPolicyService);
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);
  private manageController = inject(ManageController);
  private dynamicService = inject(DynamicService);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() context: string;
  @Output() handleAction = new EventEmitter();

  opaSubscription!: Subscription;
  updateSubscription!: Subscription;

  async ngOnInit(): Promise<void> {
    this.opaSubscription = this.opaPolicyService.$policy.subscribe(
      (opa: Opa[]) => {
        this.fieldset.buttons.forEach((b: any) => {
          if (b?.action?.skipOPA && b?.action?.skipOPA === true) return;
          const action = b.action?.alias ? b.action?.alias : b.action.type;
          const checkOpa = opa.find((o: Opa) => [action]?.includes(o.key));
          b.hidden = b?.action?.hidden ? b?.action?.hidden : !checkOpa;
          b.disabled = checkOpa?.disabled ?? true;

          if (checkOpa) {
            if (checkOpa.disabled === false && checkOpa.executable === false) {
              b.action.disabled = checkOpa.disabled;
              b.action.executable = checkOpa.executable;
              b.action.reasons = checkOpa.reasons;
            }
          }
        });
      }
    );
    this.updateButtonDataHandler();
  }

  async initData(button: any) {
    if (button.action.api) {
      this.getDataFromService(button);
    }
  }

  private async getDataFromService(
    button: any,
    observedKey?: any,
    observedValue?: string | number | boolean,
    callbackData?: any
  ) {
    const {service, verb, url, model} = button.action.api;
    const urlUpdated = await this.widgetController.setUrlGetDataRequest(
      url,
      observedKey,
      observedValue
    );

    this.manageController.addRequest();
    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, false)
      .subscribe({
        next: (data: any) => {
          if (data) {
            this.setButtonData(data, model, button);
            this.manageController.completedRequest();
          }
        },
        error: (e) => {
          console.log(e);
          this.manageController.completedRequest();
        }
      });
  }

  private setButtonData(data: any, model: any, button: any) {
    if (data) {
      const extraConfig = this.templateController.interpolateOnTemplate(
        model,
        data
      );
      Object.entries(extraConfig).forEach(([key, value]) => {
        button.action[key] = value as any;
      });
    }
  }

  private updateButtonDataHandler() {
    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateButtons.bind(this),
          payload
        );
      }
    );
  }

  private updateButtons(pyload: WidgetUpdatePayload) {
    this.fieldset.buttons.forEach((button: any) => {
      if (Array.isArray(button?.observe)) {
        let observe = null;
        observe = button?.observe.find((o: any) => o.observeKey === pyload.key);

        if (observe) {
          this.initData(button);
        }
      } else if (pyload.key === button?.observe) {
        this.initData(button);
      }
    });
  }

  ngOnDestroy() {
    this.opaSubscription?.unsubscribe();
    this.updateSubscription?.unsubscribe();
  }

  async emitAction(action: any) {
    if (action.disabled === false && action.executable === false) {
      this.opaPolicyService.showNotExecutableReason(action);
      return;
    }

    const actionUpdated =
      await this.widgetController.interpolateManageParamsOnAction(action);
    this.widgetController.emitAction$.next(actionUpdated);
  }

  /** Bug on morningstar tooltip, is visible on click only....
   * Workaround on morningstar tooltip, force click at button hover */
  showTooltip(event: any, btn: any) {
    if (btn && btn.tooltip) {
      if (btn.tooltip.showifDisabled && btn.disabled) {
        let btnElement = event.srcElement as HTMLElement;
        btnElement.click();
      } else if (
        btn.tooltip &&
        typeof btn.tooltip.showifDisabled === 'undefined'
      ) {
        let btnElement = event.srcElement as HTMLElement;
        btnElement.click();
      }
    }
  }

  /** Workaround on morningstar tooltip, force click outside the button */
  hideTooltip(event: any, btn: any) {
    if (btn && btn.tooltip) {
      let btnElement = event.srcElement as HTMLElement;
      btnElement.click();
    }
  }
}
