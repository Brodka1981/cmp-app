import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ResourceDetailContainerComponent} from './resource-detail-container.component';
import {ResourceDetailCardComponent} from './resource-detail-card/resource-detail-card.component';
import {SharedModule} from '@/apps/cmp-auditing/src/shared/shared.module';
import {RouterModule, Routes} from '@angular/router';

const routes: Routes = [
  {path: '', component: ResourceDetailContainerComponent}
];

@NgModule({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [CommonModule, SharedModule, RouterModule.forChild(routes), ResourceDetailContainerComponent, ResourceDetailCardComponent]
})
export class ResourceDetailContainerModule {}
