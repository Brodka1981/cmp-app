import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {PopoverModule} from '@coreui/angular';
import {TranslocoModule} from '@ngneat/transloco';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {BsDropdownModule} from 'ngx-bootstrap/dropdown';
import {ModalModule} from 'ngx-bootstrap/modal';
import {SortableModule} from 'ngx-bootstrap/sortable';
import {SharedLibModule} from 'shared-lib';
import {CoreModule} from '../core/core.module';

@NgModule({
  declarations: [],
  imports: [
    ModalModule,
    SortableModule,
    BsDropdownModule,
    CommonModule,
    TranslocoModule,
    SharedLibModule,
    CoreModule,
    NgxDatatableModule,
    PopoverModule
  ]
})
export class ComponentsUiModule {}
