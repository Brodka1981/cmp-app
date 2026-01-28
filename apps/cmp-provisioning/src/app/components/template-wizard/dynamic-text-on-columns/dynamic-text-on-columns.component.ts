import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject
} from '@angular/core';
import {
  UntypedFormArray,
  UntypedFormControl,
  UntypedFormGroup
} from '@angular/forms';
import {Subscription} from 'rxjs';
import {ManageController} from '../../../controllers/manage-controller/manage.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {WidgetUpdatePayload} from '../../../core/models/widgets.model';

@Component({
  selector: 'aru-dynamic-text-on-columns',
  templateUrl: './dynamic-text-on-columns.component.html',
  styleUrls: ['./dynamic-text-on-columns.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class DynamicTextOnColumnsComponent implements OnInit {
  private widgetController = inject(WidgetController);
  private manageController = inject(ManageController);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() formArray: UntypedFormArray | null = null;
  @Input() context: string;
  @Output() outputEvent = new EventEmitter();

  fieldControl!: UntypedFormControl;
  formGroupRef!: UntypedFormGroup;
  loader = false;
  fieldChecked: string | null = null;
  updateOnItemsChange: string[] | null = null;
  updateSubscription!: Subscription;

  ngOnInit(): void {
    this.updateOnItemsChange = this.fieldset.updateOnItemChange;
    this.initData(this.fieldset.onInit);

    this.updateSubscription = this.manageController.updateData$?.subscribe(
      (payload: WidgetUpdatePayload) => {
        this.widgetController.checkToContextUpdate(
          this.fieldset?.observeScope,
          this.context,
          this.updateTextOnColumns.bind(this),
          payload
        );
      }
    );
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
  }
  private updateTextOnColumns(payload: WidgetUpdatePayload) {
    if (payload.key === this.fieldset.observe)
      this.initData(false, payload.value);
  }

  private initData(
    onInit?: boolean,
    observedValue?: string | number | boolean
  ) {
    /* data from parent widget */
    if (this.fieldset.dataFromParent) {
      /* data from Manage Data Source */
    } else if (this.fieldset.datasource) {
      /* data from API */
    } else if (this.fieldset.api) {
      if (this.fieldset.observe && observedValue && !onInit) {
        //this.getValueFromService(observedValue);
      } else {
        //this.getValueFromService();
      }
      /* static data from template */
    } else {
    }
  }
}
