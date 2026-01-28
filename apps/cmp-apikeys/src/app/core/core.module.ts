import {NgModule} from '@angular/core';
import {HttpClientModule} from '@angular/common/http';
import {AngularSvgIconModule} from 'angular-svg-icon';
import {ModalService} from 'shared-lib';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TagInputModule} from 'ngx-chips';

@NgModule({
  exports: [
    HttpClientModule,
    AngularSvgIconModule,
    TagInputModule,
    FormsModule,
    ReactiveFormsModule
  ],
  imports: [
    HttpClientModule,
    AngularSvgIconModule,
    TagInputModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [ModalService]
})
export class CoreModule {}
