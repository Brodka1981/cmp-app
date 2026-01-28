import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {ModalService, SharedLibModule} from 'shared-lib';
import {ObservabilityComponent} from './observability.component';
import {ObservabilityListModule} from '../views/observability-list/observability-list.module';
import {ObservabilityModule1} from '../views/observability/observability.module';

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [ObservabilityListModule, ObservabilityModule1, ObservabilityComponent],
    providers: [ModalService]
})
export class ObservabilityModule {}
