import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule, Routes} from '@angular/router';
import {ModalModule} from 'ngx-bootstrap/modal';
import {SharedModule} from '../../../../shared/shared.module';

import {ModalService} from 'shared-lib';

import {FolderComponent} from './folder.component';

const routes: Routes = [
  {
    path: '',
    component: FolderComponent
  }
];

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
    FormsModule,
    ModalModule.forRoot(),
    ReactiveFormsModule,
    CommonModule,
    SharedModule,
    RouterModule.forChild(routes),
    FolderComponent
],
    providers: [ModalService]
})
export default class FolderModule {}
