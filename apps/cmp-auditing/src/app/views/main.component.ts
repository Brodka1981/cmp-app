import {Component, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {
  AlertComponent,
  KnowledgeBaseService,
  SectionHeaderComponent
} from 'shared-lib';
import {ResourceContainerComponent} from './resource-container/resource-container/resource-container.component';

@Component({
  selector: 'aru-cmp-auditing-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
  imports: [
    TranslocoModule,
    SectionHeaderComponent,
    AlertComponent,
    ResourceContainerComponent
  ]
})
export class MainComponent {
  private kbService = inject(KnowledgeBaseService);

  creditManagementLink: string = '';
  constructor() {
    this.creditManagementLink = this.kbService.getKBLinkByID(
      'KB_LinkAuditingDefault:'
    );
  }
}
