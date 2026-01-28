import {Component, Input, ViewChild, ViewEncapsulation} from '@angular/core';
import { TranslocoModule } from '@ngneat/transloco';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { NgClass } from '@angular/common';

@Component({
    selector: 'aru-dashboard-table-group-rows-custom',
    templateUrl: './table-group-rows-custom.component.html',
    styleUrls: ['./table-group-rows-custom.component.scss'],
    encapsulation: ViewEncapsulation.None,
    imports: [TranslocoModule, NgxDatatableModule, NgClass]
})
export class TableGroupRowsCustomComponent {
  @Input() rows: any;
  @Input() columns: any;
  @Input() columnsByGroup: any;
  @Input() groupRowsBy: any;
  @ViewChild('myTable') table: any;
  expanded: any = {};
  timeout: any;

  onDetailToggle(event: any) {
    //console.log('Detail Toggled', event);
  }

  toggleExpandGroup(group: any) {
    this.table.groupHeader.toggleExpandGroup(group);
  }

  getLenghtGroup(category: any) {
    const data = this.rows.filter((o: any) => o.category === category);
    return `(${data.length - 1})`;
  }

  getObjByCategory(group: any, objColumn: any) {
    if (group.name === group.category) {
      return group[objColumn.key];
    }
  }
}
