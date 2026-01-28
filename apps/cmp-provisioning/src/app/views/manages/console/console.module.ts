import {CommonModule} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule, Routes} from '@angular/router';
import {ModalModule} from 'ngx-bootstrap/modal';
import {SharedModule} from '../../../../shared/shared.module';


import {ConsoleComponent} from './console.component';

const routes: Routes = [{path: '', component: ConsoleComponent}];

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
    FormsModule,
    ModalModule.forRoot(),
    ReactiveFormsModule,
    CommonModule,
    SharedModule,
    RouterModule.forChild(routes),
    ConsoleComponent
]
})
export class ConsoleModule {}
