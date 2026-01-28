import {DynamicWidgetMatrixComponent} from '@/apps/cmp-provisioning/src/app/components/template-wizard/dynamic-widget-matrix/dynamic-widget-matrix.component';
import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {SharedModule} from '../../../shared/shared.module';
import {WizardFieldsSummaryDirective} from '../../core/directive/accordion/wizard-fields-summary.directive';
import {FormFieldHostDirective} from '../../core/directive/form-field-host/form-field-host.directive';
import {WidgetHostDirective} from '../../core/directive/widget-host/widget-host.directive';
import {LocationLimitRefactorPipe} from '../../core/pipe/location-limit-refactor.pipe';
import {AccordionCustomComponent} from './accordion/accordion-custom.component';
import {AccordionSummaryComponent} from './accordion/accordion-summary/accordion-summary.component';
import {ConditionalWidgetComponent} from './conditional-widget/conditional-widget.component';
import {DynamicAccordionTreeGraphComponent} from './dynamic-accordion-tree-graph/dynamic-accordion-tree-graph.component';
import {DynamicBoxComponent} from './dynamic-box/dynamic-box.component';
import {DynamicCardsSelectComponent} from './dynamic-cards-select/dynamic-cards-select.component';
import {DynamicCardsComponent} from './dynamic-cards/dynamic-cards.component';
import {DynamicChartComponent} from './dynamic-chart/dynamic-chart.component';
import {DynamicColumnComponent} from './dynamic-column/dynamic-column.component';
import {DynamicContainerCardComponent} from './dynamic-container-card/dynamic-container-card.component';
import {DynamicDividerComponent} from './dynamic-divider/dynamic-divider.component';
import {DynamicCalendarComponent} from './dynamic-form/dynamic-calendar/dynamic-calendar.component';
import {DynamicCheckboxComponent} from './dynamic-form/dynamic-checkbox/dynamic-checkbox.component';
import {DynamicErrorsComponent} from './dynamic-form/dynamic-errors/dynamic-errors.component';
import {DynamicFormComponent} from './dynamic-form/dynamic-form.component';
import {DynamicInputGroupComponent} from './dynamic-form/dynamic-input-group/dynamic-input-group.component';
import {DynamicInputWrapperComponent} from './dynamic-form/dynamic-input-wrapper/dynamic-input-wrapper.component';
import {DynamicInputComponent} from './dynamic-form/dynamic-input/dynamic-input.component';
import {DynamicLookupComponent} from './dynamic-form/dynamic-lookup/dynamic-lookup.component';
import {DynamicNumberComponent} from './dynamic-form/dynamic-number/dynamic-number.component';
import {DynamicPasswordComponent} from './dynamic-form/dynamic-password/dynamic-password.component';
import {DynamicRadioComponent} from './dynamic-form/dynamic-radio/dynamic-radio.component';
import {DynamicSelectComponent} from './dynamic-form/dynamic-select/dynamic-select.component';
import {DynamicTagComponent} from './dynamic-form/dynamic-tag/dynamic-tag.component';
import {DynamicTextareaComponent} from './dynamic-form/dynamic-textarea/dynamic-textarea.component';
import {DynamicToggleComponent} from './dynamic-form/dynamic-toggle/dynamic-toggle.component';
import {DynamicMessageComponent} from './dynamic-message/dynamic-message.component';
import {DynamicMfeLoaderComponent} from './dynamic-mfe-loader/dynamic-mfe-loader.component';
import {DynamicModalComponent} from './dynamic-modal/dynamic-modal.component';
import {NetworkElasticIpComponent} from './dynamic-networking-detail/network-elastic-ip/network-elastic-ip.component';
import {NetworkSecurityGroupComponent} from './dynamic-networking-detail/network-security-group/network-security-group.component';
import {NetworkSubnetComponent} from './dynamic-networking-detail/network-subnet/network-subnet.component';
import {NetworkVpcComponent} from './dynamic-networking-detail/network-vpc/network-vpc.component';
import {DynamicPasswordLabelComponent} from './dynamic-password-label/dynamic-password-label.component';
import {DynamicPriceComponent} from './dynamic-price/dynamic-price.component';
import {DynamicProgressBarComponent} from './dynamic-progress-bar/dynamic-progress-bar.component';
import {DynamicSectionHeaderComponent} from './dynamic-section-header/dynamic-section-header.component';
import {DynamicSoonComponent} from './dynamic-soon/dynamic-soon.component';
import {DynamicSpaceComponent} from './dynamic-space/dynamic-space.component';
import {DynamicTableComponent} from './dynamic-table/dynamic-table.component';
import {DynamicTabsComponent} from './dynamic-tabs/dynamic-tabs.component';
import {DynamicTextOnColumnsComponent} from './dynamic-text-on-columns/dynamic-text-on-columns.component';
import {DynamicTilesComponent} from './dynamic-tiles/dynamic-tiles.component';
import {DynamicTimePickerComponent} from './dynamic-time-picker/dynamic-time-picker.component';
import {DynamicToggleContentComponent} from './dynamic-toggle-content/dynamic-toggle-content.component';
import {ManageModalComponent} from './manage-modal/manage-modal.component';
import {MultipleWidgetGroupComponent} from './multiple-widget-group/multiple-widget-group.component';
import {ParagraphComponent} from './paragraph/paragraph.component';
import {TemplateWizardComponent} from './template-wizard.component';
import {UpgradeWindowComponent} from './upgrade-window/upgrade-window.component';
import {WidgetsOnColumnsComponent} from './widgets-on-columns/widgets-on-columns.component';

@NgModule({
  declarations: [
    AccordionCustomComponent,
    AccordionSummaryComponent,
    ParagraphComponent,
    DynamicDividerComponent,
    DynamicAccordionTreeGraphComponent,
    DynamicFormComponent,
    DynamicTilesComponent,
    DynamicCardsComponent,
    DynamicInputComponent,
    DynamicPasswordComponent,
    DynamicNumberComponent,
    DynamicPriceComponent,
    DynamicSelectComponent,
    DynamicTagComponent,
    DynamicToggleComponent,
    DynamicPasswordLabelComponent,
    DynamicTableComponent,
    TemplateWizardComponent,
    DynamicCheckboxComponent,
    DynamicTextareaComponent,
    DynamicBoxComponent,
    DynamicRadioComponent,
    DynamicTabsComponent,
    MultipleWidgetGroupComponent,
    DynamicErrorsComponent,
    DynamicSectionHeaderComponent,
    DynamicContainerCardComponent,
    DynamicMessageComponent,
    DynamicMfeLoaderComponent,
    DynamicSpaceComponent,
    DynamicColumnComponent,
    ConditionalWidgetComponent,
    DynamicSoonComponent,
    UpgradeWindowComponent,
    DynamicModalComponent,
    DynamicToggleContentComponent,
    DynamicInputWrapperComponent,
    DynamicInputGroupComponent,
    DynamicProgressBarComponent,
    ManageModalComponent,
    NetworkVpcComponent,
    NetworkSubnetComponent,
    NetworkSecurityGroupComponent,
    NetworkElasticIpComponent,
    DynamicCardsSelectComponent,
    DynamicTextOnColumnsComponent,
    WidgetsOnColumnsComponent,
    DynamicLookupComponent,
    DynamicChartComponent,
    DynamicWidgetMatrixComponent,
    DynamicCalendarComponent,
    DynamicTimePickerComponent
  ],
  exports: [
    TemplateWizardComponent,
    AccordionCustomComponent,
    AccordionSummaryComponent,
    ParagraphComponent,
    DynamicDividerComponent,
    DynamicAccordionTreeGraphComponent,
    DynamicFormComponent,
    DynamicTilesComponent,
    DynamicCardsComponent,
    DynamicInputComponent,
    DynamicPasswordComponent,
    DynamicSelectComponent,
    DynamicTableComponent,
    DynamicTagComponent,
    DynamicToggleComponent,
    DynamicPasswordLabelComponent,
    DynamicCheckboxComponent,
    DynamicBoxComponent,
    DynamicRadioComponent,
    DynamicNumberComponent,
    DynamicPriceComponent,
    DynamicTextareaComponent,
    DynamicContainerCardComponent,
    DynamicMessageComponent,
    DynamicMfeLoaderComponent,
    DynamicSpaceComponent,
    DynamicColumnComponent,
    DynamicSoonComponent,
    ConditionalWidgetComponent,
    DynamicModalComponent,
    DynamicToggleContentComponent,
    DynamicInputWrapperComponent,
    DynamicInputGroupComponent,
    DynamicProgressBarComponent,
    DynamicTextOnColumnsComponent,
    WidgetsOnColumnsComponent,
    ManageModalComponent,
    DynamicChartComponent,
    DynamicCardsSelectComponent,
    WizardFieldsSummaryDirective,
    FormFieldHostDirective,
    WidgetHostDirective,
    DynamicLookupComponent,
    DynamicWidgetMatrixComponent,
    SharedModule,
    DynamicCalendarComponent,
    DynamicTimePickerComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    WizardFieldsSummaryDirective,
    FormFieldHostDirective,
    WidgetHostDirective,
    CommonModule,
    SharedModule,
    TranslocoModule,
    RxReactiveFormsModule,
    LocationLimitRefactorPipe
  ]
})
export class TemplateWizardModule {}
