import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  OnDestroy,
  OnInit,
  inject
} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import 'moment/locale/it';
import {Subscription} from 'rxjs';
import {ModalService, SharedLibModule} from 'shared-lib';
import {ApikeysService} from '../../service/apikeys-service/apikeys.service';
import {TableConfigurationService} from '../../service/table-configuration/table-configuration.service';
import {DeleteModalComponent} from '../delete-modal/delete-modal.component';
import {DisableModalComponent} from '../disable-modal/disable-modal.component';
import {EnableModalComponent} from '../enable-modal/enable-modal.component';

@Component({
  selector: 'aru-cmp-apikeys-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  providers: [ModalService],
  imports: [TranslocoModule, SharedLibModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ListComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  apikeysService = inject(ApikeysService);
  tableConfigurationService = inject(TableConfigurationService);
  private _modalService = inject(ModalService);
  private translocoService = inject(TranslocoService);

  parameters: any = [];
  opaData: any = [];
  fieldset: any = [];
  templateTable: any;
  showCreateButton: boolean = false;
  translocoSubscription!: Subscription;

  btnCreate = {
    id: 'gotocreatebtn',
    label: 'APIKEYS_FILE.APIKEYS.TABLE.EMPTY_TEMPLATE_TABLE.BUTTON.CREATE',
    skin: 'primary',
    hasBackground: true,
    kind: 'solid',
    action: 'goToCreate'
  };

  ngOnInit(): void {
    this.initData();
    this.translocoSubscription = this.translocoService.langChanges$.subscribe(
      (change) => {
        this.apikeysService.refreshTable();
      }
    );
  }

  ngOnDestroy(): void {
    if (this.translocoSubscription) {
      this.translocoSubscription.unsubscribe();
    }
  }

  handleHeaderAction(event: string) {
    if (event === 'goToCreate') {
      this.router.navigate(['/apikeys/create-apikey']);
    }
  }

  initData() {
    this.opaData = this.apikeysService.getOpaData();
    this.parameters = this.tableConfigurationService.getParameters();
    this.apikeysService.resetBoolCheck();
    this.fieldset = {
      layout: 'table',
      tableTemplateId: 'apikeys'
    };
  }

  handleSetTemplateTable(template: any) {}

  handleTableMasterMoreAction({more, row}: any) {
    switch (more?.key) {
      case 'enable':
        this.enableModal(row);
        break;
      case 'disable':
        this.disableModal(row);
        break;
      case 'delete':
        this.deleteModal(row);
        break;
      default:
        break;
    }
  }

  handleTableMasterMultipleAction({more, row}: any) {}

  handleEmptyTableActions(action: any) {
    this.router.navigate(['/apikeys/create-apikey']);
  }

  handleTableColumnActions({more, row}: any) {}

  disableModal = (row: any): void => {
    const data = {
      keyNames: [row?.name],
      keyIds: [row?.id]
    };
    this._modalService.open(DisableModalComponent, {
      data,
      callback: (result: any) => {
        //alert(result);
      }
    });
  };

  enableModal = (row: any): void => {
    const data = {
      keyNames: [row?.name],
      keyIds: [row?.id]
    };
    this._modalService.open(EnableModalComponent, {
      data,
      callback: (result: any) => {
        //alert(result);
      }
    });
  };

  deleteModal = (row: {id: string; name: string}): void => {
    const data = {
      keyNames: [row?.name],
      keyIds: [row?.id]
    };
    this._modalService.open(DeleteModalComponent, {
      data,
      callback: (result: any) => {
        //alert(result);
      }
    });
  };
  handleRow(rows: any) {
    if (!this.showCreateButton) this.showCreateButton = !!rows.length;
  }
}
