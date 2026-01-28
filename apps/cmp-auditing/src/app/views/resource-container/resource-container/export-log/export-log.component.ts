import {DatePipe} from '@angular/common';
import {HttpResponse} from '@angular/common/http';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectorRef,
  Component,
  ViewChild,
  inject
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {SelectionType} from '@swimlane/ngx-datatable';
import {Subscription, catchError, throwError} from 'rxjs';
import {
  ButtonComponent,
  CardComponent,
  CustomModalComponent,
  CustomModalComponent as CustomModalComponent_1,
  DropdownComponent,
  FiltersTableComponent,
  ListItem,
  PageModel,
  TableMasterComponent,
  TableService,
  ToastLevelEnum,
  ToastService,
  modalExcelColumnOptions,
  modalExcelOptions
} from 'shared-lib';
import {ExportService} from '../../../../core/services/export-service';
import {OperationService} from '../../../../core/services/operation-service/operation.service';
import {Configurations} from './model/exportConfig.type';

@Component({
  selector: 'aru-auditing-export-log',
  templateUrl: './export-log.component.html',
  styleUrls: ['./export-log.component.scss'],
  imports: [
    TranslocoModule,
    CardComponent,
    ButtonComponent,
    DropdownComponent,
    TableMasterComponent,
    CustomModalComponent_1,
    DatePipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ExportLogComponent {
  private route = inject(ActivatedRoute);
  private readonly tableService = inject(TableService);
  private readonly router = inject(Router);
  private alertsService = inject(OperationService);
  private translocoService = inject(TranslocoService);
  private cd = inject(ChangeDetectorRef);
  private toastService = inject(ToastService);
  private exportService = inject(ExportService);

  cardHeight: string = '--aru-card-min-height: 400px;';

  dropdownData = {
    sectionTitle:
      'AUDITING_FILE.AUDITING.PUSH.CONFIG_CARD.ACTIONS.ACTIONS_TITLE',
    disabled: false,
    btn: [
      {
        idIdentifier: 'edit',
        hidden: false,
        disabled: false,
        action: 'edit',
        icon: 'assets/icons/icon-edit.svg',
        label: 'AUDITING_FILE.AUDITING.PUSH.CONFIG_CARD.ACTIONS.EDIT'
      },
      {
        idIdentifier: 'delete',
        hidden: false,
        disabled: false,
        action: 'delete',
        icon: 'assets/icons/icon-delete.svg',
        label: 'AUDITING_FILE.AUDITING.PUSH.CONFIG_CARD.ACTIONS.DELETE'
      }
    ]
  };

  dataSource: any;
  routeSubscription!: Subscription;
  fileName: string = '';
  readTransloco = 'AUDITING_FILE';
  vpcList: string[] = [];

  page = new PageModel();
  pageLimitOptions = [
    {value: 8, name: 8},
    {value: 15, name: 15},
    {value: 25, name: 25},
    {value: 50, name: 50}
  ];
  sizeValueInit = 8;

  @ViewChild('CreatedAlerserviceTabletstFilterTable')
  private serviceTable!: FiltersTableComponent;

  rows: any = [];
  rowsFormatted: any;
  columns: any = [];
  columnsTemp: any = [];
  SelectionType = SelectionType;
  resetFilter = false;
  selected: any[] = [];
  filterData = {
    sorts: [],
    filters: [{}],
    search: '',
    externalPaging: false,
    externalSorting: false
  };
  filterDataForFilter = {
    sorts: [],
    filters: [{Filter: 'filter', Values: ''}],
    search: '',
    externalPaging: false,
    externalSorting: false
  };
  filtersComponent: any;
  excelDownloadOptions = modalExcelOptions;
  excelDownloadColumnsOptions = modalExcelColumnOptions;

  rowsCheckboxSelected: any;
  dataMultipleAction: any;
  tempDataMultipleAction: any;
  rowsActionSelected: any;
  rowsMultipleActionSelected: any;

  configTemplateTable: any;
  languageSubscription!: Subscription;
  currentLang: any;

  showFilter: boolean = true;
  @ViewChild('deleteConfirmModal')
  private deleteConfirmModal!: CustomModalComponent;
  label: any;
  serviceCategoryConfig: ListItem[];
  selectedRowToDelete: any[] = [];
  configTable: any;
  exportConfig: Configurations;
  tableData: any;
  exportConfigCard: any = {};
  showCard: boolean = true;
  showTable: boolean = true;
  typologyResp: any;
  categories: string[] = [];

  constructor() {
    // this.exportService.getTypologyOptions().subscribe((resp: any) => {
    //   this.typologyResp = resp.body;
    //   this.getConfig();
    // });
    this.tableData = {
      tableTemplateId: 'export-data-push',
      verb: 'get',
      service: 'deployment',
      endpoint: '/web/templates/filters?id=export-data-push&api-version=1.0'
    };
    //    this.configTable = JSON.parse(JSON.stringify(config));
    this.getConfig();
  }

  ngOnInit() {
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;
      this.fileName = this.dataSource.dataSource?.toUpperCase();
    });
  }

  getConfig() {
    if (this.exportService.vpcList) {
      this.vpcList = this.exportService.vpcList;
    }
    //this.exportService.activeServices = [];
    //   let filters = '&filter=services:eq("")';
    //   filters += '&sort=%5B%5D&limit=50&offset=0';
    //   this.exportService
    //     .getLegacyServices(filters)
    //     .subscribe((httpResponse: HttpResponse<any>) => {
    //       if (
    //         httpResponse &&
    //         httpResponse.body &&
    //         httpResponse.body.ServicesResponse &&
    //         httpResponse.body.ServicesResponse.length > 0
    //       ) {
    //         this.exportService.activeServices =
    //           this.exportService.activeServices.concat(
    //             httpResponse.body.ServicesResponse.map((el: any) => {
    //               return {
    //                 name: el.resourceName,
    //                 id: el.resourceId,
    //                 typology: el.resourceTypology
    //               };
    //             })
    //           );
    //       }
    //     });
    // } else {
    if (!this.exportService.activeServices?.length) {
      this.exportService
        .getActiveServices()
        .subscribe((httpResponse: HttpResponse<any>) => {
          if (
            httpResponse &&
            httpResponse.body &&
            httpResponse.body.length > 0
          ) {
            this.exportService.activeServices = httpResponse.body;
            this.vpcList =
              this.exportService.vpcList && this.exportService.vpcList.length
                ? this.exportService.vpcList
                : (this.exportService.vpcList =
                    this.exportService.activeServices
                      .filter(
                        (el) =>
                          el.typologyCMP == 'Virtual Private Cloud (VMware)'
                      )[0]
                      ?.services?.map((el) => {
                        return '• ' + el.name + '\n';
                      }));
          }
        });
    }

    this.exportService.getConfiguration().subscribe((config) => {
      this.exportConfigCard = config.body[0];
      if (config.body[0]) {
        this.showCard = false;
        this.showTable = this.exportConfigCard.typologies.length;
      } else {
        this.showCard = true;
        this.showTable = false;
      }
      this.cd.detectChanges();
    });
  }

  deleteConfig() {
    this.exportService
      .deleteConfiguration(this.exportConfigCard?.id)
      .pipe(
        catchError((error) => {
          this.toastService.showToast(
            this.translocoService.translate(
              'AUDITING_FILE.AUDITING.PUSH.NOTIFICATION.DELETE_EXPORT_FAILED'
            ),
            ToastLevelEnum.Danger
          );
          return throwError(error);
        })
      )
      .subscribe(() => {
        this.toastService.showToast(
          this.translocoService.translate(
            'AUDITING_FILE.AUDITING.PUSH.NOTIFICATION.DELETE_EXPORT_SUCCESS'
          ),
          ToastLevelEnum.Success
        );
        this.exportConfigCard = {};
        this.showCard = true;
        this.showTable = false;
        this.cd.detectChanges();
      });
  }

  openDeleteModal() {
    this.deleteConfirmModal.open();
  }

  handleAction(event: any) {
    if (event == 'delete') {
      this.openDeleteModal();
    } else if (event == 'edit') {
      this.router.navigate(['auditing/edit-data-export']);
    }
  }

  navigate() {
    this.router.navigate(['auditing/new-data-export']);
  }
}
