import {Overlay} from '@angular/cdk/overlay';
import {CommonModule, registerLocaleData} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import localeIt from '@angular/common/locales/it';
import {NgModule} from '@angular/core';
import {
  ConfirmGuard,
  LoaderService,
  ModalService,
  SharedLibModule
} from 'shared-lib';

registerLocaleData(localeIt, 'it');

@NgModule({
  declarations: [],
  imports: [HttpClientModule, CommonModule, SharedLibModule],
  providers: [Overlay, LoaderService, ConfirmGuard, ModalService],
  exports: [SharedLibModule]
})
export class SharedModule {}
