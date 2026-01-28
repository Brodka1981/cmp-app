import {
  Directive,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject
} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {ManageModeEnum} from '../../enums/mange-mode-enum';
import {WidgetLayoutEnum} from '../../enums/widget-layout.enum';
import {WizardSummaryType} from '../../enums/wizard-summary-type.enum';

@Directive({selector: '[aruWizardFieldsSummary]'})
export class WizardFieldsSummaryDirective implements OnInit {
  private translocoService = inject(TranslocoService);

  @Input() parsingMode: ManageModeEnum = ManageModeEnum.Create;
  @Input() keyValue: any;
  @Input() widgets: any;

  @Output() formattedValue = new EventEmitter<any>();

  ngOnInit() {
    let widgetTarget: any;
    let fieldTarget: any[] = [];

    if (this.keyValue && this.keyValue.value !== null) {
      widgetTarget = this.getWidgetAndFieldTargetByKeyValue(
        fieldTarget,
        widgetTarget
      );
      if (widgetTarget) {
        if (
          (fieldTarget.length > 0 &&
            typeof !fieldTarget[0].visible === 'undefined') ||
          (fieldTarget.length > 0 && fieldTarget[0].visible !== false)
        ) {
          switch (widgetTarget.layout) {
            case WidgetLayoutEnum.Form:
              if (fieldTarget[0].inputGroup) {
                this.setNewValue(fieldTarget[0].inputGroup);
              } else {
                this.setNewValue(fieldTarget[0]);
              }

              break;
            case WidgetLayoutEnum.Cards:
            case WidgetLayoutEnum.CardsSelect:
            case WidgetLayoutEnum.Tiles:
              fieldTarget = fieldTarget.filter(
                (f: any) => f.input.value === this.keyValue.value
              );
              this.setNewValue(fieldTarget[0]);
              break;
            default:
              break;
          }
        } else {
          this.keyValue.value = null;
        }
      } else {
        this.keyValue = null;
      }
    } else {
      this.keyValue = null;
    }
  }

  private getWidgetAndFieldTargetByKeyValue(
    fieldTarget: any[],
    widgetTarget: any
  ) {
    this.widgets.forEach((w: any) => {
      if (this.machingParsingMode(w)) {
        if (w.layout == WidgetLayoutEnum.MultipleWidgetGroup) {
          widgetTarget = this.getWidgetAndFieldTargetFromMultipleGroup(
            w,
            widgetTarget,
            fieldTarget
          );
        } else if (w.layout == WidgetLayoutEnum.Conditional) {
          widgetTarget = this.getWidgetAndFieldTargetFromConditionalWidget(
            w,
            widgetTarget,
            fieldTarget
          );
        } else if (w.layout == WidgetLayoutEnum.Tabs) {
          widgetTarget = this.getWidgetAndFieldFromTabs(
            w,
            fieldTarget,
            widgetTarget
          );
        } else {
          widgetTarget = this.getSingleWidgetAndFieldTarget(
            w,
            fieldTarget,
            widgetTarget
          );
        }
      }
    });

    return widgetTarget;
  }

  private machingParsingMode(w: any) {
    return (
      !w.initializeOn ||
      (w.initializeOn &&
        w.initializeOn.includes(this.parsingMode.toLowerCase()))
    );
  }

  private getWidgetAndFieldTargetFromConditionalWidget(
    widget: any,
    widgetTarget: any,
    fieldTarget: any[]
  ) {
    // showed value can else or then
    widget[widget.showed]?.forEach((wg: any) => {
      if (wg.layout == WidgetLayoutEnum.Tabs) {
        widgetTarget = this.getWidgetAndFieldFromTabs(
          wg,
          fieldTarget,
          widgetTarget
        );
      } else if (wg.layout == WidgetLayoutEnum.Conditional) {
        widgetTarget = this.getWidgetAndFieldTargetFromConditionalWidget(
          wg,
          widgetTarget,
          fieldTarget
        );
      } else {
        widgetTarget = this.getSingleWidgetAndFieldTarget(
          wg,
          fieldTarget,
          widgetTarget
        );
      }
    });
    return widgetTarget;
  }

  private getWidgetAndFieldTargetFromMultipleGroup(
    widget: any,
    widgetTarget: any,
    fieldTarget: any[]
  ) {
    widget.groups.forEach((group: any) => {
      group.forEach((wg: any) => {
        if (wg.layout == WidgetLayoutEnum.Tabs) {
          widgetTarget = this.getWidgetAndFieldFromTabs(
            wg,
            fieldTarget,
            widgetTarget
          );
        } else {
          widgetTarget = this.getSingleWidgetAndFieldTarget(
            wg,
            fieldTarget,
            widgetTarget
          );
        }
      });
    });
    return widgetTarget;
  }

  private getWidgetAndFieldFromTabs(
    wg: any,
    fieldTarget: any[],
    widgetTarget: any
  ) {
    if (wg.tabData) {
      wg.tabData.forEach((t: any) => {
        t.widget.forEach((wt: any) => {
          if (wt.elements) {
            wt.elements.filter((e: any) => {
              if (e.input.key === this.keyValue.key) {
                fieldTarget.push(e);
                widgetTarget = wt;
              }
            });
          }
        });
      });
    }

    return widgetTarget;
  }

  private getSingleWidgetAndFieldTarget(
    wg: any,
    fieldTarget: any[],
    widgetTarget: any
  ) {
    wg.elements?.forEach((field: any, index: number) => {
      if (field.inputGroup) {
        if (field.inputGroup?.inputGroupKey === this.keyValue.key) {
          field.order = index;
          fieldTarget.push(field);
          widgetTarget = {layout: WidgetLayoutEnum.Form};
        }
        // let elements = field.inputGroup.elements;
        // elements.filter((e: any) => {
        //   if (e.input.key === this.keyValue.key) {
        //     fieldTarget.push(e);
        //     widgetTarget = wg;
        //   }
        // });
      } else {
        if (field.input.key === this.keyValue.key) {
          field.order = index;
          fieldTarget.push(field);
          widgetTarget = wg;
        }
      }
    });

    return widgetTarget;
  }

  private setNewValue(fieldTarget: any) {
    if (!fieldTarget?.summaryType) {
      this.keyValue.value = null;
      return;
    }
    switch (fieldTarget.summaryType) {
      case WizardSummaryType.InputValue:
      case WizardSummaryType.InputSelectValues:
        break;
      case WizardSummaryType.LengthWithLabel:
        this.keyValue.value = `${
          this.keyValue.value.length
        } ${this.translocoService.translate(fieldTarget.label)}`;
        break;
      case WizardSummaryType.InputSubLabelValues:
        this.keyValue.value = `${this.translocoService.translate(
          fieldTarget.label
        )}\u00A0-\u00A0${this.getObjLabel(fieldTarget.subLabel.value)}`;
        break;
      case WizardSummaryType.InputLabelOptionLabel:
        this.keyValue.value = `${this.translocoService.translate(
          fieldTarget.label
        )} ${
          fieldTarget.input.options.find(
            (o: {value: any}) => o.value == this.keyValue.value.toString()
          ).label
        }`;
        break;
      case WizardSummaryType.InputLabelOptionValue:
        this.keyValue.value = `${this.translocoService.translate(
          fieldTarget.label
        )} ${this.keyValue.value}`;
        break;
      case WizardSummaryType.Inputlabel:
        this.keyValue.value = this.translocoService.translate(
          fieldTarget.label
        );
        break;
      case WizardSummaryType.OptionLabel:
        this.keyValue.value = fieldTarget.input?.options?.find(
          (o: {value: any}) => o.value === this.keyValue.value.toString()
        )?.label;
        break;
      case WizardSummaryType.CustomLabel:
        this.keyValue.value = this.translocoService.translate(
          fieldTarget.customLabel,
          this.keyValue
        );
        break;
      case WizardSummaryType.CustomLabelValue:
        this.keyValue.value = fieldTarget?.customLabelParams
          ? (this.keyValue.value = `${this.translocoService.translate(
              fieldTarget.customLabel,
              {...fieldTarget.customLabelParams, value: this.keyValue.value}
            )}`)
          : `${this.translocoService.translate(
              fieldTarget.customLabel
            )} ${this.keyValue.value}`;
        break;
      case WizardSummaryType.CustomLabelValueGroup:
        this.keyValue.value = `${this.translocoService.translate(
          fieldTarget.customLabel,
          this.keyValue.value
        )}`;
        break;
      default:
        this.keyValue.value = fieldTarget[fieldTarget.summaryType]
          ? this.translocoService.translate(
              fieldTarget[fieldTarget.summaryType].toUpperCase()
            )
          : null;
        break;
    }
    this.keyValue.index = fieldTarget.summaryOrder ?? fieldTarget.order ?? 0;
    this.formattedValue.emit(this.keyValue);
  }

  private getObjLabel(label: any) {
    if (typeof label === 'object' && label !== null) {
      return label[this.translocoService.getActiveLang().replace('zu_', '')];
    } else {
      return label;
    }
  }
}
