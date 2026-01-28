import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';

const ROUTE = [
  {
    path: '',
    loadComponent: () =>
      import('@/apps/cmp-shell/src/app/views/chat-sdo/chat-sdo.component').then(
        (m) => m.ChatSdoComponent
      )
  }
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(ROUTE)]
})
export class ChatSdoModule {}
