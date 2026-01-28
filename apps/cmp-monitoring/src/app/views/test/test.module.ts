import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {ComponentsUiModule} from '../../components/components-ui.module';
import {SharedModule} from '@/apps/cmp-monitoring/src/shared/shared.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {TestComponent} from './test.component';
import {ModalTestComponent} from './modal-test.component';
import {ModalService} from 'shared-lib';

@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  declarations: [TestComponent, ModalTestComponent],
  imports: [
    SharedModule,
    CommonModule,
    TranslocoModule,
    AngularSvgIconModule,
    ReactiveFormsModule,
    RouterModule.forChild([
      {
        path: '',
        component: TestComponent
      }
    ]),
    ComponentsUiModule,
    FormsModule,
    SortableModule
  ],
  exports: [SharedModule]
})
export class TestModule {}
