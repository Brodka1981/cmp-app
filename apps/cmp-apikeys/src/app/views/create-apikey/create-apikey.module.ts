import {ComponentsUiModule} from '@/apps/cmp-apikeys/src/app/components/components-ui.module';
import {CoreModule} from '@/apps/cmp-apikeys/src/app/core/core.module';
import {ConfirmApikeyGuard} from '@/apps/cmp-apikeys/src/app/guards/confirm-apikey.guard';
import {CreateApikeyComponent} from '@/apps/cmp-apikeys/src/app/views/create-apikey/create-apikey.component';
import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {SharedModule} from '@coreui/angular';
import {TranslocoModule} from '@ngneat/transloco';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {SharedLibModule} from 'shared-lib';

const routes: Routes = [
  {
    path: '',
    component: CreateApikeyComponent,
    canDeactivate: [ConfirmApikeyGuard]
  }
];
@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CoreModule,
    SharedModule,
    CommonModule,
    TranslocoModule,
    RouterModule.forChild(routes),
    ComponentsUiModule,
    SortableModule,
    SharedLibModule,
    CreateApikeyComponent
  ],
  providers: [ConfirmApikeyGuard],
  exports: [SharedModule, CoreModule]
})
export class CreateApikeyModule {}
