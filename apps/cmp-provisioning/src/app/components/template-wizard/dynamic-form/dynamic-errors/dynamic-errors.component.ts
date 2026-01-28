import {ChangeDetectionStrategy, Component, Input, inject} from '@angular/core';
import {ManageController} from '../../../../controllers/manage-controller/manage.controller';
import {TemplateController} from '../../../../controllers/template-controller/template.controller';

@Component({
  selector: 'aru-dynamic-errors',
  templateUrl: './dynamic-errors.component.html',
  styleUrls: ['./dynamic-errors.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class DynamicErrorsComponent {
  private manageController = inject(ManageController);
  private templateController = inject(TemplateController);

  @Input() errors: any;
  @Input() errorMessagesFE: any;

  interpolateOnErrorBe(message: any) {
    if (message)
      message = this.templateController.interpolateOnTemplate(
        message,
        {typology: this.manageController.TypologyId},
        /\{(.*?)\}/g
      );
    return message;
  }
}
