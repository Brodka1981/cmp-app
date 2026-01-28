import {CommonModule} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {NgModule, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {RouterModule} from '@angular/router';
import {SharedModule} from '@coreui/angular';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {ComponentsUiModule} from '../../components/components-ui.module';
import {APP_ROUTES} from '../../observability/observability.routes';
import {ObservabilityListComponent} from './observability-list.component';
import {ObservabilityModule1} from '../observability/observability.module';

@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  declarations: [ObservabilityListComponent],
  imports: [
    SharedModule,
    CommonModule,
    TranslocoModule,
    HttpClientModule,
    AngularSvgIconModule,
    ObservabilityModule1,
    RouterModule.forChild(APP_ROUTES),
    ComponentsUiModule
  ],
  providers: [],
  bootstrap: [ObservabilityListComponent],
  exports: [SharedModule]
})
export class ObservabilityListModule {}
