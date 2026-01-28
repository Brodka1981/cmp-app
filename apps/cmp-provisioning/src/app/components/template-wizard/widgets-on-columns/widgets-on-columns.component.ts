import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  Input,
  OnInit,
  inject
} from '@angular/core';
import {TemplateController} from '../../../controllers/template-controller/template.controller';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';

@Component({
  selector: 'aru-widgets-on-columns',
  templateUrl: './widgets-on-columns.component.html',
  styleUrls: ['./widgets-on-columns.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class WidgetsOnColumnsComponent implements OnInit {
  private widgetController = inject(WidgetController);
  private templateController = inject(TemplateController);

  @HostBinding('style.maxHeight') maxHeight = null;
  @Input() index!: number;
  @Input() fieldset: any;

  list: any = [];

  ngOnInit() {
    if (this.fieldset.data) {
      if (Array.isArray(this.fieldset.data)) {
        this.fieldset.data.forEach((element: any) => {
          let item = this.templateController.interpolateOnTemplate(
            this.fieldset.model,
            element
          );
          let columns = [];

          if (item.widgetsOnLeft) {
            let column = {
              noPadding: item.noPadding,
              widgets: item.widgetsOnLeft
            };
            columns.push(column);
          }
          if (item.widgetsOnRight) {
            let column = {
              noPadding: item.noPadding,
              widgets: item.widgetsOnRight
            };
            columns.push(column);
          }
          this.list.push({noPadding: true, columns: columns, width: 2});
        });
      }
    }

    const style = this.fieldset.style;
    if (style) {
      if (style.maxHeight) this.maxHeight = style.maxHeight;
    }
  }
}
