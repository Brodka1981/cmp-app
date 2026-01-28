import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';

import {Error404Component} from './error-404.component';

const ERROR_404_ROUTE = [
  {path: '', component: Error404Component},
  {path: '**', component: Error404Component}
];

@NgModule({
  declarations: [Error404Component],
  imports: [CommonModule, RouterModule.forChild(ERROR_404_ROUTE)]
})
export class Error404Module {}
