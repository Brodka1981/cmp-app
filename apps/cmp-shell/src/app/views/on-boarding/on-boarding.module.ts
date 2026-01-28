
import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';


const ROUTE = [
  {path: '', loadComponent: () => import('@/apps/cmp-shell/src/app/views/on-boarding/on-boarding.component').then(m => m.OnBoardingComponent)},
  {path: 'detail', loadComponent: () => import('./on-boarding-detail/on-boarding-detail.component').then(m => m.OnBoardingDetailComponent)}
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    TranslocoModule,
    SharedLibModule,
    RouterModule.forChild(ROUTE)
  ]
})
export class OnBoardingModule {}
