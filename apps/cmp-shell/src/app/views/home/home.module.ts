import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {OnBoardingGuard} from 'shared-lib';
import {APP_ROUTES} from '../../app.routes';
@NgModule({
  declarations: [],
  imports: [CommonModule, TranslocoModule, RouterModule.forChild(APP_ROUTES)],
  exports: [],
  providers: [OnBoardingGuard]
})
export class HomeModule {}
