import {Component, Input, OnDestroy, OnInit, inject} from '@angular/core';
import {Subscription} from 'rxjs';
import {OpaPolicyService} from 'shared-lib';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {Opa} from '../../../core/models/Opa.model';

@Component({
  selector: 'aru-dynamic-section-header',
  templateUrl: './dynamic-section-header.component.html',
  styleUrls: ['./dynamic-section-header.component.scss'],
  standalone: false
})
export class DynamicSectionHeaderComponent implements OnInit, OnDestroy {
  private opaPolicyService = inject(OpaPolicyService);
  private widgetController = inject(WidgetController);

  @Input() index!: number;
  @Input() fieldset: any;
  opaSubscription!: Subscription;

  ngOnInit(): void {
    this.opaSubscription = this.opaPolicyService.$policy.subscribe(
      (opa: Opa[]) => {
        this.fieldset.actions?.forEach((a: any) => {
          if (a?.action?.skipOPA && a?.action?.skipOPA === true) return;
          const data = a.action?.alias ? a.action?.alias : a.action.type;
          const checkOpa = opa.find((o: Opa) => [data]?.includes(o.key));
          a.hidden = a.action?.hidden ? a.action?.hidden : !checkOpa;
          a.disabled = checkOpa?.disabled ?? true;
          if (checkOpa) {
            if (checkOpa.disabled === false && checkOpa.executable === false) {
              a.action.disabled = checkOpa.disabled;
              a.action.executable = checkOpa.executable;
              a.action.reasons = checkOpa.reasons;
            }
          }
        });
      }
    );
  }

  ngOnDestroy() {
    this.opaSubscription?.unsubscribe();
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
}
