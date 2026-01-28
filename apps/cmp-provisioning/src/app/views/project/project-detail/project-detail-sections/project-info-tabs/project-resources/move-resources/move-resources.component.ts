import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewEncapsulation,
  inject
} from '@angular/core';
import { UntypedFormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import * as df from 'd-forest';
import {moveResourcesTemplate} from './move-resources-config';
import { TranslocoModule } from '@ngneat/transloco';
import { WidgetHostDirective } from '../../../../../../../core/directive/widget-host/widget-host.directive';
@Component({
    selector: 'aru-move-resources',
    templateUrl: './move-resources.component.html',
    styleUrls: ['./move-resources.component.scss'],
    encapsulation: ViewEncapsulation.None,
    imports: [TranslocoModule, FormsModule, ReactiveFormsModule, WidgetHostDirective]
})
export class MoveResourcesComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  private fb = inject(UntypedFormBuilder);

  @Input() projectDetail: any;
  @Input() actionData: any;
  @Output() moveResource = new EventEmitter<any>();
  template: any | null = null;
  formData!: any;
  projectSelectedDetail: any;
  resourceList: any[] = [];
  rowsSelected: any[] = [];
  showAlert = false;
  alertMessage = '';
  debitModeLabel = '';

  constructor() {
    this.formData = this.fb.group({});
  }

  ngOnInit() {
    this.template = moveResourcesTemplate.widget;
    this.rowsSelected = [];
    if (this.actionData?.selected) {
      for (const row of this.actionData.selected) {
        this.rowsSelected.push(row.name);
      }
    } else {
      this.rowsSelected.push(this.actionData.name);
    }
    this.template[0].list = this.rowsSelected;
    const projectNode = df.findNode(
      this.template,
      (node) => node['key'] === 'project'
    ) as any;
    projectNode.exclude = {
      id: this.projectDetail.id
    };
    this.resourceList = projectNode.options ? [...projectNode.options] : [];
  }

  ngAfterViewInit(): void {
    this.formData.valueChanges.subscribe((result: any) => {
      if (this.formData) {
        const projecId = df.findNode(
          this.formData.value,
          (node) => node['project']
        ) as any;
        const editForm = {
          valid: this.formData.valid,
          projectId: projecId?.project,
          resourceId:
            this.actionData.id ||
            this.actionData.selected.map((obj: any) => obj.id)
        };
        this.moveResource.emit(editForm);
      }
    });
  }

  ngOnDestroy() {
    this.template[2].elements[0].input.options = this.resourceList;
  }

  verifyDebitMode(data: any) {
    this.projectSelectedDetail = data;
    if (this.projectSelectedDetail.debitMode !== this.projectDetail.debitMode) {
      this.showAlert = true;
    } else {
      this.showAlert = false;
    }
  }
}
