import {Component, Input, OnInit, inject} from '@angular/core';
import * as df from 'd-forest';
import {Subscription} from 'rxjs';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {WidgetUpdatePayload} from '../../../core/models/widgets.model';

@Component({
  selector: 'aru-paragraph',
  templateUrl: './paragraph.component.html',
  styleUrls: ['./paragraph.component.scss'],
  standalone: false
})
export class ParagraphComponent implements OnInit {
  private templateController = inject(TemplateController);
  private manageController = inject(ManageController);
  private widgetController = inject(WidgetController);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() context: string;

  showText: boolean = false;
  updateSubscription!: Subscription;

  ngOnInit(): void {
    if (this.fieldset.list) {
      if (typeof this.fieldset.list == 'string') {
        this.fieldset.list = [this.fieldset.list];
      } else if (
        Array.isArray(this.fieldset.list) &&
        this.fieldset.filterData
      ) {
        let property: any[] = [];
        this.fieldset.list.forEach((res: any) => {
          let path = this.fieldset.filterData.split('.');
          let singleValue = df.findByPath(res, path) as any;
          property.push(singleValue);
        });
        this.fieldset.list = property;
      }
    }
    this.initParagraph(true, undefined);

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateParagraph.bind(this),
          payload
        );
      }
    );
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
  }

  private updateParagraph(payload: WidgetUpdatePayload) {
    if (payload.key === this.fieldset.observe)
      this.initParagraph(false, payload.value as any);
  }

  private initParagraph(
    onInit?: boolean,
    observedValue?: string | number | boolean
  ): void {
    /* data from Manage Data Source */
    if (this.fieldset.datasource) {
      this.getParagraphValueFromDatasource(observedValue);
    }
  }

  private getParagraphValueFromDatasource(
    observedValue: string | number | boolean | undefined
  ) {
    if (this.fieldset.observe) {
      this.setParagraphDataFiltered(this.fieldset.datasource, observedValue);
    } else {
      const sourcePath = this.fieldset.datasource;
      const datasource = this.manageController.getDataSource(sourcePath);
      this.setParagraphData(datasource, this.fieldset.model);
    }
  }

  private async getObservedValue(
    observedValue: string | number | boolean | undefined
  ) {
    const widgetValues = await this.manageController.getProvisioningValues();
    const observed = df.findNodes(widgetValues, (node) =>
      Object.prototype.hasOwnProperty.call(node, this.fieldset.observe)
    ) as any;
    if (observed.length > 0) {
      observedValue = observed[0][this.fieldset.observe];
    }
    return observedValue;
  }

  private setParagraphData(data: any, model: any) {
    if (data) {
      const extraConfig = this.templateController.interpolateOnTemplate(
        model,
        data
      );
      Object.entries(extraConfig).forEach(([key, value]) => {
        this.fieldset[key] = value as any;
      });
    }
  }

  private async setParagraphDataFiltered(
    datasourcePath: string,
    observedValue?: string | number | boolean
  ) {
    if (!observedValue)
      observedValue = await this.getObservedValue(observedValue);

    if (observedValue && this.fieldset.observeValuePath) {
      const datasource = this.manageController.searchOnDataSource(
        datasourcePath,
        observedValue,
        this.fieldset.observeValuePath
      );
      this.setParagraphData(datasource, this.fieldset.model);
    }
  }
  public showhideText() {
    this.showText = !this.showText;
  }
}
