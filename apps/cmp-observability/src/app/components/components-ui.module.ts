import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslocoModule} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {TagInputModule} from 'ngx-chips';
import {SharedModule} from '../../shared/shared.module';
import {CardGeneratorComponent} from '@/apps/cmp-observability/src/app/components/card-generator/card-generator.component';
import {AngularSvgIconModule} from 'angular-svg-icon';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    exports: [
        TranslocoModule,
        SharedModule,
        CardGeneratorComponent,
        CommonModule,
        TagInputModule,
        RxReactiveFormsModule
    ],
    imports: [AngularSvgIconModule, TranslocoModule, CommonModule, SharedModule, CardGeneratorComponent]
})
export class ComponentsUiModule {}
