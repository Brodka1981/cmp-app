import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {ModalService} from '@coreui/angular';
import {SharedModule} from '../../shared/shared.module';
import {MainModule} from '../views/main.module';
import {AuditingComponent} from './auditing.component';

@NgModule({
  imports: [MainModule, SharedModule, CommonModule, AuditingComponent],
  providers: [ModalService]
})
export class AuditingModule {}
