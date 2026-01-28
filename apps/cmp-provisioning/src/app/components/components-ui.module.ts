import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {TagInputModule} from 'ngx-chips';
import {SharedModule} from '../../shared/shared.module';
import {CartCustomComponent} from './cart-custom/cart-custom.component';
import {CartSummaryComponent} from './cart-custom/cart-summary/cart-summary.component';

@NgModule({
    exports: [CartCustomComponent, CartSummaryComponent, SharedModule],
    imports: [
        CommonModule,
        SharedModule,
        TranslocoModule,
        TagInputModule,
        RxReactiveFormsModule,
        CartCustomComponent, CartSummaryComponent
    ]
})
export class ComponentsUiModule {}
