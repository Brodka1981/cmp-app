import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject
} from '@angular/core';
import {UntypedFormArray} from '@angular/forms';
import {TranslocoService} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {OpaPolicyService} from 'shared-lib';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {Opa} from '../../../core/models/Opa.model';
@Component({
  selector: 'aru-dynamic-message',
  templateUrl: './dynamic-message.component.html',
  styleUrls: ['./dynamic-message.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class DynamicMessageComponent implements OnInit {
  private translocoService = inject(TranslocoService);
  private widgetController = inject(WidgetController);
  private opaPolicyService = inject(OpaPolicyService);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() formArray: UntypedFormArray | null = null;
  @Output() outputEvent = new EventEmitter();

  languageSubscription!: Subscription;

  titleParams: any;
  paragraphParams: any;

  ngOnInit() {
    this.titleParams =
      this.fieldset?.title?.params ?? this.fieldset?.parameters;
    this.paragraphParams =
      this.fieldset?.parameters ?? this.fieldset?.paragraph?.params;
  }

  setButtons() {
    let buttonsMapped: any[] = [];
    if (this.fieldset.buttons) {
      this.fieldset.buttons?.forEach((b: any) => {
        buttonsMapped.push({
          id: b.id,
          text: this.translocoService.translate(b.text),
          kind: b.kind,
          contentEnd: b.contentEnd,
          contentStart: b.contentStart,
          disabled: this.checkOpa(b.action),
          payload: b.href
            ? {href: this.translocoService.translate(b.href)}
            : b.action
              ? {action: b.action}
              : undefined
        });
      });
    }

    return buttonsMapped;
  }

  emitEvent(event: any): void {
    if (event) this.widgetController.emitAction$.next(event);
  }

  checkOpa(action: any): boolean {
    let disabled = false;
    if (action) {
      this.opaPolicyService.$policy.subscribe((opa: any) => {
        const actionTarget = action?.alias ? action?.alias : action.type;
        const checkOpa = opa.find((o: Opa) => [actionTarget]?.includes(o.key));

        disabled = checkOpa?.disabled ?? true;
      });
    }

    return disabled;
  }
}
