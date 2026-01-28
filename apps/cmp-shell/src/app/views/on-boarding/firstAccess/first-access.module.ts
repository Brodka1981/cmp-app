import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {SharedLibModule} from 'shared-lib';

const ROUTE = [
  {
    path: '',
    loadComponent: () =>
      import('./first-access.component').then((m) => m.FirstAccessComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('../creating-profile/creating-profile.component').then(
            (m) => m.CreatingProfileComponent
          )
      }
      // {
      //   path: 'detail',
      //   loadComponent: () =>
      //     import(
      //       '@/apps/cmp-shell/src/app/views/on-boarding/on-boarding-detail/on-boarding-detail.component'
      //     ).then((m) => m.OnBoardingDetailComponent)
      // }
    ]
  }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    TranslocoModule,
    SharedLibModule,
    RouterModule.forChild(ROUTE),
    AngularSvgIconModule
  ]
})
export class FirstAccessModule {}
