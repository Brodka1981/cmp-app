import {WidgetHostDirective} from '@/apps/cmp-dashboard/src/app/core/directive/widget-host/widget-host.directive';
import {SharedModule} from '@/apps/cmp-dashboard/src/shared/shared.module';
import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {RouterModule, Routes} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {ModalService, SharedLibModule} from 'shared-lib';
import {ComponentsUiModule} from '../../components/components-ui.module';
import {HomeHeaderComponent} from './home-header/home-header.component';
import {ResidualPortfolioComponent} from './home-widgets/residual-portfolio/residual-portfolio.component';
import {HomeComponent} from './home.component';
import {SectionScriptComponent} from './home-widgets/section-script/section-script.component';
import {ServicesComponent} from './home-widgets/services/services.component';
import {ConfigServicesComponent} from './home-widgets/config-services/config-services.component';
import {AccountComponent} from './home-widgets/account/account.component';
import {SupportComponent} from './home-widgets/support/support.component';
import {FeaturedServicesComponent} from './home-widgets/featured-services/featured-services.component';
import {SectionConsipComponent} from './home-widgets/section-consip/section-consip.component';

const routes: Routes = [{path: '', component: HomeComponent}];

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild(routes),
    TranslocoModule,
    ComponentsUiModule,
    SharedLibModule,
    AngularSvgIconModule.forRoot(),
    SortableModule,
    FormsModule,
    HomeComponent,
    HomeHeaderComponent,
    WidgetHostDirective,
    ResidualPortfolioComponent,
    SectionScriptComponent,
    ServicesComponent,
    ConfigServicesComponent,
    AccountComponent,
    SupportComponent,
    FeaturedServicesComponent,
    SectionConsipComponent
  ],
  providers: [ModalService],
  exports: [SharedModule, WidgetHostDirective]
})
export class HomeModule {}
