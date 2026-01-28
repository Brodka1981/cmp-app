import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {ConfirmGuard, LoaderService, SharedLibModule} from 'shared-lib';

import {Overlay} from '@angular/cdk/overlay';
import {registerLocaleData} from '@angular/common';
import localeIt from '@angular/common/locales/it';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';


registerLocaleData(localeIt, 'it');

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    NgxDatatableModule,
    SharedLibModule,
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule
],
  providers: [Overlay, LoaderService, ConfirmGuard],
  exports: [
    SharedLibModule,
    TranslocoModule,
    NgxDatatableModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class SharedModule {}
