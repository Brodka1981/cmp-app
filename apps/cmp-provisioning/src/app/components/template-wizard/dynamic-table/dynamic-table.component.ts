import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject
} from '@angular/core';
import {Guid} from 'guid-typescript';
import {Subscription} from 'rxjs';
import {OpaPolicyService} from 'shared-lib';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
@Component({
  selector: 'aru-dynamic-table',
  templateUrl: './dynamic-table.component.html',
  styleUrls: ['./dynamic-table.component.scss'],
  standalone: false
})
export class DynamicTableComponent implements OnInit, OnDestroy {
  deploymentService = inject(DeploymentService);
  private templateController = inject(TemplateController);
  private widgetController = inject(WidgetController);
  private opaPolicyService = inject(OpaPolicyService);

  @Input() index!: string;
  @Input() fieldset: any;
  @Output() outputEvent = new EventEmitter();

  opaData = [];
  parameters = [];
  opaSubscription!: Subscription;
  templateTable: any;

  ngOnInit(): void {
    if (!this.fieldset.bodyChildTemplate) {
      this.opaSubscription = this.opaPolicyService.$policy.subscribe(
        (opa: any) => {
          this.opaData = opa;
          if (this.fieldset.data)
            this.fieldset.data.forEach((row: any) => {
              if (!row.id) row.id = Guid.create().toString();
              row.actions = opa ?? [];
            });
        }
      );
      // Set parameters
      this.parameters = this.fieldset;
    }
  }

  ngOnDestroy(): void {
    this.opaSubscription && this.opaSubscription?.unsubscribe();
  }

  handleSetTemplateTable(template: any) {
    template.emptyTemplate = this.templateController.interpolateOnTemplate(
      template.emptyTemplate,
      {
        ...this.parameters
      }
    );
    this.templateTable = template;
    this.widgetController.emitAction$.next({layout: 'table', template});
  }

  handleTableMasterMoreAction({more, row}: any) {
    const action = this.interpolateActionParams(more, {
      ...row,
      parameters: this.parameters
    });
    this.widgetController.emitAction$.next({
      layout: 'table',
      entity: this.templateTable?.entity,
      ...action,
      more,
      row,
      parameters: this.parameters
    });
  }

  handleTableMasterMultipleAction({more, rows}: any) {
    this.widgetController.emitAction$.next({
      layout: 'table',
      typeAction: 'multi',
      entity: this.templateTable?.entity,
      more,
      rows
    });
  }

  handleEmptyTableActions(action: any) {
    this.widgetController.emitAction$.next({layout: 'table', ...action});
  }

  handleTableColumnActions({more, row}: any) {
    let updatedMore = more;

    if (more.optionsType?.manageParams)
      updatedMore.optionsType.manageParams = this.interpolateActionParams(
        more.optionsType.manageParams,
        {...row, parameters: this.parameters}
      );

    this.widgetController.emitAction$.next({
      layout: 'table',
      key: 'columns',
      more: updatedMore,
      row
    });
  }

  handleFilterButton(obj: any) {
    if (obj.action) {
      obj.action = this.interpolateActionParams(obj.action, this.parameters);
    }

    this.widgetController.emitAction$.next({
      layout: 'table',
      ...obj
    });
  }

  private interpolateActionParams(action: any, params: any): any {
    return this.templateController.interpolateOnTemplate(action, {
      ...params,
      deploymentParentId: (this.parameters as any)?.parentId
    });
  }
}
