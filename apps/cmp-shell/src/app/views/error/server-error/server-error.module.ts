import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {SharedLibModule} from 'shared-lib';

import {LoginErrorComponent} from '@/apps/cmp-shell/src/app/views/error/server-error/login-error/login-error.component';

const ROUTE = [
  {
    path: '',
    loadComponent: () => import('@/apps/cmp-shell/src/app/views/error/server-error/server-error.component').then(m => m.ServerErrorComponent),
    children: [{path: 'login', component: LoginErrorComponent}]
  }
];

@NgModule({
  declarations: [LoginErrorComponent],
  imports: [
    CommonModule,
    TranslocoModule,
    SharedLibModule,
    RouterModule.forChild(ROUTE),
    AngularSvgIconModule
  ]
})
export class ServerErrorModule {}
