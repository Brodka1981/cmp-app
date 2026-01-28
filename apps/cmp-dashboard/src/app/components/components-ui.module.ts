import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import {TableGroupRowsCustomComponent} from './table-group-rows-custom/table-group-rows-custom.component';
import {FormsModule} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';

@NgModule({
    exports: [TableGroupRowsCustomComponent],
    imports: [
        CommonModule,
        TranslocoModule,
        FormsModule,
        NgxDatatableModule,
        SharedLibModule,
        TableGroupRowsCustomComponent
    ]
})
export class ComponentsUiModule {}
