import {NgTemplateOutlet, SlicePipe} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectorRef,
  Component,
  TemplateRef,
  ViewChild,
  inject
} from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidatorFn,
  Validators
} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {RxReactiveFormsModule} from '@rxweb/reactive-form-validators';
import {Subject, Subscription, catchError, tap, throwError} from 'rxjs';
import {
  ArrayValidators,
  BreadcrumbItem,
  BreadcrumbService,
  ButtonComponent,
  CmpAccordionComponent,
  CmpInputCheckboxComponent,
  CmpInputIntComponent,
  CmpInputLookupComponent,
  CmpInputStringComponent,
  CmpInputTagComponent,
  CmpLegacyService,
  CmpSelectBoxComponent,
  CustomModalComponent,
  CustomModalComponent as CustomModalComponent_1,
  CustomValidationErrors,
  KnowledgeBaseService,
  ListItem,
  SectionHeaderComponent,
  StickybarCustomComponent,
  StringValidators,
  ToastLevelEnum,
  ToastService,
  TranslocoObjectPipe
} from 'shared-lib';
import {
  AlertKey,
  AlertResponse,
  Nodepool,
  Vm
} from '../../../models/alert.model';

import {
  CPUmetricConfigsAlerts,
  ClusterOptions,
  DISKmetricConfigsAlerts,
  MEMORYmetricConfigsAlerts,
  NETWORKmetricConfigsAlerts,
  ResourceOption,
  RuleOption,
  TimeOptions,
  resourceMetric,
  typologyOptions
} from '../../../models/const/const';

import {
  Datasource,
  ResourceName,
  ServiceCategory
} from '../../../models/observability.enum';

import {HttpResponse} from '@angular/common/http';
import {AlertService} from '../../../core/services/alerts.service';
import {BreadcrumbPath} from '../../observability/breadcrumb.model';
import {SectionName} from '../../observability/resource-container/manage-resources/model/model';
import {VpnAlertServiceStepComponent} from './vpn-alert-service-step/vpn-alert-service-step.component';
@Component({
  selector: 'aru-observability-new-alert',
  templateUrl: './new-alert.component.html',
  styleUrls: ['./new-alert.component.scss'],
  imports: [
    VpnAlertServiceStepComponent,
    TranslocoModule,
    SectionHeaderComponent,
    FormsModule,
    RxReactiveFormsModule,
    ReactiveFormsModule,
    CmpInputStringComponent,
    CmpInputTagComponent,
    ButtonComponent,
    CmpSelectBoxComponent,
    CmpInputLookupComponent,
    CmpInputIntComponent,
    CmpInputCheckboxComponent,
    CmpAccordionComponent,
    NgTemplateOutlet,
    StickybarCustomComponent,
    CustomModalComponent_1,
    TranslocoObjectPipe,
    SlicePipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class NewAlertComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private breadcrumbService = inject(BreadcrumbService);
  private translocoService = inject(TranslocoService);
  private cd = inject(ChangeDetectorRef);
  private fb = inject(FormBuilder);
  private alertService = inject(AlertService);
  private toastService = inject(ToastService);
  private legacyService = inject(CmpLegacyService);
  private kbService = inject(KnowledgeBaseService);

  @ViewChild('informational') informational: TemplateRef<any>;
  @ViewChild('service') service: TemplateRef<any>;
  @ViewChild('configuration') configuration: TemplateRef<any>;
  @ViewChild('notification') notification: TemplateRef<any>;
  @ViewChild('cancelCreationModal')
  private modalComponent!: CustomModalComponent;
  @ViewChild('dependencyCreationModal')
  private dependencyCreationModal!: CustomModalComponent;

  confirmDismiss = new Subject<boolean>();
  confirmDismissDependency = new Subject<boolean>();
  changes = false;
  dataSource: any;
  routeSubscription!: Subscription;
  fileName: string = 'ALERTS';
  breadcrumbItems: BreadcrumbItem[] = [];
  alertAccordions: any[];
  creditManagementLink: any;
  informationalForm!: FormGroup;
  serviceForm!: FormGroup;
  configurationForm!: FormGroup;
  notificationForm!: FormGroup;
  formCopy: any[] = [{}, {}, {}, {}];
  formArray!: FormArray;
  formTemplates: any[];
  formEl: any;
  serviceTypologies: any;
  serviceTypologyOptions: ListItem[] = structuredClone(typologyOptions);
  durationOptions: ListItem[] = TimeOptions;
  resourceOptions: ListItem[] = structuredClone(ResourceOption);
  metricOptions: ListItem[] = [];
  ruleOptions: ListItem[] = RuleOption;
  clusterTypologyOptions: ListItem[] = ClusterOptions;
  resourceNameOptions: ListItem[];
  vdcOptions: ListItem[] = [];
  vmOptions: ListItem[] = [];
  clusterOptions: ListItem[] = [];
  nodePoolOptions: ListItem[] = [];
  nodeOptions: ListItem[] = [];
  resourceNameSelected: string = '';
  vmNameSelected: string = '';
  unit = '.ACCORDIONS.CONFIGURATION.PERCENTAGE';
  formData: any;
  resp: any;
  disableNameService: boolean = false;
  disableTypologyService: boolean = false;
  disableResourceMetric: boolean = false;
  disabledMetric: boolean = true;
  userInformations: {email: string; mobileNumber: string};
  id: string;
  enable = false;
  title: string = '';
  modalTitle: string = '';
  modalTitleDependency: string = 'ALERTS.MODAL.CREATE.TITLE_DEPENDENCY';
  showAll = false;
  alertId: string = '';
  maxValue = 99999999999999;
  edit: boolean = false;
  disableSendComfirm: boolean[] = [true, true, true, true];
  confirmOneChange: boolean[] = [false, false, false, false];
  selectedAlert: AlertResponse | null;
  modalIsOpen: boolean = false;
  vpcId: string;
  vpcName: string;

  constructor() {
    this.formArray = this.fb.array([]);
    if (this.alertService.activeServices) {
      this.resp = this.alertService.activeServices;
      this.selectedAlert = this.alertService.selectedAlert;
    } else {
      let filters =
        '&filter=services:eq("")&sort=' +
        encodeURIComponent('[]') +
        '&limit=50&offset=0';
      this.alertService
        .getAlerts(filters, this.alertService.projectId)
        .pipe(
          tap((httpResponse: HttpResponse<any>) => {
            if (httpResponse && httpResponse.body) {
              this.alertService.userInfo = {
                email: httpResponse.body.email,
                mobileNumber: httpResponse.body.mobileNumber
              };
            }
            if (
              httpResponse &&
              httpResponse.body &&
              httpResponse.body.ServicesResponse &&
              httpResponse.body.ServicesResponse.length > 0
            ) {
              this.alertService.activeServices =
                httpResponse.body.ServicesResponse;
              this.resp = this.alertService.activeServices;
              this.showAll = true;
              if (
                this.dataSource.dataSource == Datasource.Edit ||
                this.router.url.includes('edit-alert')
              ) {
                this.edit = true;
                this.cd.detectChanges();
                if (!this.alertService.selectedAlert) {
                  this.alertService
                    .getAlertByID(this.id, this.alertService.projectId)
                    .subscribe((resp) => {
                      this.alertService.selectedAlert = resp.body;
                      this.selectedAlert = resp.body;
                      this.createFormControl();
                      this.setStartOptions();
                    });
                }
              } else {
                this.setStartOptions();
              }
            } else {
              this.router.navigate(['/not-available']);
            }
            this.cd.detectChanges();
          })
        )
        .subscribe();
    }
  }

  ngOnInit() {
    this.userInformations = this.alertService.userInfo;
    if (!this.alertService.alertTypology) {
      if (this.route.snapshot.data && this.route.snapshot.data['dataSource']) {
        this.alertService.alertTypology =
          this.route.snapshot.data['dataSource'] == Datasource.Vpc
            ? ResourceName.VirtualPrivateCloud
            : this.route.snapshot.data['dataSource'];
      }
    }

    this.id = this.route.snapshot.params['idAlert'];

    this.routeSubscription = this.route.data.subscribe((data) => {
      this.dataSource = data;
    });

    if (
      this.dataSource.dataSource != Datasource.Edit &&
      !this.router.url.includes('edit-alert')
    ) {
      (this.title = 'ALERTS.NEW_ALERT'),
        (this.modalTitle = 'ALERTS.MODAL.CREATE.TITLE');
    } else {
      this.edit = true;
      this.cd.detectChanges();
      this.title = 'ALERTS.EDIT_ALERT';
      this.modalTitle = 'ALERTS.MODAL.EDIT.TITLE';
    }

    if (
      (!this.alertService.alertTypology ||
        this.alertService.alertTypology == Datasource.Alerts) &&
      this.dataSource.dataSource != Datasource.Edit
    ) {
      this.breadcrumbItems = [
        {
          label: 'OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE',
          url: '/observability/monitoring/performance',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.ALERTS.TITLE`
          ),
          url: 'observability/monitoring/performance/alerts',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.ALERTS.NEW_ALERT`
          ),
          url: '',
          queryParams: {},
          active: true
        }
      ];

      this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
    } else if (
      (!this.alertService.alertTypology ||
        this.alertService.alertTypology == Datasource.Edit) &&
      !localStorage.getItem('tmpResourceTypology') &&
      this.dataSource.dataSource == Datasource.Edit
    ) {
      this.route.paramMap.subscribe((params) => {
        this.alertId = this.id ? this.id : (params.get('idAlert') as string);
      });
      this.breadcrumbItems = [
        {
          label: 'OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE',
          url: '/observability',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.ALERTS.TITLE`
          ),
          url: 'observability/monitoring/performance/alerts',
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
          ),
          url:
            'observability/monitoring/performance/alerts/alert-details/alertId/' +
            this.alertId,
          queryParams: {},
          active: false
        },
        {
          label: this.translocoService.translate(
            `OBSERVABILITY_FILE.ALERTS.EDIT_ALERT`
          ),
          url: '',
          queryParams: {},
          active: true
        }
      ];

      this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
    } else if (this.alertService.alertTypology) {
      this.route.paramMap.subscribe((params) => {
        this.vpcId = params.get('id') as string;
        this.vpcName = params.get('name') as string;
      });
      const urlSegments = this.router.url
        .split('/')
        .filter((segment) => segment !== '');
      const currentUrl = '/' + urlSegments.join('/');

      let tmp;
      let breadcrumbItems;
      let findPath = structuredClone(
        BreadcrumbPath.find((item) => item.url == currentUrl)
      );

      if (findPath) {
        breadcrumbItems = findPath.breadcrumbItems?.map((item: any) => ({
          ...item
        }));
        tmp = breadcrumbItems.filter((item: any) => item.url == currentUrl);
        if (tmp && tmp[0]?.label && tmp[0]?.label?.includes('_NAME')) {
          tmp[0].label = this.translocoService.translate(
            'OBSERVABILITY_FILE.RESOURCE_NAME',
            {vpcName: this.vpcName}
          );
          this.breadcrumbItems = breadcrumbItems;
        } else {
          if (!currentUrl.includes('create-new-alert')) {
            findPath.breadcrumbItems.splice(
              findPath.breadcrumbItems.length - 1,
              1
            );
            findPath.breadcrumbItems[
              findPath.breadcrumbItems.length - 1
            ].active = true;
          }
          this.breadcrumbItems = findPath.breadcrumbItems;
        }

        this.cd.detectChanges();
        this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
      } else
        for (const path of BreadcrumbPath) {
          if (currentUrl.startsWith(path.url)) {
            let breadcrumbItems = path.breadcrumbItems.map((item) => ({
              ...item
            }));

            if (currentUrl.includes('create-new-alert')) {
              breadcrumbItems.splice(1, 2);
              breadcrumbItems[2].url = `observability/monitoring/performance/virtual-private-cloud/vpcid/${this.vpcId}/vpc/${this.vpcName}`;
              breadcrumbItems[2].label = this.translocoService.translate(
                'OBSERVABILITY_FILE.RESOURCE_NAME',
                {vpcName: this.vpcName}
              );
            } else if (
              currentUrl.includes('edit-alert') &&
              this.dataSource.dataSource == Datasource.Vpc
            ) {
              breadcrumbItems.splice(1, 2);
              breadcrumbItems = [
                ...breadcrumbItems.slice(0, 3),
                {
                  label: this.translocoService.translate(
                    `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
                  ),
                  url:
                    `observability/monitoring/performance/virtual-private-cloud/vpcid/${this.vpcId}/vpc/${this.vpcName}/alert-details/alertId/` +
                    this.id,
                  queryParams: {},
                  active: false
                },
                ...breadcrumbItems.slice(3)
              ];
              breadcrumbItems[4].label = breadcrumbItems[4].label.replace(
                'NEW_ALERT',
                'EDIT_ALERT'
              );
              breadcrumbItems[2].url = `observability/monitoring/performance/virtual-private-cloud/vpcid/${this.vpcId}/vpc/${this.vpcName}`;
              breadcrumbItems[2].label = this.translocoService.translate(
                'OBSERVABILITY_FILE.RESOURCE_NAME',
                {vpcName: this.vpcName}
              );
            } else {
              breadcrumbItems = breadcrumbItems.splice(0, 3);
              breadcrumbItems = [
                ...breadcrumbItems.slice(0, 2),
                {
                  label: this.translocoService.translate(
                    `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
                  ),
                  url:
                    `observability/monitoring/performance/${this.reverseMapResourceTypology(
                      this.alertService.alertTypology
                    )}/alert-details/alertId/` +
                    // 'observability/monitoring/performance/alerts/alert-details/alertId/' +
                    this.id,
                  queryParams: {},
                  active: false
                },
                ...breadcrumbItems.slice(2)
              ];
              if (this.edit)
                breadcrumbItems[3].label = breadcrumbItems[3].label.replace(
                  'NEW_ALERT',
                  'EDIT_ALERT'
                );
            }
            let tmp = breadcrumbItems.filter((item) => item.active);
            if (
              tmp &&
              tmp[0]?.label &&
              tmp[0]?.label.includes('_NAME') &&
              !currentUrl.includes('create-new-alert')
            ) {
              tmp[0].label = this.translocoService.translate(
                'OBSERVABILITY_FILE.RESOURCE_NAME',
                {vpcName: this.vpcName}
              );
            }
            this.breadcrumbItems = breadcrumbItems;

            this.cd.detectChanges();
            this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
            break;
          }
        }
      if (!this.breadcrumbItems || this.breadcrumbItems.length == 0) {
        if (this.alertService.alertTypology) {
          this.breadcrumbItems = [
            {
              label: 'OBSERVABILITY_FILE.OBSERVABILITY.CARDS_PAGE',
              url: '/observability/monitoring/performance',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.TITLE`
              ),
              url: 'observability/monitoring/performance/alerts',
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.ALERT_DETAIL_TITLE`
              ),
              url:
                'observability/monitoring/performance/alerts/alert-details/alertId/' +
                this.id,
              queryParams: {},
              active: false
            },
            {
              label: this.translocoService.translate(
                `OBSERVABILITY_FILE.ALERTS.EDIT_ALERT`
              ),
              url: '',
              queryParams: {},
              active: true
            }
          ];
          this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);
        }
      }
    }

    this.alertAccordions = [
      {
        index: 0,
        title: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.INFO.TITLE`
        ),
        text: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.INFO.TEXT`
        ),
        isOpen: true,
        disabled: false,
        completed: this.edit ? true : false,
        formTemplate: this.informational
      },
      {
        index: 1,
        title: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.TITLE`
        ),
        text: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.TEXT`
        ),
        isOpen: false,
        disabled: true,
        completed: this.edit ? true : false,
        formTemplate: this.service
      },
      {
        index: 2,
        title: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.TITLE`
        ),
        text: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.TEXT`
        ),
        isOpen: false,
        disabled: true,
        completed: this.edit ? true : false,
        formTemplate: this.configuration
      },
      {
        index: 3,
        title: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.COMUNICATION.TITLE`
        ),
        text: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.COMUNICATION.TEXT`
        ),
        link: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.COMUNICATION.LINK`
        ),
        isOpen: false,
        disabled: true,
        completed: this.edit ? true : false,
        formTemplate: this.notification
      }
    ];
    this.createFormControl();
  }

  createFormControl() {
    if (!this.informationalForm) {
      this.informationalForm = this.fb.group({
        name: new FormControl(
          this.edit ? this.selectedAlert?.request.name : '',
          {
            validators: [
              Validators.required,
              StringValidators.noStartEndChar('-'),
              StringValidators.minLengthName(4),
              StringValidators.maxLength(50),
              StringValidators.atLeastOneLowerCase(),
              StringValidators.regexValidator('^[a-z\\d-]+$')
            ],
            updateOn: 'blur'
          }
        ),
        tags: new FormControl(
          this.edit ? this.selectedAlert?.request.tags : [],
          [
            StringValidators.minLengthName(4, true),
            StringValidators.maxLengthTag(20, "dell'Alert", true),
            StringValidators.atLeastOneLetter(true),
            ArrayValidators.minLength(0),
            StringValidators.regexValidator(
              '^[A-Za-z\\d-]+$',
              true,
              'patternTag'
            )
          ]
        ),
        description: new FormControl(
          this.edit ? this.selectedAlert?.request.description : '',
          [this.customDescriptionValidator()]
        )
      });
      this.formArray.push(this.informationalForm);

      this.serviceForm = this.fb.group({
        serviceTypology: new FormControl(
          this.edit
            ? this.selectedAlert?.request.serviceTypology
            : this.dataSource.dataSource
              ? this.serviceTypologyOptions.find(
                  (item) => item.value == this.dataSource.dataSource
                )?.value
              : '',
          [Validators.required]
        ),
        serviceCategory: new FormControl(
          this.edit ? this.selectedAlert?.request.serviceCategory : ''
        ),
        clusterTypology: new FormControl(
          this.edit ? this.selectedAlert?.request?.clusterTypology : ''
        ),
        cluster: new FormControl(
          this.edit ? this.selectedAlert?.request?.cluster : ''
        ),
        clusterName: new FormControl(
          this.edit ? this.selectedAlert?.request?.clusterName : ''
        ),
        nodePool: new FormControl(
          this.edit ? this.selectedAlert?.request?.nodePool : ''
        ),
        resourceName: new FormControl(
          this.edit ? this.selectedAlert?.request.resourceName : [],
          [Validators.required]
        ),
        resourceId: new FormControl(
          this.edit
            ? this.selectedAlert?.request.resourceId
            : this.alertService.alertTypology &&
                this.alertService.alertTypology ==
                  ResourceName.VirtualPrivateCloud
              ? this.vpcId
              : [],
          [Validators.required]
        ),
        vdc: new FormControl(this.edit ? this.selectedAlert?.request.vdc : ''),
        vm: new FormControl(this.edit ? this.selectedAlert?.request.vm : [])
      });
      this.formArray.push(this.serviceForm);

      this.configurationForm = this.fb.group({
        resourceTypology: new FormControl(
          this.edit
            ? this.selectedAlert?.request.resourceTypology
            : this.resourceOptions[0].value,
          [Validators.required]
        ),
        metric: new FormControl(
          this.edit ? this.selectedAlert?.request.metric : '',
          [Validators.required]
        ),
        rule: new FormControl(
          this.edit
            ? this.selectedAlert?.request.rule
            : this.ruleOptions[0].value,
          Validators.required
        ),
        theshold: new FormControl(
          this.edit ? this.selectedAlert?.request.theshold : '',
          {
            updateOn: 'blur',
            validators: [
              Validators.required,
              Validators.min(1),
              Validators.max(100)
            ]
          }
        ),
        um: new FormControl(this.edit ? this.selectedAlert?.request.um : ''),
        duration: new FormControl(
          this.edit
            ? this.selectedAlert?.request.duration
            : this.durationOptions[0].value,
          Validators.required
        ),
        state: new FormControl(
          this.edit
            ? this.selectedAlert?.request.state == 'ACTIVE'
              ? true
              : false
            : true,
          Validators.required
        )
      });
      this.formArray.push(this.configurationForm);

      this.notificationForm = this.fb.group(
        {
          panel: new FormControl(
            this.edit ? this.selectedAlert?.request.panel : true //,
            //          Validators.requiredTrue
          ),
          email: new FormControl(
            this.edit ? this.selectedAlert?.request.email : false
          ),
          // sms: new FormControl(
          //   this.edit
          //     ? this.selectedAlert?.request.sms
          //     : false
          // ),
          emailValue: new FormControl(
            this.edit
              ? this.selectedAlert?.request.emailValue
              : this.userInformations?.email
          )
          // smsValue: new FormControl(
          //   this.edit
          //     ? this.selectedAlert?.request.smsValue
          //     : this.userInformations?.mobileNumber
          // )
        },
        {validators: [this.customPanelValidator()]}
      );
      this.formArray.push(this.notificationForm);
      if (
        this.serviceForm.get('serviceTypology')?.value &&
        this.serviceForm.get('serviceTypology')?.value == Datasource.Vpc
      ) {
        let removeNet = this.resourceOptions.find(
          (item) => item.value == 'NETWORK'
        );
        if (removeNet) {
          this.resourceOptions.splice(
            this.resourceOptions.indexOf(removeNet),
            1
          );
          this.cd.detectChanges();
        }
      }
      this.resourceNameOptions = [];
      this.translateOptions();
      this.informationalForm.valueChanges.subscribe(() => {
        this.changes = this.informationalForm.dirty;
      });
      //this.cd.detectChanges();
    }
  }

  translateOptions() {
    this.serviceTypologyOptions.forEach(
      (item) => (item.label = this.translocoService.translate(item.label))
    );
    this.durationOptions.forEach(
      (item) => (item.label = this.translocoService.translate(item.label))
    );
    this.resourceOptions.forEach(
      (item) => (item.label = this.translocoService.translate(item.label))
    );
    this.ruleOptions.forEach(
      (item) => (item.label = this.translocoService.translate(item.label))
    );
    this.clusterTypologyOptions.forEach(
      (item) => (item.label = this.translocoService.translate(item.label))
    );
  }

  updateUserData() {
    this.legacyService.goToTechnicalPanel(
      'https://admin.dc1.computing.cloud.it/Account/ContactVerification.aspx'
    );
  }

  getAccordionSummary(item: any) {
    let string = '';
    if (this.alertAccordions[item].completed)
      switch (item) {
        case 0: {
          string +=
            this.informationalForm?.get('name')?.value +
            (this.informationalForm?.get('tags')?.value &&
            this.informationalForm?.get('tags')?.value.length
              ? ' | ' +
                this.informationalForm?.get('tags')?.value.length +
                ' ' +
                this.translocoService.translate(
                  'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.INFO.FORM.ALERT_TAG'
                )
              : '') +
            (this.informationalForm?.get('description')?.value
              ? ' | ' +
                this.translocoService.translate(
                  'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.INFO.FORM.NOTES'
                )
              : '');
          break;
        }
        case 1: {
          if (this.serviceForm?.get('serviceTypology')?.value) {
            string += this.serviceTypologyOptions.find(
              (item: ListItem) =>
                item.value == this.serviceForm?.get('serviceTypology')?.value
            )?.label;
            if (
              this.serviceForm?.get('serviceTypology')?.value == 'observability'
            ) {
              // string += this.serviceForm?.get('clusterTypology')?.value
              //   ? ' | ' + this.serviceForm?.get('clusterTypology')?.value
              //   : '';
              if (
                this.serviceForm?.get('clusterTypology')?.value == 'cluster'
              ) {
                string += ' | ' + this.serviceForm?.get('resourceName')?.value;
              } else if (
                this.serviceForm?.get('clusterTypology')?.value == 'nodePool'
              ) {
                string +=
                  ' | ' +
                  this.serviceForm?.get('clusterName')?.value +
                  ' | ' +
                  this.serviceForm?.get('resourceName')?.value;
              } else if (
                this.serviceForm?.get('clusterTypology')?.value == 'node'
              ) {
                string +=
                  ' | ' +
                  this.serviceForm?.get('clusterName')?.value +
                  ' | ' +
                  this.serviceForm?.get('nodePool')?.value +
                  ' | ' +
                  this.serviceForm?.get('resourceName')?.value;
              }
            } else if (
              [Datasource.Vpc, Datasource.vpnTunnels].includes(
                this.serviceForm?.get('serviceTypology')?.value
              )
            ) {
              string +=
                (this.serviceForm?.get('resourceName')?.value &&
                this.serviceForm?.get('resourceName')?.value.length
                  ? ' | ' + this.serviceForm?.get('resourceName')?.value
                  : this.serviceForm?.get('resourceId')?.value
                    ? ' | ' +
                      this.resourceNameOptions?.find(
                        (el) =>
                          el.value == this.serviceForm?.get('resourceId')?.value
                      )?.label
                    : '') +
                (this.serviceForm?.get('vdc')?.value
                  ? ' | ' +
                    this.serviceForm?.get('vdc')?.value +
                    (this.serviceForm?.get('vm')?.value &&
                    this.serviceForm?.get('vm')?.value.length
                      ? ' | ' + this.serviceForm?.get('vm')?.value.length
                      : '')
                  : '');
            } else {
              string +=
                this.serviceForm?.get('serviceTypology')?.value +
                this.serviceForm?.get('resourceName')?.value
                  ? ' | ' + this.serviceForm?.get('resourceName')?.value.length
                  : '';
            }
          }
          break;
        }
        case 2: {
          if (this.configurationForm) {
            string +=
              this.translocoService.translate(
                'OBSERVABILITY_FILE.ALERTS.RESOURCE.' +
                  this.configurationForm.get('resourceTypology')?.value
              ) +
              (this.configurationForm.get('metric')?.value
                ? ' | ' +
                  this.translocoService.translate(
                    'OBSERVABILITY_FILE.ALERTS.METRIC.' +
                      this.configurationForm.get('metric')?.value.toUpperCase()
                  )
                : '') +
              (this.configurationForm.get('rule')?.value
                ? ' | ' +
                  this.translocoService.translate(
                    'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.' +
                      this.configurationForm.get('rule')?.value.toUpperCase()
                  )
                : '') +
              (this.configurationForm.get('theshold')?.value
                ? ' | ' +
                  this.configurationForm.get('theshold')?.value +
                  this.configurationForm.get('um')?.value
                : '') +
              (this.configurationForm.get('duration')?.value
                ? ' | ' +
                  this.translocoService.translate(
                    'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.TIME.' +
                      this.configurationForm.get('duration')?.value
                  )
                : '') +
              ' | ' +
              this.translocoService.translate(
                'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.FORM.CONFIGURATION_' +
                  (this.configurationForm.get('state')?.value == true ||
                  this.configurationForm.get('state')?.value == 'ACTIVE'
                    ? 'ACTIVE'
                    : 'INACTIVE')
              );
          }
          break;
        }
        case 3: {
          if (this.notificationForm) {
            string =
              (this.notificationForm.get('panel')?.value
                ? this.translocoService.translate(
                    'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.COMUNICATION.FORM.PANEL_TEXT'
                  )
                : '') +
              (this.notificationForm.get('email')?.value
                ? ' | ' +
                  this.translocoService.translate(
                    'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.COMUNICATION.FORM.EMAIL'
                  )
                : '') +
              (this.notificationForm.get('sms')?.value
                ? ' | ' +
                  this.translocoService.translate(
                    'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.COMUNICATION.FORM.SMS'
                  )
                : '');
          }
          break;
        }
      }
    return string;
  }

  setStartOptions() {
    if (this.edit && this.selectedAlert) {
      this.setFormValue();
    }
    if (Array.isArray(this.resp)) {
      let filteredResp: any[] = [];
      if (
        this.alertService.alertTypology &&
        this.alertService.alertTypology != Datasource.Alerts &&
        this.alertService.alertTypology != Datasource.Edit
      ) {
        filteredResp = this.resp.filter(
          (item) =>
            item.resourceTypology ===
            this.mapFilterTypologies(this.alertService.alertTypology)
        );
        if (
          this.alertService.alertTypology == ResourceName.VirtualPrivateCloud
        ) {
          filteredResp = filteredResp.filter(
            (item) => item.resourceId == this.vpcId
          );
        }
      } else {
        filteredResp = this.resp.filter(
          (item) =>
            item.resourceCategory === ServiceCategory.Computing ||
            item.resourceCategory === ServiceCategory.Container ||
            item.resourceCategory === ServiceCategory.Storage ||
            item.resourceCategory === ServiceCategory.Networking
        );
      }

      let removeTypologyList: any[] = [];

      // Check if there is at least one VPC with child resources.
      const vpcWithChilds = filteredResp.some(
        (elem) =>
          elem.resourceTypologyId === Datasource.Vpc &&
          Array.isArray(elem.resourceChilds) &&
          elem.resourceChilds.length > 0
      );

      this.serviceTypologyOptions.forEach((item: any) => {
        const isTypologyPresent = filteredResp.some(
          (elem) =>
            this.mapResourceTypology(elem.resourceTypology) === item.value
        );

        if (!isTypologyPresent) {
          if (item.value !== Datasource.vpnTunnels || !vpcWithChilds) {
            removeTypologyList.push(item.value);
          }
        }
      });

      // Remove invalid typologies.
      removeTypologyList.forEach((elem) => {
        let tmp = this.serviceTypologyOptions.find(
          (item) => item.value == elem
        );
        if (tmp) {
          this.serviceTypologyOptions.splice(
            this.serviceTypologyOptions.indexOf(tmp),
            1
          );
        }
      });

      // Add vpnTunnels if needed and not already present.
      const vpnAlreadyIncluded = this.serviceTypologyOptions.some(
        (item) => item.value === Datasource.vpnTunnels
      );
      if (vpcWithChilds && !vpnAlreadyIncluded) {
        this.serviceTypologyOptions.push({
          value: Datasource.vpnTunnels,
          label: 'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.VPNTUNNEL'
        });
      }

      this.cd.detectChanges();
      if (filteredResp.length > 0) {
        this.disableNameService = false;
        if (!this.serviceForm.get('serviceTypology')?.value) {
          this.serviceForm
            .get('serviceTypology')
            ?.setValue(this.serviceTypologyOptions[0].value);
        }
        if (this.serviceForm.get('serviceTypology')?.value == 'observability') {
          if (!this.serviceForm.get('clusterTypology')?.value) {
            this.serviceForm
              .get('clusterTypology')
              ?.setValue(this.clusterTypologyOptions[0].value);
          }
        }
        if (
          this.serviceForm.get('serviceTypology')?.value ==
          Datasource.vpnTunnels
        ) {
          this.handleDatasourceChange(Datasource.vpnTunnels);
        }
        this.serviceForm.get('serviceTypology')?.updateValueAndValidity();
        this.clusterOptions = [];
        filteredResp
          .filter(
            (elem) =>
              this.mapResourceTypology(elem.resourceTypology) == 'observability'
          )
          ?.forEach((elem) => {
            this.clusterOptions.push({
              value: elem.resourceId,
              label: elem.resourceName
            });
            elem.resourceChilds.forEach((item: any) => {
              this.nodePoolOptions.push({value: item.name, label: item.name});
              item.resourceGranChilds.forEach((obj: any) =>
                this.nodeOptions.push({value: obj.name, label: obj.name})
              );
            });
          });
        this.clusterOptions.sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        this.nodePoolOptions.sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        this.nodeOptions.sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        this.cd.detectChanges();
        this.resourceNameOptions = filteredResp
          .filter(
            (elem) =>
              this.mapResourceTypology(elem.resourceTypology) ==
              this.serviceForm.get('serviceTypology')?.value
          )
          .map((item) => ({value: item.resourceId, label: item.resourceName}))
          .sort((a: any, b: any) =>
            a.label > b.label ? 1 : a.label < b.label ? -1 : 0
          );
        this.setResourceTypology(
          this.configurationForm.get('resourceTypology')?.value,
          true
        );
        this.changeresourceName(
          this.serviceForm.get('resourceId')?.value,
          !this.edit
        );
        this.serviceForm
          .get('serviceCategory')
          ?.setValue(
            this.serviceForm.get('serviceTypology')?.value ==
              Datasource.Observability
              ? ServiceCategory.Container
              : this.serviceForm.get('serviceTypology')?.value ==
                  Datasource.vpnTunnels
                ? ServiceCategory.Networking
                : ServiceCategory.Computing
          );
        if (this.serviceForm.get('serviceTypology')?.value == Datasource.Vpc) {
          let resp = this.resp.filter(
            (item: any) =>
              this.mapResourceTypology(item.resourceTypology) == Datasource.Vpc
          );
          this.setVPCChoice(resp, true);
        }
        if (this.edit) {
          if (this.serviceForm.get('clusterTypology')?.value) {
            this.serviceForm
              .get('cluster')
              ?.setValue(this.selectedAlert?.request?.cluster);
            this.serviceForm
              .get('clusterName')
              ?.setValue(this.selectedAlert?.request?.clusterName);
            this.serviceForm
              .get('nodePool')
              ?.setValue(this.selectedAlert?.request?.nodePool);
          }
          this.serviceForm
            .get('resourceName')
            ?.setValue(this.selectedAlert?.request.resourceName);
          this.serviceForm
            .get('resourceId')
            ?.setValue(this.selectedAlert?.request.resourceId);
          this.cd.detectChanges();
        }
        this.cd.detectChanges();
      }
      this.cd.detectChanges();
    }
    if (this.dataSource.dataSource == Datasource.Alerts) {
      this.disableTypologyService = false;
      this.cd.detectChanges();
    } else {
      setTimeout(() => {
        this.disableTypologyService = true;
        this.cd.detectChanges();
      }, 500);
      if (this.edit) {
        this.disableResourceMetric = true;
      } else {
        this.disableResourceMetric = false;
      }
      this.cd.detectChanges();
    }
  }

  setFormValue() {
    this.informationalForm
      .get('name')
      ?.setValue(this.edit ? this.selectedAlert?.request.name : '');
    this.informationalForm
      .get('tags')
      ?.setValue(this.edit ? this.selectedAlert?.request.tags : []);
    this.informationalForm
      .get('description')
      ?.setValue(this.edit ? this.selectedAlert?.request.description : '');
    this.serviceForm
      .get('serviceTypology')
      ?.setValue(
        this.edit
          ? this.selectedAlert?.request.serviceTypology
          : this.dataSource.dataSource
            ? this.serviceTypologyOptions.find(
                (item) => item.value == this.dataSource.dataSource
              )?.value
            : ''
      );
    this.serviceForm
      .get('serviceCategory')
      ?.setValue(this.edit ? this.selectedAlert?.request.serviceCategory : '');
    this.serviceForm
      .get('clusterTypology')
      ?.setValue(this.edit ? this.selectedAlert?.request?.clusterTypology : '');
    this.serviceForm
      .get('cluster')
      ?.setValue(this.edit ? this.selectedAlert?.request?.cluster : '');
    this.serviceForm
      .get('clusterName')
      ?.setValue(this.edit ? this.selectedAlert?.request?.clusterName : '');
    this.serviceForm
      .get('nodePool')
      ?.setValue(this.edit ? this.selectedAlert?.request?.nodePool : '');
    this.serviceForm
      .get('resourceName')
      ?.setValue(this.edit ? this.selectedAlert?.request.resourceName : []);
    this.serviceForm
      .get('resourceId')
      ?.setValue(this.edit ? this.selectedAlert?.request.resourceId : []);

    this.serviceForm
      .get('vdc')
      ?.setValue(this.edit ? this.selectedAlert?.request.vdc : '');
    setTimeout(() => {
      this.serviceForm
        .get('vm')
        ?.setValue(this.edit ? this.selectedAlert?.request.vm : []);
    }, 100);

    this.configurationForm
      .get('resourceTypology')
      ?.setValue(
        this.edit
          ? this.selectedAlert?.request.resourceTypology
          : this.resourceOptions[0].value
      );
    this.configurationForm
      .get('metric')
      ?.setValue(this.edit ? this.selectedAlert?.request.metric : '');
    this.configurationForm
      .get('rule')
      ?.setValue(
        this.edit ? this.selectedAlert?.request.rule : this.ruleOptions[0].value
      );
    this.configurationForm
      .get('theshold')
      ?.setValue(this.edit ? this.selectedAlert?.request.theshold : '');
    this.configurationForm
      .get('um')
      ?.setValue(this.edit ? this.selectedAlert?.request.um : '');
    this.configurationForm
      .get('duration')
      ?.setValue(
        this.edit
          ? this.selectedAlert?.request.duration
          : this.durationOptions[0].value
      );
    this.configurationForm
      .get('state')
      ?.setValue(
        this.edit
          ? this.selectedAlert?.request.state == 'ACTIVE'
            ? true
            : false
          : true
      );

    this.notificationForm
      .get('panel')
      ?.setValue(this.edit ? this.selectedAlert?.request.panel : true);

    if (this.edit) {
      this.informationalForm.valueChanges.subscribe((val) => {
        if (!this.disableSendComfirm[0]) this.confirmOneChange[0] = true;
        this.disableSendComfirm[0] = true;
      });
      this.serviceForm.valueChanges.subscribe((val) => {
        if (!this.disableSendComfirm[1]) this.confirmOneChange[1] = true;
        this.disableSendComfirm[1] = true;
      });
      this.configurationForm.valueChanges.subscribe((val) => {
        if (!this.disableSendComfirm[2]) this.confirmOneChange[2] = true;
        this.disableSendComfirm[2] = true;
      });
      this.notificationForm.valueChanges.subscribe((val) => {
        if (!this.disableSendComfirm[3]) this.confirmOneChange[3] = true;
        this.disableSendComfirm[3] = true;
      });
    }
  }

  mapResourceTypology(resourceTypology: any) {
    return resourceTypology == ResourceName.ClusterKubernetes
      ? Datasource.Observability
      : resourceTypology == ResourceName.VirtualPrivateCloud
        ? Datasource.Vpc
        : resourceTypology == ResourceName.CloudPROVMware
          ? Datasource.Cloud
          : resourceTypology == ResourceName.CloudServer
            ? Datasource.Computing
            : resourceTypology == ResourceName.Volume
              ? Datasource.Volume
              : resourceTypology == ResourceName.vpnTunnel
                ? Datasource.vpnTunnels
                : '';
  }

  mapFilterTypologies(resourceTypology: string) {
    switch (resourceTypology) {
      case Datasource.Vpc:
        return ResourceName.VirtualPrivateCloud;
        break;
      case Datasource.Cloud:
        return ResourceName.CloudPROVMware;
        break;
      case Datasource.Computing:
        return ResourceName.CloudServer;
        break;
      case Datasource.Observability:
        return ResourceName.ClusterKubernetes;
        break;
      case Datasource.vpnTunnels:
        return ResourceName.vpnTunnel;
        break;
      default:
        return resourceTypology;
    }
  }

  reverseMapResourceTypology(typology: string) {
    let tmpType = '';
    switch (typology) {
      case Datasource.Observability:
        tmpType = 'container';
        break;
      case Datasource.Vpc:
        tmpType = 'virtual-private-cloud';
        break;
      case Datasource.Cloud:
        tmpType = 'cloud-pro/cloud-pro';
        break;
      case Datasource.Computing:
        tmpType = 'computing';
        break;
    }
    if (!tmpType) {
      const urlSegments = this.router.url
        .split('/')
        .filter((segment) => segment !== '');
      const currentUrl = '/' + urlSegments.join('/');
      if (currentUrl.includes(Datasource.Vpc)) {
        tmpType = 'virtual-private-cloud';
      } else if (currentUrl.includes(Datasource.Cloud)) {
        tmpType = 'cloud-pro/cloud-pro';
      } else if (currentUrl.includes(Datasource.Computing)) {
        tmpType = 'computing';
      } else if (currentUrl.includes(Datasource.Observability)) {
        tmpType = 'container';
      }
    }
    return tmpType;
  }

  ngAfterViewInit() {
    if (this.resp) {
      setTimeout(() => {
        this.showAll = true;
        this.setStartOptions();
      }, 10);
    }
    this.formTemplates = [
      this.informational,
      this.service,
      this.configuration,
      this.notification
    ];

    this.alertAccordions.forEach((accordion, index) => {
      accordion.formTemplate = this.formTemplates[index];
    });
  }

  confirmEditEvent(index: number, form: FormGroup) {
    this.handleClickSubmitEvent(index, form);
    form.markAsPristine();
    Object.keys(form.controls).forEach((item: string) => {
      let tmpForm = form.get(item);
      if (this.selectedAlert && this.selectedAlert.request) {
        if (item == 'vm') {
          (this.selectedAlert.request[item as AlertKey] as Vm[]) =
            tmpForm?.value;
        } else if (item == 'nodePool') {
          (this.selectedAlert.request[item as AlertKey] as Nodepool[]) =
            tmpForm?.value;
        } else if (
          item == 'tags' ||
          item == 'resourceId' ||
          item == 'resourceName'
        ) {
          (this.selectedAlert.request[item as AlertKey] as string[]) =
            tmpForm?.value as string[];
        } else {
          (this.selectedAlert.request[item as AlertKey] as string) =
            tmpForm?.value as string;
        }
      }
    });
    this.disableSendComfirm[index] = false;
  }

  cancelEditEvent(index: number, form: FormGroup) {
    form.reset();
    Object.keys(form.controls).forEach((item: string) => {
      let tmpForm = form.get(item);
      if (tmpForm) {
        let value = this.selectedAlert?.request[item as AlertKey];
        tmpForm.setValue(value);
      }
    });
    this.alertAccordions[index].isOpen = false;
  }

  handleClickSubmitEvent(index: number, form: FormGroup) {
    if (this.edit) {
      this.enable = true;
      this.alertAccordions[index].isOpen = false;
    } else {
      if (index < this.alertAccordions.length - 1) {
        if (index == 1) {
          if (
            this.formCopy[index] &&
            Object.keys(this.formCopy[index]).length
          ) {
            if (
              this.serviceForm.get('serviceTypology')?.value &&
              this.serviceForm.get('serviceTypology')?.value !=
                this.formCopy[index]['serviceTypology'] &&
              this.configurationForm.dirty &&
              this.alertAccordions[index + 1].completed &&
              !this.modalIsOpen
            ) {
              this.modalIsOpen = true;
              this.dependencyCreationModal.open();
            }
          }
        }
        this.formData = {...this.formData, ...form.value};
        this.alertAccordions[index].isOpen = false;
        this.alertAccordions[index].completed = true;
        this.alertAccordions[index + 1].disabled = false;
        this.alertAccordions[index + 1].isOpen = true;
      } else {
        this.formData = {...this.formData, ...form.value};
        this.alertAccordions[index].isOpen = false;
        this.alertAccordions[index].completed = true;
        this.enable = true;
      }
    }
    Object.keys(form.controls).forEach((item: string) => {
      if (Object.keys(this.formCopy[index]).length)
        this.formCopy[index][item] = form.get(item)?.value;
      else {
        this.formCopy[index][item] = form.get(item)?.value;
      }
    });
  }

  get disable() {
    if (this.edit) {
      return (
        this.disableSendComfirm.every(
          (el, i) => el == true && !this.confirmOneChange[i]
        ) ||
        this.informationalForm?.invalid ||
        this.informationalForm?.dirty ||
        this.serviceForm?.invalid ||
        this.serviceForm?.dirty ||
        this.configurationForm?.invalid ||
        this.configurationForm?.dirty ||
        this.notificationForm?.invalid ||
        this.notificationForm?.dirty
      );
    }
    return (
      (this.informationalForm?.invalid && this.informationalForm?.dirty) ||
      (this.serviceForm?.invalid && this.serviceForm?.dirty) ||
      (this.configurationForm?.invalid && this.configurationForm?.dirty) ||
      (this.notificationForm?.invalid && this.notificationForm?.dirty) ||
      !this.enable
    );
  }

  getModifyDisabledConfirm(form: FormGroup) {
    if (form.invalid || !form.dirty) {
      return true;
    } else {
      return false;
    }
  }

  getModifyDisabledCancel(form: FormGroup) {
    if (!form.dirty) {
      return true;
    } else {
      return false;
    }
  }

  emitConfirm() {
    this.configurationForm
      .get('theshold')
      ?.setValue(this.configurationForm.get('theshold')?.value.toString());
    this.configurationForm
      .get('state')
      ?.setValue(
        this.configurationForm.get('state')?.value == true
          ? 'ACTIVE'
          : 'INACTIVE'
      );
    let postObj: any = {};
    if (this.edit) {
      this.formCopy.forEach((el: any, index: any) =>
        Object.keys(el).length
          ? (postObj = {...postObj, ...el})
          : (postObj = {
              ...postObj,
              ...(this.formArray.controls[index] as FormGroup)?.getRawValue()
            })
      );
    } else {
      this.formCopy.forEach((el: any) => (postObj = {...postObj, ...el}));
    }
    postObj.state =
      postObj.state == 'ACTIVE' || postObj.state == true
        ? 'ACTIVE'
        : 'INACTIVE';
    if (!Array.isArray(postObj.resourceId))
      postObj.resourceId = [postObj.resourceId];
    if (!Array.isArray(postObj.resourceName))
      postObj.resourceName = [postObj.resourceName];
    if (!this.edit) {
      this.alertService
        .createAlerts(postObj, this.alertService.projectId)
        .pipe(
          catchError((error) => {
            this.toastService.showToast(
              this.translocoService.translate(
                'OBSERVABILITY_FILE.ALERTS.CREATED_FAIL_MESSAGE',
                {alertName: this.informationalForm.get('name')?.value}
              ),
              ToastLevelEnum.Danger
            );
            return throwError(error);
          })
        )
        .subscribe((resp: any) => {
          this.changes = false;
          this.alertService.selectedAlert = null;
          this.subscribeAlertsRedirect();
          this.toastService.showToast(
            this.translocoService.translate(
              'OBSERVABILITY_FILE.ALERTS.CREATED_MESSAGE',
              {alertName: this.informationalForm.get('name')?.value}
            ),
            ToastLevelEnum.Success
          );
        });
    } else {
      this.alertService
        .editAlerts(postObj, this.id, this.alertService.projectId)
        .pipe(
          catchError((error) => {
            this.toastService.showToast(
              this.translocoService.translate(
                'OBSERVABILITY_FILE.ALERTS.EDIT_FAIL_MESSAGE',
                {alertName: this.informationalForm.get('name')?.value}
              ),
              ToastLevelEnum.Danger
            );
            return throwError(error);
          })
        )
        .subscribe((resp) => {
          this.changes = false;
          this.subscribeAlertsRedirect();
          this.alertService.selectedAlert = null;
          this.toastService.showToast(
            this.translocoService.translate(
              'OBSERVABILITY_FILE.ALERTS.EDIT_MESSAGE',
              {alertName: this.informationalForm.get('name')?.value}
            ),
            ToastLevelEnum.Success
          );
        });
    }
  }

  emitCancel() {
    this.subscribeAlertsRedirect();
  }

  subscribeAlertsRedirect() {
    this.router.navigate([
      this.breadcrumbItems[this.breadcrumbItems.length - 2]?.url
    ]);
  }

  onAccordionClick(index: number) {
    this.formCopy.forEach((el: any, index: number) => {
      Object.keys(
        (this.formArray.controls[index] as FormGroup).controls
      ).forEach((item) => {
        if (el[item])
          this.formArray.controls[index].get(item)?.setValue(el[item]);
      });
    });
    if (this.edit) {
      let tmp = this.alertAccordions.filter((el) => el.isOpen);
      if (tmp && tmp.length && tmp[0].index != index) {
        if (this.disableSendComfirm[tmp[0].index]) {
          this.cancelEditEvent(
            tmp[0].index,
            this.formArray.get(tmp[0].index.toString()) as FormGroup
          );
        }
      }
    }
    this.alertAccordions.forEach((item, i) => {
      if (i != index) {
        item.isOpen = false;
      } else {
        item.isOpen = true;
      }
    });
    this.cd.detectChanges();
  }

  changeTypology(event: any, value = false) {
    let resp = this.resp.filter(
      (item: any) => this.mapResourceTypology(item.resourceTypology) == event
    );
    this.serviceForm
      .get('serviceCategory')
      ?.setValue(
        event == Datasource.Observability
          ? ServiceCategory.Container
          : event == Datasource.Volume
            ? ServiceCategory.Storage
            : event == Datasource.vpnTunnels
              ? ServiceCategory.Networking
              : ServiceCategory.Computing
      );

    if (event === Datasource.vpnTunnels) {
      this.handleDatasourceChange(Datasource.vpnTunnels);
    } else {
      if (resp && resp.length > 1 && event != Datasource.Vpc) {
        if (event != Datasource.Observability) {
          this.serviceForm.get('cluster')?.clearValidators();
          this.serviceForm.get('clusterTypology')?.clearValidators();
          this.serviceForm.get('nodePool')?.clearValidators();
          this.serviceForm.get('cluster')?.setValue(null);
          this.serviceForm.get('clusterTypology')?.setValue(null);
          this.serviceForm.get('nodePool')?.setValue(null);
        } else {
          this.serviceForm
            .get('clusterTypology')
            ?.setValidators([Validators.required]);
        }
        this.resourceOptions = [];
        this.resourceOptions = structuredClone(ResourceOption).sort(
          (a: any, b: any) =>
            a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        this.resourceOptions = structuredClone(ResourceOption);
        this.handleDatasourceChange(event);
        this.setResourceTypology(
          this.configurationForm.get('resourceTypology')?.value,
          true
        );
        this.translateOptions();
        this.cd.detectChanges();
        let tmp = resp.map((item: any) => {
          return {value: item.resourceId, label: item.resourceName};
        });
        this.resourceNameOptions = [];
        this.resourceNameSelected = '';
        tmp.forEach((item: any) => {
          this.resourceNameOptions.push({label: item.label, value: item.value});
        });
        this.resourceNameOptions.sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        this.resourceNameSelected = this.translocoService.translate(
          'OBSERVABILITY_FILE.' + this.fileName + '.ACCORDIONS.SERVICE.FORM.ALL'
        ); //tmp.map((item: ListItem) => item.label).toString();
        this.serviceForm
          .get('resourceName')
          ?.setValidators(Validators.required);
        this.serviceForm
          .get('resourceName')
          ?.setValue(tmp.map((item: ListItem) => item.label));
        this.serviceForm
          .get('resourceId')
          ?.setValue(tmp.map((item: ListItem) => item.value));
        if (event == Datasource.Observability && !value) {
          this.serviceForm
            .get('clusterTypology')
            ?.setValue(this.clusterTypologyOptions[0].value);
        }
        this.serviceForm.get('resourceId')?.updateValueAndValidity();
        this.serviceForm.get('vdc')?.clearValidators();
        this.serviceForm.get('vm')?.clearValidators();
        this.serviceForm.get('vdc')?.setValue('');
        this.serviceForm.get('vm')?.setValue([]);
        this.serviceForm.get('vdc')?.setErrors(null);
        this.serviceForm.get('vm')?.setErrors(null);
      } else if (resp && resp.length == 1 && event != Datasource.Vpc) {
        if (event != Datasource.Observability) {
          this.serviceForm.get('cluster')?.clearValidators();
          this.serviceForm.get('clusterTypology')?.clearValidators();
          this.serviceForm.get('nodePool')?.clearValidators();
          this.serviceForm.get('cluster')?.setValue(null);
          this.serviceForm.get('clusterTypology')?.setValue(null);
          this.serviceForm.get('nodePool')?.setValue(null);
        } else {
          this.serviceForm
            .get('clusterTypology')
            ?.setValidators([Validators.required]);
        }
        this.serviceForm.get('vdc')?.clearValidators();
        this.serviceForm.get('vm')?.clearValidators();
        this.serviceForm.get('vdc')?.setValue('');
        this.serviceForm.get('vm')?.setValue([]);
        this.serviceForm.get('vdc')?.setErrors(null);
        this.serviceForm.get('vm')?.setErrors(null);
        this.resourceOptions = structuredClone(ResourceOption).sort(
          (a: any, b: any) =>
            a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        this.handleDatasourceChange(event);
        this.setResourceTypology(
          this.configurationForm.get('resourceTypology')?.value,
          true
        );
        this.translateOptions();
        this.cd.detectChanges();
        this.resourceNameOptions = [];
        this.resourceNameSelected = '';
        this.resourceNameOptions.push({
          label: resp[0].resourceName,
          value: resp[0].resourceId
        });
        this.resourceNameSelected = resp
          .map((item: ListItem) => item.label)
          .toString();
        this.changeresourceName([resp[0].resourceId], !this.edit);
        this.cd.detectChanges();
        if (event == Datasource.Observability && !value) {
          this.serviceForm
            .get('clusterTypology')
            ?.setValue(this.clusterTypologyOptions[0].value);
        }
      } else if (resp && resp.length >= 1 && event == Datasource.Vpc) {
        this.resourceOptions = structuredClone(ResourceOption).sort(
          (a: any, b: any) =>
            a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        this.serviceForm.get('clusterTypology')?.clearValidators();
        this.serviceForm.get('clusterTypology')?.setErrors(null);
        this.serviceForm.get('clusterTypology')?.setValue(null);
        this.translateOptions();
        let removeNet = this.resourceOptions.find(
          (item) => item.value == 'NETWORK'
        );
        if (removeNet) {
          this.resourceOptions.splice(
            this.resourceOptions.indexOf(removeNet),
            1
          );
          this.resourceOptions = structuredClone(this.resourceOptions).sort(
            (a: any, b: any) =>
              a.label > b.label ? 1 : a.label < b.label ? -1 : 0
          );
          this.setResourceTypology(
            this.configurationForm.get('resourceTypology')?.value,
            true
          );
          this.translateOptions();
          this.cd.detectChanges();
        }
        this.resourceNameOptions = [];
        let tmp = resp.map((item: any) => {
          return {value: item.resourceId, label: item.resourceName};
        });
        this.resourceNameOptions = [];
        tmp.forEach((item: any) => {
          this.resourceNameOptions.push({label: item.label, value: item.value});
        });
        this.resourceNameOptions.sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        this.serviceForm.get('resourceId')?.setValue(tmp[0].value);
        this.serviceForm.get('resourceName')?.setValue(tmp[0].label);
        this.serviceForm.get('resourceId')?.updateValueAndValidity();
        this.serviceForm.get('resourceName')?.updateValueAndValidity();
        this.setVPCChoice(resp);
      }
    }
  }

  handleDatasourceChange(event: Datasource) {
    this.resourceOptions = structuredClone(ResourceOption).sort(
      (a: any, b: any) => (a.label > b.label ? 1 : a.label < b.label ? -1 : 0)
    );
    const metricResource = resourceMetric[event];
    if (metricResource) {
      this.filterMetricsResource(metricResource);
    }
  }

  private filterMetricsResource(valueToKeep: string) {
    let resourceTarget = this.resourceOptions.filter(
      (item) => item.value === valueToKeep
    );
    if (resourceTarget.length > 0) {
      this.resourceOptions = resourceTarget;
    }

    this.configurationForm
      .get('resourceTypology')
      ?.setValue(
        this.edit
          ? this.selectedAlert?.request.resourceTypology
          : this.resourceOptions[0].value
      );
  }

  changeObservabilityTypology(event: any) {
    let filteredResp = this.resp.filter(
      (item: any) => item.resourceCategory === ServiceCategory.Container
    );
    if (event == 'cluster') {
      this.serviceForm.get('cluster')?.clearValidators();
      this.serviceForm.get('nodePool')?.clearValidators();
      this.serviceForm.get('cluster')?.setErrors(null);
      this.serviceForm.get('nodePool')?.setErrors(null);
      this.changeTypology(Datasource.Observability, true);
    } else if (event == 'nodePool') {
      this.serviceForm.get('cluster')?.setValidators(Validators.required);
      this.serviceForm.get('cluster')?.setValue(this.clusterOptions[0].value);
      this.serviceForm
        .get('clusterName')
        ?.setValue(this.clusterOptions[0]?.label);
      this.changeCluster(this.clusterOptions[0]?.value);
    } else if (event == 'node') {
      this.serviceForm.get('cluster')?.setValidators(Validators.required);
      this.serviceForm.get('nodePool')?.setValidators(Validators.required);
      this.serviceForm.get('cluster')?.setValue(this.clusterOptions[0].value);
      this.serviceForm
        .get('clusterName')
        ?.setValue(this.clusterOptions[0]?.label || null);
      this.serviceForm
        .get('nodePool')
        ?.setValue(this.nodePoolOptions[0]?.value || null);
      this.changeNodePool(this.nodePoolOptions[0]?.value);
      //this.resourceNameOptions = [];
    }
    this.cd.detectChanges();
  }

  changeCluster(event: any) {
    let filteredResp = this.resp.filter(
      (item: any) => item.resourceCategory === ServiceCategory.Container
    );
    this.resourceNameOptions = [];
    let tmp = filteredResp
      .filter(
        (elem: any) =>
          this.mapResourceTypology(elem.resourceTypology) ==
          Datasource.Observability
      )
      ?.find((elem: any) => elem.resourceId == event);
    if (tmp) {
      this.serviceForm.get('clusterName')?.setValue(tmp.resourceName);
      if (tmp.resourceChilds && tmp.resourceChilds.length) {
        this.nodePoolOptions = [];
        tmp.resourceChilds.forEach((item: any) => {
          if (this.serviceForm.get('clusterTypology')?.value == 'nodePool')
            this.resourceNameOptions.push({value: item.name, label: item.name});
          else {
            this.nodePoolOptions.push({value: item.name, label: item.name});
          }
        });
        this.resourceNameOptions.sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        this.nodePoolOptions.sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
      } else {
        this.resourceNameSelected = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.NO_ITEMS'
        );
        this.serviceForm.get('resourceId')?.setValue(null);
      }
      if (this.serviceForm.get('clusterTypology')?.value == 'nodePool') {
        this.serviceForm
          .get('resourceId')
          ?.setValue(this.resourceNameOptions.map((item) => item.value));
      } else {
        this.serviceForm
          .get('nodePool')
          ?.setValue(this.nodePoolOptions[0]?.value);
      }
    }
    this.cd.detectChanges();
  }

  changeNodePool(event: any) {
    let filteredResp = this.resp.filter(
      (item: any) => item.resourceCategory === ServiceCategory.Container
    );
    this.serviceForm.get('resourceId')?.setValue(null);
    this.resourceNameOptions = [];
    this.serviceForm.get('cluster')?.setValidators(Validators.required);
    this.serviceForm.get('nodePool')?.setValidators(Validators.required);
    let tmp = filteredResp
      .filter(
        (elem: any) =>
          this.mapResourceTypology(elem.resourceTypology) ==
          Datasource.Observability
      )
      ?.find(
        (elem: any) => elem.resourceId == this.serviceForm.get('cluster')?.value
      );
    if (tmp) {
      let tmpNode = tmp.resourceChilds.find(
        (item: any) => item.name == this.serviceForm.get('nodePool')?.value
      );
      if (tmpNode) {
        tmpNode.resourceGranChilds.forEach((obj: any) =>
          this.resourceNameOptions.push({value: obj.name, label: obj.name})
        );
        this.resourceNameOptions.sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
      }
      this.serviceForm
        .get('resourceId')
        ?.setValue(this.resourceNameOptions.map((item) => item.value));
    }
    this.cd.detectChanges();
  }

  setVPCChoice(resp: any, firstTime = false) {
    let vdc = resp
      .filter(
        (item: any) =>
          item.resourceId == this.serviceForm.get('resourceId')?.value
      )
      .map((item: any) => item.resourceChilds)[0];

    if (vdc && vdc.length > 0) {
      let vdcTmp: ListItem[] = [];
      vdc.forEach((item: any) => {
        vdcTmp = [...vdcTmp, {value: item.name, label: item.name}];
      });
      this.vdcOptions = structuredClone(vdcTmp).sort((a: any, b: any) =>
        a.label > b.label ? 1 : a.label < b.label ? -1 : 0
      );
      this.serviceForm.get('vdc')?.setValue(this.vdcOptions[0].value);
      this.serviceForm.get('vdc')?.setValidators([Validators.required]);
      this.serviceForm.get('vm')?.setValidators([Validators.required]);
      let vm = vdc.map((item: any) => item.resourceGranChilds)[0];
      if (vm && vm.length > 0) {
        let vmTmp: ListItem[] = [];
        vm.forEach((item: any) => {
          vmTmp = [...vmTmp, {value: item.name, label: item.name}];
        });
        this.vmOptions = structuredClone(vmTmp).sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        if (!firstTime)
          if (vm.length > 1) {
            this.serviceForm
              .get('vm')
              ?.setValue(this.vmOptions.map((item) => item.value));
            this.vmNameSelected = this.translocoService.translate(
              'OBSERVABILITY_FILE.' +
                this.fileName +
                '.ACCORDIONS.SERVICE.FORM.ALL_F'
            );
          } else {
            this.serviceForm.get('vm')?.setValue([this.vmOptions[0].value]);
            this.vmNameSelected = this.vmOptions[0].label;
          }
        this.serviceForm.get('vdc')?.setValidators([Validators.required]);
        this.serviceForm.get('vm')?.setValidators([Validators.required]);
      }
    }
    this.serviceForm.get('vdc')?.updateValueAndValidity();
    this.serviceForm.get('vm')?.updateValueAndValidity();
    this.serviceForm.get('resourceName')?.clearValidators();
    this.serviceForm.get('resourceName')?.updateValueAndValidity();

    if (!this.configurationForm.get('resourceTypology')?.value)
      this.setResourceTypology(
        this.configurationForm.get('resourceTypology')?.value
      );

    this.disableNameService = false;
    this.serviceForm
      .get('serviceCategory')
      ?.setValue(
        this.serviceForm.get('serviceTypology')?.value == 'Cluster Kubernetes'
          ? ServiceCategory.Container
          : this.serviceForm.get('serviceTypology')?.value ==
              Datasource.vpnTunnels
            ? ServiceCategory.Networking
            : ServiceCategory.Computing
      );
    this.cd.detectChanges();
  }

  setResourceTypology(service: any, firstTime = false) {
    let typology: SectionName = Datasource.Observability;
    let tmp = this.serviceForm.get('serviceTypology')?.value;
    switch (tmp) {
      case Datasource.Observability:
        typology = Datasource.Observability;
        break;
      case Datasource.Vpc:
        typology = Datasource.Vpc;
        break;
      case Datasource.Cloud:
        typology = Datasource.Cloud;
        break;
      case Datasource.Computing:
        typology = Datasource.Computing;
        break;
      case Datasource.Volume:
        typology = Datasource.Volume;
        break;
      case Datasource.vpnTunnels:
        typology = Datasource.vpnTunnels;
        break;
    }
    switch (service) {
      case 'CPU':
        this.metricOptions = structuredClone(CPUmetricConfigsAlerts[typology]);
        break;
      case 'MEMORY':
        this.metricOptions = structuredClone(
          MEMORYmetricConfigsAlerts[typology]
        );
        break;
      case 'NETWORK':
        this.metricOptions = structuredClone(
          NETWORKmetricConfigsAlerts[typology]
        );
        break;
      case 'DISK':
        this.metricOptions = structuredClone(DISKmetricConfigsAlerts[typology]);
        break;
    }
    this.metricOptions.forEach(
      (item) => (item.label = this.translocoService.translate(item.label))
    );
    this.cd.detectChanges();
    if (
      (!firstTime || this.dataSource.dataSource != Datasource.Edit) &&
      this.metricOptions.length
    )
      this.configurationForm
        .get('metric')
        ?.setValue(this.metricOptions[0].value);
    //this.changeTheshold();
    this.cd.detectChanges();
  }

  changeResource(event: any) {
    this.setResourceTypology(event);
  }

  changeVDCresourceName(event: any) {
    let resp = this.resp.filter(
      (item: any) =>
        this.mapResourceTypology(item.resourceTypology) ==
        this.serviceForm.get('serviceTypology')?.value
    );
    let vpc = resp.filter((item: any) => item.resourceId == event);
    let vdc = vpc.map((item: any) => item.resourceChilds)[0];
    this.serviceForm.get('vdc')?.setValidators([Validators.required]);
    this.serviceForm.get('vm')?.setValidators([Validators.required]);
    if (vdc && vdc.length > 0) {
      let vdcTmp: ListItem[] = [];
      vdc.forEach((item: any) => {
        vdcTmp = [...vdcTmp, {value: item.name, label: item.name}];
      });
      this.vdcOptions = structuredClone(vdcTmp).sort((a: any, b: any) =>
        a.label > b.label ? 1 : a.label < b.label ? -1 : 0
      );
      this.cd.detectChanges();
      this.serviceForm.get('vdc')?.setValue(this.vdcOptions[0].value);
      this.serviceForm.get('resourceName')?.setValue(vpc[0].resourceName);
      let vm = vdc.map((item: any) => item.resourceGranChilds)[0];
      if (vm && vm.length > 0) {
        let vmTmp: ListItem[] = [];
        vm.forEach((item: any) => {
          vmTmp = [...vmTmp, {value: item.name, label: item.name}];
        });
        this.vmOptions = structuredClone(vmTmp).sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        if (vm.length > 1) {
          this.serviceForm
            .get('vm')
            ?.setValue(this.vmOptions.map((item) => item.value));
          this.vmNameSelected = this.translocoService.translate(
            'OBSERVABILITY_FILE.' +
              this.fileName +
              '.ACCORDIONS.SERVICE.FORM.ALL_F'
          );
        } else {
          this.serviceForm.get('vm')?.setValue([this.vmOptions[0].value]);
          this.vmNameSelected = this.vmOptions[0].label;
        }
        this.serviceForm.get('vdc')?.setValidators([Validators.required]);
        this.serviceForm.get('vm')?.setValidators([Validators.required]);
      } else {
        this.vmOptions = [];
        this.vmNameSelected = this.translocoService.translate(
          'OBSERVABILITY_FILE.' +
            this.fileName +
            '.ACCORDIONS.SERVICE.FORM.NO_VM'
        );
        this.cd.detectChanges();
      }
    } else {
      this.vdcOptions = [];
      this.vmOptions = [];
      this.serviceForm.get('vdc')?.setValue(null);
      this.serviceForm.get('vm')?.setValue(null);
      this.vmNameSelected = this.translocoService.translate(
        'OBSERVABILITY_FILE.' + this.fileName + '.ACCORDIONS.SERVICE.FORM.NO_VM'
      );
      this.cd.detectChanges();
    }
    this.serviceForm.get('vdc')?.updateValueAndValidity();
    this.serviceForm.get('vm')?.updateValueAndValidity();

    this.disableNameService = false;
    this.cd.detectChanges();
  }

  changeVDC(event: any) {
    let resp = this.resp.filter(
      (item: any) =>
        this.mapResourceTypology(item.resourceTypology) ==
        this.serviceForm.get('serviceTypology')?.value
    );
    let vdc = resp
      .filter(
        (item: any) =>
          item.resourceId == this.serviceForm.get('resourceId')?.value
      )
      .filter((item: any) =>
        item.resourceChilds.filter((item: any) => item.name == event)
      );

    if (vdc && vdc.length > 0) {
      this.serviceForm.get('vm')?.setValidators([Validators.required]);
      let vm = vdc[0].resourceChilds
        .filter((item: any) => item.name == event)
        .map((item: any) => item.resourceGranChilds);
      if (vm && vm.length > 0) {
        let vmTmp: ListItem[] = [];
        vm[0].forEach((item: any) => {
          vmTmp = [...vmTmp, {value: item.name, label: item.name}];
        });
        this.vmOptions = structuredClone(vmTmp).sort((a: any, b: any) =>
          a.label > b.label ? 1 : a.label < b.label ? -1 : 0
        );
        if (vm[0].length > 1) {
          this.serviceForm
            .get('vm')
            ?.setValue(this.vmOptions.map((item) => item.value));
          this.vmNameSelected = this.translocoService.translate(
            'OBSERVABILITY_FILE.' +
              this.fileName +
              '.ACCORDIONS.SERVICE.FORM.ALL_F'
          );
        } else {
          this.serviceForm.get('vm')?.setValue([this.vmOptions[0].value]);
          this.vmNameSelected = this.vmOptions[0].label;
        }
        this.serviceForm.get('vdc')?.setValidators([Validators.required]);
        this.serviceForm.get('vm')?.setValidators([Validators.required]);
      } else {
        this.vmOptions = [];
      }
    }
    this.serviceForm.get('vm')?.updateValueAndValidity();
    this.cd.detectChanges();
  }

  customPanelValidator() {
    return (control: FormGroup): CustomValidationErrors | null => {
      for (let key of Object.keys(control.controls)) {
        if (control.controls[key].value == true) return null;
      }
      return {requiredTrue: true};
    };
  }

  customDescriptionValidator(): ValidatorFn {
    return (control: AbstractControl): {[key: string]: any} | null => {
      let error: {
        noteMaxLength: any;
      } = {
        noteMaxLength: null
      };
      const noteMaxLength = control.value ? control.value.length > 1200 : null;
      if (noteMaxLength) {
        error.noteMaxLength = {value: control.value};
      } else {
        delete error.noteMaxLength;
      }
      return error;
    };
  }

  tagValidator(): ValidatorFn {
    return (control: AbstractControl): {[key: string]: any} | null => {
      const invalid = control.value.some(
        (item: string) =>
          !/^[a-zA-Z0-9-]*$/.test(item) ||
          item.startsWith('-') ||
          item.endsWith('-') ||
          item.length < 4 ||
          item.length > 20
      );
      return invalid ? {invalidTag: {value: control.value}} : null;
    };
  }

  changeresourceName(event: any, startOption = false) {
    if (
      this.serviceForm.get('serviceTypology')?.value &&
      this.serviceForm.get('serviceTypology')?.value != Datasource.Vpc
    ) {
      if (startOption) {
        let tmpResourceName: any[] = [];
        let tmpResourceId: any[] = [];
        this.resourceNameOptions.forEach((item: ListItem) => {
          tmpResourceName.push(item.label);
          tmpResourceId.push(item.value);
        });
        if (this.resourceNameOptions.length > 1) {
          this.resourceNameSelected = this.translocoService.translate(
            'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.ALL'
          );
        } else {
          this.resourceNameSelected = tmpResourceName.toString();
        }
        this.serviceForm.get('resourceName')?.setValue(tmpResourceName);
        this.serviceForm.get('resourceName')?.updateValueAndValidity();
        this.serviceForm.get('resourceId')?.setValue(tmpResourceId);
        this.serviceForm.get('resourceId')?.updateValueAndValidity();
        this.cd.detectChanges();
      } else if (
        event &&
        event.length == 0 &&
        this.resourceNameOptions.length == 0
      ) {
        this.serviceForm.get('resourceId')?.setValue(null);
        this.serviceForm.get('resourceName')?.setValue(null);
        this.serviceForm.get('resourceName')?.updateValueAndValidity();
        this.serviceForm.get('resourceId')?.updateValueAndValidity();
        this.resourceNameSelected = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.NO_ITEMS'
        );
      } else if (
        event &&
        event.length == this.resourceNameOptions.length &&
        this.resourceNameOptions.length > 1
      ) {
        this.resourceNameSelected = this.translocoService.translate(
          'OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.FORM.ALL'
        );
        let tmpResourceName: any[] = [];
        event.forEach((item: string[], i: number) => {
          let tmp = this.resourceNameOptions.find((elem) => elem.value == item);
          if (tmp) {
            tmpResourceName.push(tmp.label);
          }
        });
        this.serviceForm.get('resourceName')?.setValue(tmpResourceName);
      } else {
        this.resourceNameSelected = '';
        let tmpResourceName: any[] = [];
        event?.forEach((item: string[], i: number) => {
          let tmp = this.resourceNameOptions.find((elem) => elem.value == item);
          if (tmp) {
            tmpResourceName.push(tmp.label);
            this.resourceNameSelected += tmp.label;
          }
          if (i != event.length - 1) {
            this.resourceNameSelected += ', ';
          }
        });
        this.serviceForm.get('resourceName')?.setValue(tmpResourceName);

        //        if (this.resourceNameSelected.length > 0) this.resourceNameSelected.slice(0, this.resourceNameSelected.length - 3);
      }
      this.cd.detectChanges();
    }
  }

  changeVM(event: any) {
    if (event && event.length == this.vmOptions.length) {
      this.vmNameSelected = this.translocoService.translate(
        'OBSERVABILITY_FILE.' + this.fileName + '.ACCORDIONS.SERVICE.FORM.ALL_F'
      );
    } else {
      this.vmNameSelected = event?.toString();
    }
    this.serviceForm.get('resourceName')?.setValue(event);
  }

  changeTheshold() {
    if (this.configurationForm.get('theshold')?.value > this.maxValue) {
      this.configurationForm.get('theshold')?.setValue(this.maxValue);
      this.configurationForm.get('theshold')?.updateValueAndValidity();
    }
  }

  metricChange(event: any) {
    if (
      event == 'Aruba.CloudMonitoring.Memory.Percent.Average' ||
      event == 'Aruba.CloudMonitoring.CPU.Average'
    ) {
      this.configurationForm
        .get('theshold')
        ?.setValidators([
          Validators.required,
          Validators.min(1),
          Validators.max(100)
        ]);
      this.unit = '.ACCORDIONS.CONFIGURATION.PERCENTAGE';
    } else {
      switch (event) {
        case 'Aruba.CloudMonitoring.CPU.Mhz.Average':
          this.unit = '.ACCORDIONS.CONFIGURATION.MHZ';
          break;
        case 'Aruba.CloudMonitoring.Net.Incoming':
        case 'Aruba.CloudMonitoring.Net.Outgoing':
        case 'Aruba.CloudMonitoring.Net.Average':
        case 'Aruba.CloudMonitoring.Disk.Usage.Average':
        case 'Aruba.CloudMonitoring.Disk.Bytes.Read':
        case 'Aruba.CloudMonitoring.Disk.Bytes.Write':
        case 'Aruba.CloudMonitoring.Disk.Request.Read':
        case 'Aruba.CloudMonitoring.Disk.Request.Write':
          this.unit = '.ACCORDIONS.CONFIGURATION.KBS';
          break;
        case 'Aruba.CloudMonitoring.Memory.Average':
        case 'Aruba.CloudMonitoring.Memory.Size':
          this.unit = '.ACCORDIONS.CONFIGURATION.GB';
          break;
        case 'Aruba.CloudMonitoring.Disk.Latency.Average':
          this.unit = '.ACCORDIONS.CONFIGURATION.MS';
          break;
        case 'Aruba.CloudMonitoring.Net.Errors.Incoming':
        case 'Aruba.CloudMonitoring.Net.Errors.Outgoing':
          this.unit = '.ACCORDIONS.CONFIGURATION.NUM';
          break;
        default:
          this.unit = '';
          break;
      }
      this.configurationForm
        .get('theshold')
        ?.setValidators([Validators.required, Validators.min(1)]);
    }
    if (this.configurationForm.get('theshold')?.value)
      this.configurationForm.get('theshold')?.updateValueAndValidity();
  }

  openConfirmCancelModal() {
    return this.modalComponent.open();
  }

  dismissCallbackCancel() {
    this.confirmDismiss.next(true);
    this.alertService.alertTypology = '';
    this.changes = false;
  }

  closeCallbackCancel() {
    this.confirmDismiss.next(false);
    this.modalComponent.close();
  }

  closeCallbackDependencyCancel() {
    //this.resetConfigurationForm();
    this.resetServiceForm(this.formCopy[2]);
    this.confirmDismissDependency.next(false);
    this.dependencyCreationModal.close();
  }

  dismissCallbackDependencyCancel() {
    this.confirmDismissDependency.next(true);
    this.modalIsOpen = false;
    this.alertAccordions[1].isOpen = false;
    this.resetConfigurationForm();
    this.alertAccordions[2].isOpen = true;
    this.alertAccordions[2].completed = false;
  }
  resetServiceForm(value: any) {
    this.serviceForm.reset();
    setTimeout(() => {
      Object.keys(this.serviceForm.controls).forEach((item) => {
        this.serviceForm.controls[item].setValue(value[item]);
      });
      this.alertAccordions[1].isOpen = false;
      this.cd.detectChanges();
      this.modalIsOpen = false;
    }, 300);
  }

  resetConfigurationForm() {
    //this.configurationForm.reset();
    this.configurationForm.reset(
      {
        resourceTypology: this.edit
          ? this.selectedAlert?.request.resourceTypology
          : this.resourceOptions[0].value,
        metric: this.edit
          ? this.selectedAlert?.request.metric
          : this.metricOptions[0].value,
        rule: this.edit
          ? this.selectedAlert?.request.rule
          : this.ruleOptions[0].value,
        theshold: this.edit ? this.selectedAlert?.request.theshold : '',
        um: this.edit ? this.selectedAlert?.request.um : '',
        duration: this.edit
          ? this.selectedAlert?.request.duration
          : this.durationOptions[0].value,
        state: this.edit
          ? this.selectedAlert?.request.state == 'ACTIVE'
            ? true
            : false
          : true
      },
      {emitEvent: false}
    );
    this.configurationForm.updateValueAndValidity();
  }

  navigateToKB() {
    window.open(this.kbService.getKBLinkByID('KB_alertRules'), '_blank');
  }

  ngOnDestroy(): void {
    this.breadcrumbService.setBreadcrumb([]);
  }
}
