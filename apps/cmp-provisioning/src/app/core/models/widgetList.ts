import { Type } from '@angular/core';
import { ConditionalWidgetComponent } from "../../components/template-wizard/conditional-widget/conditional-widget.component";
import { DynamicAccordionTreeGraphComponent } from '../../components/template-wizard/dynamic-accordion-tree-graph/dynamic-accordion-tree-graph.component';
import { DynamicBoxComponent } from "../../components/template-wizard/dynamic-box/dynamic-box.component";
import { DynamicButtonComponent } from "../../components/template-wizard/dynamic-button/dynamic-button.component";
import { DynamicCardsSelectComponent } from "../../components/template-wizard/dynamic-cards-select/dynamic-cards-select.component";
import { DynamicCardsComponent } from "../../components/template-wizard/dynamic-cards/dynamic-cards.component";
import { DynamicChartComponent } from '../../components/template-wizard/dynamic-chart/dynamic-chart.component';
import { DynamicColumnComponent } from "../../components/template-wizard/dynamic-column/dynamic-column.component";
import { DynamicContainerCardComponent } from "../../components/template-wizard/dynamic-container-card/dynamic-container-card.component";
import { DynamicDividerComponent } from "../../components/template-wizard/dynamic-divider/dynamic-divider.component";
import { DynamicFormComponent } from "../../components/template-wizard/dynamic-form/dynamic-form.component";
import { DynamicKeyValueComponent } from "../../components/template-wizard/dynamic-keyvalue/dynamic-keyvalue.component";
import { DynamicMessageComponent } from "../../components/template-wizard/dynamic-message/dynamic-message.component";
import { DynamicMfeLoaderComponent } from "../../components/template-wizard/dynamic-mfe-loader/dynamic-mfe-loader.component";
import { DynamicModalComponent } from "../../components/template-wizard/dynamic-modal/dynamic-modal.component";
import { NetworkElasticIpComponent } from "../../components/template-wizard/dynamic-networking-detail/network-elastic-ip/network-elastic-ip.component";
import { NetworkSecurityGroupComponent } from "../../components/template-wizard/dynamic-networking-detail/network-security-group/network-security-group.component";
import { NetworkSubnetComponent } from "../../components/template-wizard/dynamic-networking-detail/network-subnet/network-subnet.component";
import { NetworkVpcComponent } from "../../components/template-wizard/dynamic-networking-detail/network-vpc/network-vpc.component";
import { DynamicPasswordLabelComponent } from "../../components/template-wizard/dynamic-password-label/dynamic-password-label.component";
import { DynamicPriceComponent } from "../../components/template-wizard/dynamic-price/dynamic-price.component";
import { DynamicProgressBarComponent } from "../../components/template-wizard/dynamic-progress-bar/dynamic-progress-bar.component";
import { DynamicSectionHeaderComponent } from "../../components/template-wizard/dynamic-section-header/dynamic-section-header.component";
import { DynamicSoonComponent } from "../../components/template-wizard/dynamic-soon/dynamic-soon.component";
import { DynamicSpaceComponent } from "../../components/template-wizard/dynamic-space/dynamic-space.component";
import { DynamicTableComponent } from "../../components/template-wizard/dynamic-table/dynamic-table.component";
import { DynamicTabsComponent } from "../../components/template-wizard/dynamic-tabs/dynamic-tabs.component";
import { DynamicTextOnColumnsComponent } from "../../components/template-wizard/dynamic-text-on-columns/dynamic-text-on-columns.component";
import { DynamicTextComponent } from "../../components/template-wizard/dynamic-text/dynamic-text.component";
import { DynamicTilesComponent } from "../../components/template-wizard/dynamic-tiles/dynamic-tiles.component";
import { DynamicToggleContentComponent } from "../../components/template-wizard/dynamic-toggle-content/dynamic-toggle-content.component";
import { DynamicWidgetMatrixComponent } from '../../components/template-wizard/dynamic-widget-matrix/dynamic-widget-matrix.component';
import { MultipleWidgetGroupComponent } from "../../components/template-wizard/multiple-widget-group/multiple-widget-group.component";
import { ParagraphComponent } from "../../components/template-wizard/paragraph/paragraph.component";
import { WidgetsOnColumnsComponent } from "../../components/template-wizard/widgets-on-columns/widgets-on-columns.component";
import { WidgetLayoutEnum } from "../enums/widget-layout.enum";

export type widget = {
    [key in WidgetLayoutEnum]: widgetInfo;
};

export type widgetInfo = {
    component: Type<any>,
    type: widgetType
}

export type widgetType = 'readonly' | 'action' | 'input'

export const dynamicWidgets:widget  = {
    [WidgetLayoutEnum.Box]:                   {component: DynamicBoxComponent,                        type: 'readonly'},
    [WidgetLayoutEnum.Button]:                {component: DynamicButtonComponent,                     type: 'action'},
    [WidgetLayoutEnum.Cards]:                 {component: DynamicCardsComponent,                      type: 'input'},
    [WidgetLayoutEnum.Column]:                {component: DynamicColumnComponent,                     type: 'readonly'},
    [WidgetLayoutEnum.Conditional]:           {component: ConditionalWidgetComponent,                 type: 'readonly'},
    [WidgetLayoutEnum.ContainerCard]:         {component: DynamicContainerCardComponent,              type: 'readonly'},
    [WidgetLayoutEnum.Divider]:               {component: DynamicDividerComponent,                    type: 'readonly'},
    [WidgetLayoutEnum.Form]:                  {component: DynamicFormComponent,                       type: 'input'},
    [WidgetLayoutEnum.Message]:               {component: DynamicMessageComponent,                    type: 'readonly'},
    [WidgetLayoutEnum.Mfe]:                   {component: DynamicMfeLoaderComponent,                  type: 'readonly'},
    [WidgetLayoutEnum.Modal]:                 {component: DynamicModalComponent,                      type: 'readonly'},
    [WidgetLayoutEnum.MultipleWidgetGroup]:   {component: MultipleWidgetGroupComponent,               type: 'input'},
    [WidgetLayoutEnum.Paragraph]:             {component: ParagraphComponent,                         type: 'readonly'},
    [WidgetLayoutEnum.Price]:                 {component: DynamicPriceComponent,                      type: 'readonly'},
    [WidgetLayoutEnum.ProgressBar]:           {component: DynamicProgressBarComponent,                type: 'readonly'},
    [WidgetLayoutEnum.SectionHeader]:         {component: DynamicSectionHeaderComponent,              type: 'readonly'},
    [WidgetLayoutEnum.Soon]:                  {component: DynamicSoonComponent,                       type: 'readonly'},
    [WidgetLayoutEnum.Space]:                 {component: DynamicSpaceComponent,                      type: 'readonly'},
    [WidgetLayoutEnum.Table]:                 {component: DynamicTableComponent,                      type: 'readonly'},
    [WidgetLayoutEnum.Tabs]:                  {component: DynamicTabsComponent,                       type: 'readonly'},
    [WidgetLayoutEnum.Text]:                  {component: DynamicTextComponent,                       type: 'readonly'},
    [WidgetLayoutEnum.Tiles]:                 {component: DynamicTilesComponent,                      type: 'input'},
    [WidgetLayoutEnum.ToggleContent]:         {component: DynamicToggleContentComponent,              type: 'input'},
    [WidgetLayoutEnum.CardsSelect]:           {component: DynamicCardsSelectComponent,                type: 'input'},
    [WidgetLayoutEnum.KeyValue]:              {component: DynamicKeyValueComponent,                   type: 'readonly'},
    [WidgetLayoutEnum.NetworkVpc]:            {component: NetworkVpcComponent,                        type: 'readonly'},
    [WidgetLayoutEnum.NetworkSubnet]:         {component: NetworkSubnetComponent,                     type: 'readonly'},
    [WidgetLayoutEnum.NetworkSecurityGroup]:  {component: NetworkSecurityGroupComponent,              type: 'readonly'},
    [WidgetLayoutEnum.NetworkElasticIp]:      {component: NetworkElasticIpComponent,                  type: 'readonly'},
    [WidgetLayoutEnum.ColumnText]:            {component: DynamicTextOnColumnsComponent,              type: 'readonly'},
    [WidgetLayoutEnum.PasswordLabel]:         {component: DynamicPasswordLabelComponent,              type: 'input'},
    [WidgetLayoutEnum.WidgetsOnColumns]:      {component: WidgetsOnColumnsComponent,                  type: 'readonly'},
    [WidgetLayoutEnum.AccordionTreeGraph]:    {component: DynamicAccordionTreeGraphComponent,         type: 'readonly'},
    [WidgetLayoutEnum.Chart]:                 {component: DynamicChartComponent,                      type: 'readonly'},
    [WidgetLayoutEnum.WidgetMatrix]:          {component: DynamicWidgetMatrixComponent,               type: 'readonly'},
  };