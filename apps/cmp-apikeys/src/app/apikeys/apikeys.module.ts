import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';
import {SharedModule} from '../../shared/shared.module';
import {ComponentsUiModule} from '../components/components-ui.module';
import {CoreModule} from '../core/core.module';
import {APP_ROUTES} from './apikeys.routes';

@NgModule({
  imports: [
    CommonModule,
    CoreModule,
    RouterModule.forChild(APP_ROUTES),
    ComponentsUiModule,
    SharedLibModule,
    TranslocoModule
  ],
  exports: [SharedModule]
})
export class ApikeysModule {}
