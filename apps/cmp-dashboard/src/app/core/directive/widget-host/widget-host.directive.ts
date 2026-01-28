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
import {UntypedFormArray} from '@angular/forms';
import {WidgetsEnum} from '@/apps/cmp-dashboard/src/app/core/enums/widgets.enum';
import {ResidualPortfolioComponent} from '@/apps/cmp-dashboard/src/app/views/home/home-widgets/residual-portfolio/residual-portfolio.component';
import {SectionScriptComponent} from '@/apps/cmp-dashboard/src/app/views/home/home-widgets/section-script/section-script.component';
import {ServicesComponent} from '@/apps/cmp-dashboard/src/app/views/home/home-widgets/services/services.component';
import {ConfigServicesComponent} from '@/apps/cmp-dashboard/src/app/views/home/home-widgets/config-services/config-services.component';
import {AccountComponent} from '@/apps/cmp-dashboard/src/app/views/home/home-widgets/account/account.component';
import {SupportComponent} from '@/apps/cmp-dashboard/src/app/views/home/home-widgets/support/support.component';
import {FeaturedServicesComponent} from '@/apps/cmp-dashboard/src/app/views/home/home-widgets/featured-services/featured-services.component';
import {SectionConsipComponent} from '@/apps/cmp-dashboard/src/app/views/home/home-widgets/section-consip/section-consip.component';

@Directive({selector: '[aruWidgetHost]'})
export class WidgetHostDirective implements OnInit, OnChanges {
  private viewContainerRef = inject(ViewContainerRef);

  readonly dynamicComponents = {
    [WidgetsEnum.ResidualPortfolio]: ResidualPortfolioComponent,
    [WidgetsEnum.SectionScript]: SectionScriptComponent,
    [WidgetsEnum.Services]: ServicesComponent,
    [WidgetsEnum.ConfigServices]: ConfigServicesComponent,
    [WidgetsEnum.Account]: AccountComponent,
    [WidgetsEnum.Support]: SupportComponent,
    [WidgetsEnum.FeaturedServices]: FeaturedServicesComponent,
    [WidgetsEnum.SectionConsip]: SectionConsipComponent
  };

  @Input() sectionIndex!: number;
  @Input() formArray: UntypedFormArray | null = null;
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
      this.dynamicComponents[this.widgetParams.id as WidgetsEnum];

    if (this.dynamicComponent) {
      //if (this.widgetController.isHidden(this.widgetParams)) return;*/

      const dynamicWidget = this.viewContainerRef.createComponent(
        this.dynamicComponent
      );

      if (this.formArray) dynamicWidget.instance.formArray = this.formArray;
      dynamicWidget.instance.index = this.sectionIndex;
      dynamicWidget.instance.fieldset = this.widgetParams;

      this.componentsRef.push(dynamicWidget);

      if (dynamicWidget.instance.outputEvent) {
        dynamicWidget.instance.outputEvent.subscribe((val: any) => {
          /*this.widgetOutput.emit(val);
          this.widgetOutputByLayout.emit({
            layout: this.widgetParams.layout,
            output: val
          });*/
        });
      }
    }
  }
}
