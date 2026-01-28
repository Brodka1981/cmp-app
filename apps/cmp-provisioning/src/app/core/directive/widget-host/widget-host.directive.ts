import {
  ComponentRef,
  Directive,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  Type,
  ViewContainerRef,
  inject
} from '@angular/core';
import {UntypedFormArray, UntypedFormGroup} from '@angular/forms';
import {WidgetController} from '../../../controllers/widget-controller/widget.controller';
import {WidgetLayoutEnum} from '../../enums/widget-layout.enum';
import {dynamicWidgets} from '../../models/widgetList';

@Directive({ selector: '[aruWidgetHost]' })
export class WidgetHostDirective implements OnInit, OnChanges {
  private viewContainerRef = inject(ViewContainerRef);
  private widgetController = inject(WidgetController);

  readonly widget = dynamicWidgets;

  @Input() sectionIndex!: number;
  @Input() formArray: UntypedFormArray | null = null;
  @Input() nestedForm: UntypedFormGroup | null = null;
  @Input() context: string;
  @Input() widgetParams!: any;
  @Input() reload = false;
  @Output() widgetOutput = new EventEmitter();
  @Output() widgetOutputByLayout = new EventEmitter();
  private dynamicComponent: Type<any> | undefined = undefined;
  componentsRef: ComponentRef<any>[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['sectionIndex']) {
      this.componentsRef.forEach((component: ComponentRef<any>) => {
        component.instance.index = changes['sectionIndex'].currentValue;
      });
    }
    if (changes['context']) {
      this.componentsRef.forEach((component: ComponentRef<any>) => {
        component.instance.context = changes['context'].currentValue;
      });
    }
    if (changes['reload'] && !changes['reload'].firstChange) {
      this.viewContainerRef.clear();
      this.initLayout();
    }
  }

  ngOnInit() {
    this.initLayout();
  }

  private initLayout() {
    this.dynamicComponent =
      this.widget[this.widgetParams.layout as WidgetLayoutEnum]?.component;

    if (this.dynamicComponent && !this.widgetParams.bodyChildTemplate) {
      if (this.widgetController.notInitialize(this.widgetParams)) return;

      const dynamicWidget = this.viewContainerRef.createComponent(
        this.dynamicComponent
      );

      if (this.formArray) dynamicWidget.instance.formArray = this.formArray;
      if (this.nestedForm) dynamicWidget.instance.nestedForm = this.nestedForm;

      dynamicWidget.instance.index = this.sectionIndex;
      dynamicWidget.instance.fieldset = this.widgetParams;
      dynamicWidget.instance.context = this.context;

      this.componentsRef.push(dynamicWidget);

      if (dynamicWidget.instance.outputEvent) {
        dynamicWidget.instance.outputEvent.subscribe((val: any) => {
          this.widgetOutput.emit(val);
          this.widgetOutputByLayout.emit({
            layout: this.widgetParams.layout,
            output: val
          });
        });
      }
    }
  }
}
