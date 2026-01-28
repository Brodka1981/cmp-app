import {Overlay} from '@angular/cdk/overlay';
import {CommonModule, registerLocaleData} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import localeIt from '@angular/common/locales/it';
import {NgModule} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {ConfirmGuard, LoaderService, SharedLibModule} from 'shared-lib';
import {WhitespacePipe} from './pipe/whitespace.pipe';
import {AruInputSelectDirective} from './directives/aru-input-select.directive';
import {AruChosenDirective} from './directives/aru-chosen.directive';

registerLocaleData(localeIt, 'it');

@NgModule({
    imports: [HttpClientModule, CommonModule, SharedLibModule, TranslocoModule, WhitespacePipe, AruInputSelectDirective, AruChosenDirective],
    providers: [Overlay, LoaderService, ConfirmGuard],
    exports: [
        SharedLibModule,
        TranslocoModule,
        WhitespacePipe,
        AruInputSelectDirective,
        AruChosenDirective
    ]
})
export class SharedModule {}
