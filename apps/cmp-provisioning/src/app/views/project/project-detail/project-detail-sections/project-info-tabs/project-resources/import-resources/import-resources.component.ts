import {ProjectService} from '@/apps/cmp-provisioning/src/app/core/services/project-service/project.service';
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
import {
  FormsModule,
  ReactiveFormsModule,
  UntypedFormBuilder
} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {ColumnMode, SelectionType} from '@swimlane/ngx-datatable';
import * as df from 'd-forest';
import {FilterDataTable, PageModel, SharedLibModule} from 'shared-lib';
import {WidgetHostDirective} from '../../../../../../../core/directive/widget-host/widget-host.directive';
import {
  columnsResourcesTable,
  filterResourcesTable,
  importResourcesTemplate
} from './import-resources-config';
@Component({
  selector: 'aru-import-resources',
  templateUrl: './import-resources.component.html',
  styleUrls: ['./import-resources.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [
    TranslocoModule,
    FormsModule,
    ReactiveFormsModule,
    WidgetHostDirective,
    SharedLibModule
  ]
})
export class ImportResourcesComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  private fb = inject(UntypedFormBuilder);
  private projectService = inject(ProjectService);

  @Input() projectDetail: any;
  @Input() actionData: any;
  @Output() importResource = new EventEmitter<any>();
  template: any | null = null;
  formData!: any;

  importValues!: any;
  projectSelectedDetail: any;

  projectIdSelected = '';

  rowsFormatted: Array<any> = [];
  rows: Array<object> = [];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  columns: Array<any> = [];
  columnsTemp: Array<any> = [];
  resourceList: any[] = [];
  noRecordsMessage = 'SHARED.TABLE.NO_RECORDS';

  footerHeight = 50;

  filtersComponent = filterResourcesTable;
  page = new PageModel();
  pageLimitOptions = [
    {value: 8, name: 8},
    {value: 15, name: 15},
    {value: 25, name: 25},
    {value: 50, name: 50}
  ];
  selected: any[] | undefined = [];
  filterData = new FilterDataTable();
  showTable = false;
  showAlert = false;
  alertMessage = '';
  debitModeLabel = '';

  constructor() {
    this.formData = this.fb.group({});
    this.importValues = {
      valid: false,
      projectIdTo: this.actionData,
      projectIdFrom: '',
      resources: []
    };
  }

  ngOnInit() {
    this.template = importResourcesTemplate.widget;
    const projectNode = df.findNode(
      this.template,
      (node) => node['key'] === 'project'
    ) as any;
    projectNode.exclude = {
      id: this.actionData
    };
    this.resourceList = projectNode.options ? [...projectNode.options] : [];

    const col = JSON.stringify(columnsResourcesTable);
    this.columnsTemp = JSON.parse(col);
    this.columns = JSON.parse(col);
  }

  ngAfterViewInit(): void {
    this.formData.valueChanges.subscribe((result: any) => {
      this.showTable = true;
      this.selected = [];
      this.projectIdSelected = result[1].project;
      if (this.formData) {
        this.importValues = {
          valid: false,
          projectIdTo: this.actionData,
          projectIdFrom: this.projectIdSelected,
          resources: this.selected ?? []
        };

        this.getResources({pageNumber: 0, size: 8}, this.filterData);
        this.importResource.emit(this.importValues);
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
  private getResources(pageInfo: any, filterData: any) {
    this.page.pageNumber = pageInfo.pageNumber;
    this.page.size = pageInfo.size;
    const filters = this.setQueryFilters(
      this.page.pageNumber,
      this.page.size,
      filterData
    );
    this.projectService
      .getAllDeploymentsByProjectId(this.projectIdSelected, filters)
      .subscribe((res) => {
        this.setTableRows(res);
      });
  }

  private setTableRows(resources: any) {
    this.rows = resources.body;
    const totalElements = resources.headers.get('x-elements-project')
      ? resources.headers.get('x-elements-project')
      : 50;
    this.page.totalElements = Number(totalElements);
  }

  setQueryFilters(page: number, limit: number, filterData: any) {
    const orders = JSON.stringify(filterData.sorts);
    const filters = JSON.stringify(filterData.filters);
    return `page=${page}&limit=${limit}&orders=${orders}&filters=${filters}&search=${filterData.search}`;
  }
  handlePageSize(obj: any) {
    this.page.pageNumber = 0;
    this.getResources(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handleSort(obj: any) {
    this.filterData.sorts = obj.sorts;
    this.page.pageNumber = 0;
    this.getResources(
      {pageNumber: this.page.pageNumber, size: this.page.size},
      this.filterData
    );
  }

  handlePage(obj: any) {
    this.getResources(
      {pageNumber: obj.pageNumber, size: obj.size},
      this.filterData
    );
  }

  handleSelected(obj: any) {
    this.selected = obj.selected;
    this.importValues.resources = this.selected;
    this.importValues.valid =
      this.selected && this.selected.length > 0 ? true : false;
    this.importResource.emit(this.importValues);
  }
}
