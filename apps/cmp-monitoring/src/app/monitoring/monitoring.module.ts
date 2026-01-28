import {MainModule} from '@/apps/cmp-monitoring/src/app/views/main/main.module';
import {NgModule} from '@angular/core';
import {ModalService} from 'shared-lib';
import {MonitoringComponent} from './monitoring.component';

@NgModule({
  declarations: [MonitoringComponent],
  imports: [MainModule],
  providers: [ModalService],
  bootstrap: [MonitoringComponent]
})
export class MonitoringModule {}
