import {ActiveServices} from '@/apps/cmp-auditing/src/app/core/model/common.modesl';
import {ExportService} from '@/apps/cmp-auditing/src/app/core/services/export-service';
import {NgTemplateOutlet, SlicePipe} from '@angular/common';
import {HttpResponse} from '@angular/common/http';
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
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidatorFn,
  Validators
} from '@angular/forms';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {Subject, throwError} from 'rxjs';
import {
  AruCmpTextComponent,
  BreadcrumbItem,
  BreadcrumbService,
  ButtonComponent,
  CmpAccordionComponent,
  CmpCartComponent,
  CmpInputCheckboxComponent,
  CmpInputLookupComponent,
  CmpInputStringComponent,
  CmpLegacyService,
  CustomModalComponent,
  CustomModalComponent as CustomModalComponent_1,
  CustomValidationErrors,
  KnowledgeBaseService,
  ListItem,
  ProfileService,
  SectionHeaderComponent,
  StickybarCustomComponent,
  ToastLevelEnum,
  ToastService,
  ValidatorMessagesUtils
} from 'shared-lib';
import {ObjStorage} from '../model/obj-storage';

@Component({
  selector: 'aru-auditing-new-export',
  templateUrl: './new-export.component.html',
  styleUrls: ['./new-export.component.scss'],
  imports: [
    TranslocoModule,
    SectionHeaderComponent,
    FormsModule,
    ReactiveFormsModule,
    CmpInputCheckboxComponent,
    CmpInputLookupComponent,
    AruCmpTextComponent,
    ButtonComponent,
    CmpInputStringComponent,
    CmpAccordionComponent,
    NgTemplateOutlet,
    StickybarCustomComponent,
    CmpCartComponent,
    CustomModalComponent_1,
    SlicePipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class NewExportComponent {
  private translocoService = inject(TranslocoService);
  private breadcrumbService = inject(BreadcrumbService);
  private exportService = inject(ExportService);
  private fb = inject(FormBuilder);
  private cd = inject(ChangeDetectorRef);
  private profileService = inject(ProfileService);
  private router = inject(Router);
  private toastService = inject(ToastService);
  private legacyService = inject(CmpLegacyService);
  private kbService = inject(KnowledgeBaseService);

  confirmDismiss = new Subject<boolean>();
  changes = false;
  breadcrumbItems: BreadcrumbItem[] = [];
  exportAccordions: any[];
  @ViewChild('activity') activity: TemplateRef<any>;
  @ViewChild('destinationType') destinationType: TemplateRef<any>;
  @ViewChild('destination') destination: TemplateRef<any>;
  @ViewChild('cancelCreationModal')
  private modalComponent!: CustomModalComponent;
  activityForm!: FormGroup;
  destinationTypeForm!: FormGroup;
  destinationForm!: FormGroup;
  formEl: any;
  activityTypologyOptions: ListItem[] = [];
  servicesTypologyOptions: any = {};
  formTemplates: any[];
  activityNameSelected: string = '';
  servicesNameSelected: any = {};
  destinationTypeOption: any[];
  destinationOption: any[] = [];
  typologyResp: any[];
  user: any;
  destinationResp: ObjStorage;
  exportConfigCard: any = {};
  currentRoute: string = '';
  lastAccordionCompletd: boolean = false;
  editMode: boolean = false;
  showAll: boolean = false;
  showTypologyLabel: boolean = false;
  allServiceSelected: string[] = [];
  vpcList: string[];
  disableSendComfirm: boolean[] = [true, true, true];

  cartData: any;

  customValidator(): ValidatorFn {
    return (control: AbstractControl): CustomValidationErrors | null => {
      if (control.value) {
        if (control.value.length < 4) {
          return ValidatorMessagesUtils.minLengthName(4, false);
        }
        if (control.value.length > 24) {
          return ValidatorMessagesUtils.maxLength(24, false);
        }
        if (!/[a-zA-Z]/.test(control.value)) {
          return ValidatorMessagesUtils.atLeastOneLetter(false);
        }
        if (/^-|-$/.test(control.value)) {
          return ValidatorMessagesUtils.noStartEndCharacter('-', false);
        }
        const getMismatchedCharacterOnPattern = (
          regex: string,
          actualValue: string
        ) => {
          const pattern = regex.replace('^', '').replace('$', '');
          const characterError = [
            ...actualValue.replace(new RegExp(pattern, 'g'), '')
          ];

          return [...new Set(characterError)];
        };

        const value = control.value;
        const valid = new RegExp('^[a-zA-Z0-9-]+$', '').test(value);
        if (valid) {
          return null;
        } else {
          const characterError = getMismatchedCharacterOnPattern(
            '^[a-zA-Z0-9-]+$',
            value
          );

          const error = {
            ['patternTag']: {character: characterError}
          };
          return error;
        }
      }
      return null;
    };
  }

  constructor() {
    this.user = this.profileService.userProfile;
    this.activityForm = this.fb.group({
      exportAll: new FormControl(true, [Validators.required]),
      activityTypology: new FormControl({value: null, disabled: true}),
      activityCategory: new FormControl()
    });
    this.destinationTypeForm = this.fb.group({
      destinationType: new FormControl('', [Validators.required])
    });
    this.destinationForm = this.fb.group({
      destination: new FormControl('', [Validators.required]),
      url: new FormControl(),
      username: new FormControl(),
      password: new FormControl(null, {
        validators: [Validators.required],
        updateOn: 'blur'
      }),
      label: new FormControl(null, {
        validators: [this.customValidator()],
        updateOn: 'blur'
      })
    });
    this.activityForm
      .get('activityTypology')
      ?.valueChanges.subscribe((value) => {
        this.checkTypologyLabel(value);
      });

    this.currentRoute = this.router.url;
    if (this.currentRoute.includes('edit-data-export')) {
      this.editMode = true;
    }

    if (
      this.exportService.activeServices &&
      this.exportService.activeServices.length
    ) {
      this.setService();
    } else {
      this.exportService
        .getActiveServices()
        .subscribe((httpResponse: HttpResponse<any>) => {
          if (
            httpResponse &&
            httpResponse.body &&
            httpResponse.body.length > 0
          ) {
            this.exportService.activeServices = httpResponse.body;
            if (
              this.exportService.activeServices.some(
                (el) => el.typologyCMP == 'Virtual Private Cloud (VMware)'
              )
            ) {
              this.vpcList =
                this.exportService.vpcList && this.exportService.vpcList.length
                  ? this.exportService.vpcList
                  : (this.exportService.vpcList =
                      this.exportService.activeServices
                        .filter(
                          (el) =>
                            el.typologyCMP == 'Virtual Private Cloud (VMware)'
                        )[0]
                        .services?.map((el) => {
                          return '• ' + el.name + '\n';
                        }));
            }
            this.setService();
          }
          this.cd.detectChanges();
        });
    }
    this.breadcrumbItems = [
      {
        label: this.translocoService.translate(`AUDITING_FILE.AUDITING.TITLE`),
        url: '/auditing',
        queryParams: {},
        active: false
      },
      {
        label: this.translocoService.translate(
          this.editMode
            ? `AUDITING_FILE.AUDITING.PUSH.EDIT_TITLE`
            : `AUDITING_FILE.AUDITING.PUSH.TITLE`
        ),
        url: '',
        queryParams: {},
        active: true
      }
    ];

    this.breadcrumbService.setBreadcrumb(this.breadcrumbItems);

    this.destinationTypeOption = [
      {
        id: 'objectStorage',
        spacing: 'md',
        direction: 'vertical',
        symbol: 'storage',
        checked: false,
        title: this.translocoService.translate(
          'AUDITING_FILE.AUDITING.PUSH.FORM.DESTINATION_ACTIVITY.STORAGE_CARD'
        ),
        disabled: false,
        type: 'radio',
        description: '',
        symbolKind: 'outline',
        symbolSize: 'lg',
        tagSkin: '',
        tagText: ''
      }
    ];

    this.cartData = {
      addons: [],
      total: 0,
      monthlyTotal: 0,
      pricing: 'Hour',
      currency: this.user?.currency || 'EUR'
    };
  }

  get enableSubmit(): boolean {
    if (this.editMode) {
      return !this.disableSendComfirm.some((el) => el);
    }
    if (
      this.lastAccordionCompletd &&
      this.activityForm.valid &&
      this.destinationForm.valid &&
      this.destinationTypeForm.valid
    ) {
      return true;
    }
    return false;
  }

  ngOnInit() {
    this.exportAccordions = [
      {
        title: this.translocoService.translate(
          `AUDITING_FILE.AUDITING.PUSH.FORM.ACTIVITY.TITLE`
        ),
        text: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.INFO.TEXT`
        ),
        isOpen: true,
        disabled: false,
        completed: this.editMode ? true : false,
        formTemplate: this.activity,
        formName: 'activityForm'
      },
      {
        title: this.translocoService.translate(
          `AUDITING_FILE.AUDITING.PUSH.FORM.DESTINATION_ACTIVITY.TITLE`
        ),
        text: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.SERVICE.TEXT`
        ),
        isOpen: false,
        disabled: true,
        completed: this.editMode ? true : false,
        formTemplate: this.destinationType,
        formName: 'destinationTypeForm'
      },
      {
        title: this.translocoService.translate(
          `AUDITING_FILE.AUDITING.PUSH.FORM.DESTINATION.TITLE`
        ),
        text: this.translocoService.translate(
          `OBSERVABILITY_FILE.ALERTS.ACCORDIONS.CONFIGURATION.TEXT`
        ),
        isOpen: false,
        disabled: true,
        completed: false,
        formTemplate: this.destination,
        formName: 'destinationForm'
      }
    ];

    /* this.destinationTypeForm
      .get('destinationType')
      ?.setValue(this.destinationTypeOption[0].id); */

    this.activityForm.valueChanges.subscribe(() => {
      this.changes = this.activityForm.dirty;
    });
  }

  ngOnDestroy() {
    this.breadcrumbService.setBreadcrumb([]);
  }

  ngAfterViewInit() {
    this.formTemplates = [
      this.activity,
      this.destinationType,
      this.destination
    ];

    this.exportAccordions.forEach((accordion, index) => {
      accordion.formTemplate = this.formTemplates[index];
    });
    if (this.editMode) {
      this.disableSendComfirm = [false, false, true];
      this.activityForm.valueChanges.subscribe((val) => {
        this.exportAccordions[0].completed = false;
      });

      this.destinationForm.valueChanges.subscribe((val) => {
        this.exportAccordions[2].completed = false;
        // if (val.password) {
        //   this.disableSendComfirm[2] = false;
        // } else {
        //   this.disableSendComfirm[2] = true;
        // }
      });
      this.destinationTypeForm.valueChanges.subscribe((val) => {
        this.exportAccordions[1].completed = false;
        //this.disableSendComfirm[1] = false;
      });
    }
    this.cd.detectChanges();

    // document.getElementsByTagName('aru-input-card-group')
    //document.querySelector('#destinationCard')?.shadowRoot?.querySelector('aru-input-card')?.setAttribute('style', 'width:auto!important');
  }

  setService(refresh = false) {
    let typCMPList = this.exportService.activeServices.map(
      (item: any) => item.typologyCMP
    );
    this.activityTypologyOptions = [];
    this.allServiceSelected = [];
    if (this.exportService.vpcList && this.exportService.vpcList.length) {
      this.vpcList = this.exportService.vpcList;
    } else {
      this.vpcList = this.exportService.vpcList =
        this.exportService.activeServices
          .filter((el) => el.typologyCMP == 'Virtual Private Cloud (VMware)')
          ?.map((el) => {
            return '• ' + el.name + '\n';
          });
    }
    typCMPList.forEach((item: string, index: number) => {
      if (!this.activityTypologyOptions.find((el) => el.value == item)) {
        this.activityForm.addControl(item, new FormControl());

        let typCMPTarget: ActiveServices =
          this.exportService.activeServices.filter(
            (elem: any) => elem.typologyCMP == item
          )[0];
        if (typCMPTarget) {
          let servicesTarget: any[] = [];
          typCMPTarget.services.forEach((el: any) => {
            servicesTarget.push({label: el.name, value: el.id});
          });
          if (
            servicesTarget.length == 1 ||
            typCMPTarget.typologyCMP == 'Virtual Private Cloud (VMware)'
          ) {
            this.servicesNameSelected[item] = servicesTarget
              .map((obj) => obj.label)
              .toString();
          } else {
            this.servicesNameSelected[item] = this.translocoService.translate(
              'AUDITING_FILE.AUDITING.PUSH.ALL'
            ); // tmp2.map((obj) => obj.label).toString()
          }

          if (servicesTarget && servicesTarget.length)
            this.activityForm.get(item)?.setValidators(Validators.required);
          this.servicesTypologyOptions[item] = servicesTarget;
          this.servicesTypologyOptions[item].sort((a: any, b: any) =>
            a.label > b.label ? 1 : b.label > a.label ? -1 : 0
          );
          this.activityForm
            .get(item)
            ?.setValue(servicesTarget.map((obj) => obj.value));
        }
        this.activityTypologyOptions.push({
          label: this.translocoService.translate(
            'AUDITING_FILE.AUDITING.PUSH.FORM.VALUES.' +
              this.setLabelValue(item)
          ),
          value: item
        });
        this.allServiceSelected.push(item);
        //              this.cd.detectChanges;
      }
    });
    this.activityTypologyOptions.sort((a, b) => a.label.localeCompare(b.label));
    this.activityForm
      .get('activityTypology')
      ?.setValue(this.allServiceSelected);
    this.activityNameSelected = this.translocoService.translate(
      'AUDITING_FILE.AUDITING.PUSH.CONFIG_CARD.ALL_ACTIVITY'
    );
    this.showAll = true;
    let shadowRoot: any = document.getElementsByTagName('aru-input-lookup');
    if (shadowRoot.length) {
      for (let i = 0; i < shadowRoot.length; i++) {
        let tmp = shadowRoot[i].shadowRoot
          .querySelector('aru-input-search')
          .shadowRoot.querySelector('input');
        if (tmp) {
          tmp.readOnly = true;
        }
      }
    }
    if (!refresh) this.getStorages();

    // this.activityForm
    //   .get('activityTypology')
    //   ?.setValue(this.allServiceSelected);
    //      this.cd.detectChanges;
  }

  getConfig() {
    this.exportService.getConfiguration().subscribe((config) => {
      this.exportConfigCard = config.body[0];
      if (config.body[0]) {
        this.exportConfigCard?.typologies.forEach((item: any) => {
          item.name = this.exportService.activeServices.find(
            (el) => el.typology == item.name
          )?.typologyCMP;
          if (
            !this.activityTypologyOptions
              .map((el: ListItem) => (el.value as string).toUpperCase())
              .includes(item.name.toUpperCase())
          ) {
            this.exportConfigCard?.typologies.splice(
              this.exportConfigCard?.typologies.indexOf(item),
              1
            );
          }
        });
        this.activityForm
          .get('exportAll')
          ?.setValue(this.exportConfigCard?.typologies.length == 0);
        this.activityForm
          .get('activityTypology')
          ?.setValue(
            this.exportConfigCard?.typologies.length == 0
              ? this.allServiceSelected
              : this.exportConfigCard?.typologies.map((item: any) => item.name)
          );
        this.exportConfigCard?.typologies.forEach(
          (item: any) =>
            this.activityForm
              .get(item.name)
              ?.setValue(
                item.resourceId && item.resourceId.length
                  ? item.resourceId
                  : this.servicesTypologyOptions[item.name].map(
                      (item: any) => item.value
                    )
              )
        );
        this.destinationTypeForm
          .get('destinationType')
          ?.setValue(this.destinationTypeOption[0].id);
        if (this.exportConfigCard?.storage?.name) {
          this.destinationTypeOption.find(
            (el) => (el.id = 'objectStorage')
          ).checked = true;
          this.cd.detectChanges();
        }
        this.destinationTypeOption = structuredClone(
          this.destinationTypeOption
        );
        this.destinationOption.forEach((item) => {
          item.checked = item.title == this.exportConfigCard.storage?.name;
          this.cd.detectChanges();
        });
        this.destinationOption = structuredClone(this.destinationOption);
        this.destinationForm
          .get('destination')
          ?.setValue(this.exportConfigCard?.storage?.name);
        this.destinationForm
          .get('url')
          ?.setValue(this.exportConfigCard?.storage?.url);
        this.destinationForm
          .get('username')
          ?.setValue(this.exportConfigCard?.storage?.username);
        this.destinationForm
          .get('label')
          ?.setValue(this.exportConfigCard?.exportLabel);

        this.activityForm.valueChanges.subscribe(() => {
          this.changes = this.activityForm.dirty;
        });
      }
      this.cd.detectChanges();
    });
  }

  getStorages(refresh = false) {
    this.destinationOption = [];
    this.exportService.getStorages().subscribe((storages) => {
      this.destinationResp = storages.body;
      this.destinationResp?.cloudStorageAccounts.forEach((item) => {
        this.destinationOption.push({
          id: item.cloudStorageAccountID,
          spacing: 'xl',
          direction: 'vertical',
          symbol: 'storage',
          checked: false,
          title: item.username,
          disabled: false,
          type: 'radio',
          description: item.region,
          symbolKind: 'outline',
          symbolSize: 'lg',
          tagSkin: 'accent',
          tagText: item.planDescriptions.find(
            (item) => item.language == this.translocoService.getActiveLang()
          )?.description
        });
      });
      this.cd.detectChanges();

      if (!refresh) {
        this.getConfig();
      }
    });
  }

  newObjStorage() {
    this.legacyService.goToLegacy(
      'https://admin.services.cloud.it/Storage/Manage/Account/AccountList.aspx'
    );
  }

  onAccordionClick(index: number) {
    this.exportAccordions.forEach((item, i) => {
      if (i != index) {
        item.isOpen = false;
      } else {
        item.isOpen = true;
      }
    });
    this.cd.detectChanges();
  }

  getModifyDisabled(form: FormGroup, index: number) {
    if (form.invalid || !form.dirty) {
      return true;
    } else {
      return false;
    }
  }

  handleClickSubmitEvent(index: number, form: FormGroup) {
    form.markAsPristine();
    if (index == 0) {
      this.changes = true;
    }
    if (index < this.exportAccordions.length - 1) {
      this.formEl = {...this.formEl, ...form.value};
      this.exportAccordions[index].isOpen = false;
      this.exportAccordions[index + 1].disabled = false;
      this.exportAccordions[index + 1].isOpen = true;
      this.exportAccordions[index].completed = true;
      this.disableSendComfirm[index] = false;
    } else {
      this.exportAccordions[index].isOpen = false;
      this.disableSendComfirm[index] = false;
      this.exportAccordions[index].completed = true;
      this.lastAccordionCompletd = true;
    }
  }

  confirmEditEvent(index: number, form: FormGroup) {
    this.handleClickSubmitEvent(index, form);
    this.disableSendComfirm[index] = false;
  }

  cancelEditEvent(index: number, form: FormGroup) {
    form.reset();
    this.setService();
    this.exportAccordions[index].isOpen = false;
    this.disableSendComfirm[index] = false;
  }

  changeExportAll(event: any) {
    if (event) {
      if (this.activityForm.get('activityTypology')) {
        this.activityForm.get('activityTypology')?.disable();
      }
    } else {
      this.activityForm.get('activityTypology')?.enable();
      this.activityForm
        .get('activityTypology')
        ?.setValidators(Validators.required);
      /* this.activityForm
        .get('activityTypology')
        ?.setValue(this.allServiceSelected); */
    }
    // this.activityForm
    //   .get('activityTypology')
    //   ?.setValue(this.allServiceSelected);
    this.setService(true);
    this.activityForm.get('activityTypology')?.updateValueAndValidity();
    this.cd.detectChanges();
  }

  changeActivityTypology(event: any) {
    if (!event) {
      this.activityForm
        .get('activityTypology')
        ?.setValidators(Validators.required);
    } else {
      if (event && event.length != this.activityTypologyOptions.length) {
        let key = this.activityTypologyOptions.map(
          (item) => item.value as string
        );
        let diff = key.filter((x) => !event.includes(x));
        diff.forEach((x) => {
          let formControl = this.activityForm.get(x);
          if (formControl) this.activityForm.removeControl(x);
        });
      }
      this.activityForm.get('activityTypology')?.clearValidators();
      let tmp: any[] = [];
      // let activityDes = this.activityTypologyOptions.filter(
      //   (item: ListItem) => !event.includes(item.value)
      // );
      // activityDes.forEach((activityDeselected: ListItem) => {
      //   delete this.servicesTypologyOptions[activityDeselected.label];
      // });

      event.forEach((item: any) => {
        tmp.push(
          this.exportService.activeServices?.find(
            (elem) => elem.typologyCMP == item
          )?.typology
        );
      });
      tmp.forEach((el) => {
        let nameFormControl = this.exportService.activeServices.find(
          (item: any) => item.typology == el
        )?.typologyCMP;
        if (nameFormControl) {
          if (!this.activityForm.get(nameFormControl)) {
            this.activityForm.addControl(nameFormControl, new FormControl());
            this.activityForm
              .get(nameFormControl)
              ?.setValue(
                this.servicesTypologyOptions[nameFormControl].map(
                  (el: any) => el.value
                )
              );
          }
        }
      });
      this.activityForm.get('activityCategory')?.setValue(tmp);
    }
    if (
      event &&
      event.length == this.activityTypologyOptions.length &&
      this.activityTypologyOptions.length > 1
    ) {
      this.activityNameSelected = this.translocoService.translate(
        'AUDITING_FILE.AUDITING.PUSH.CONFIG_CARD.ALL_ACTIVITY'
      );
    } else if (event) {
      this.activityNameSelected = event.toString();
    }
    this.activityForm.get('activityTypology')?.updateValueAndValidity();
  }

  changeServicesTypology(event: any, item: string, index: number) {
    let tmpID: any[] = [];
    let tmpName: any[] = [];
    let tmp = Array.isArray(event) ? event : event.split(',');
    tmp.forEach((el: any) => {
      let find = this.servicesTypologyOptions[item].find(
        (elem: ListItem) => elem.value == el
      );
      if (find) {
        tmpID.push(find.value);
        tmpName.push(find.label);
      }
    });
    if (!Array.isArray(event)) {
      event = event.split(',');
    }
    if (
      event &&
      event.length == this.servicesTypologyOptions[item].length &&
      this.servicesTypologyOptions[item].length > 1 &&
      item != 'Virtual Private Cloud (VMware)'
    ) {
      this.servicesNameSelected[item] = this.translocoService.translate(
        'AUDITING_FILE.AUDITING.PUSH.ALL'
      );
    } else if (event) {
      this.servicesNameSelected[item] = tmpName.toString();
    }
  }

  destinationTypeValue(event: any) {
    this.destinationTypeForm
      .get('destinationType')
      ?.setValue(event?.detail?.value?.id);
    this.destinationTypeForm.get('destinationType')?.markAsDirty();
  }

  destinationValue(event: any) {
    this.destinationForm
      .get('destination')
      ?.setValue(event?.detail?.value?.title);
    this.destinationForm
      .get('url')
      ?.setValue(
        's3://' + event?.detail?.value?.title + ':****@region.arubacloud.com'
      );
    this.destinationForm.get('username')?.setValue(event?.detail?.value?.title);
  }

  openConfirmCancelModal() {
    return this.modalComponent.open();
  }

  dismissCallbackCancel() {
    this.confirmDismiss.next(true);
    this.changes = false;
  }

  closeCallbackCancel() {
    this.confirmDismiss.next(false);
    this.modalComponent.close();
  }

  mapResourceTypology(value: string) {
    return this.exportService.activeServices.find(
      (item) => item.typologyCMP == value
    )?.typology;
  }

  cartConfirm() {
    let tmp: any[] = [];
    let postObj: any = {};
    if (this.activityForm.get('exportAll')?.value == false) {
      let notAllResources: boolean = this.activityForm
        .get('activityTypology')
        ?.value.some(
          (item: string) =>
            (Array.isArray(this.activityForm.get(item)?.value)
              ? this.activityForm.get(item)?.value.length
              : this.activityForm.get(item)?.value.split(',').length) !=
            this.servicesTypologyOptions[item].length
        );
      if (!notAllResources) {
        this.activityForm
          .get('activityTypology')
          ?.value.forEach((item: any) => {
            tmp.push({
              '==': [
                {
                  var: 'properties.cloud.resourceTypology'
                },
                this.mapResourceTypology(item)
              ]
            });
          });
      } else {
        this.activityForm
          .get('activityTypology')
          ?.value.forEach((item: any) => {
            let tmpResourceName: any[] = [];
            if (
              (Array.isArray(this.activityForm.get(item)?.value)
                ? this.activityForm.get(item)?.value.length
                : this.activityForm.get(item)?.value.split(',').length) ==
              this.servicesTypologyOptions[item].length
            ) {
              if (item == 'Virtual Private Cloud (VMware)') {
                let tmpResourceObj: any[] = [];
                let tmp = this.activityForm.get(item)?.value;
                if (tmp && !Array.isArray(tmp)) tmp = tmp.split(',');
                tmp.forEach((elem: any) => {
                  tmpResourceObj.push({
                    resourceId: elem,
                    resourceName: this.servicesTypologyOptions[item].find(
                      (obj: any) => obj.value == elem
                    ).label
                  });
                });

                tmp.push({
                  typologyId: this.mapResourceTypology(item),
                  resources: tmpResourceObj
                });
              } else
                tmp.push({
                  typologyId: this.mapResourceTypology(item),
                  resources: []
                });
            } else {
              if (
                !this.activityForm.get(item)?.value ||
                !this.activityForm.get(item)?.value.length
              ) {
                tmp.push({
                  typologyId: this.mapResourceTypology(item),
                  resources: []
                });
                // tmp.push({
                //   '==': [
                //     {
                //       var: 'properties.cloud.resourceTypology'
                //     },
                //     this.mapResourceTypology(item)
                //   ]
                // });
              } else {
                let tmpResourceObj: any[] = [];
                this.activityForm.get(item)?.value.forEach((elem: any) => {
                  tmpResourceObj.push({
                    resourceId: elem,
                    resourceName: this.servicesTypologyOptions[item].find(
                      (obj: any) => obj.value == elem
                    ).label
                  });
                });

                tmp.push({
                  typologyId: this.mapResourceTypology(item),
                  resources: tmpResourceObj
                });
                // tmp.push({
                //   and: [
                //     {
                //       '==': [
                //         {var: 'properties.cloud.resourceTypology'},
                //         this.mapResourceTypology(item)
                //       ]
                //     },
                //     {
                //       in: [
                //         {var: 'properties.cloud.resourceId'},
                //         this.activityForm.get(item)?.value
                //       ]
                //     }
                //     // {
                //     //   in: [
                //     //     {var: 'properties.cloud.resourceName'},
                //     //     tmpResourceName
                //     //   ]
                //     // }
                //   ]
                // });
              }
            }
          });
      }
      //        });
      // } else {
      //   postObj = {
      //     query: '*',
      //     destination: {
      //       url: this.destinationForm
      //         .get('url')
      //         ?.value.replace('****', this.destinationForm.get('password')?.value)
      //     },
      //     exportLabel: this.destinationForm.get('label')?.value
      //   };
    }
    postObj.destination = this.destinationForm
      .get('url')
      ?.value.replace('****', this.destinationForm.get('password')?.value);
    postObj.exportLabel = this.destinationForm.get('label')?.value || null;
    postObj.typologies = tmp || [];

    this.changes = false;
    if (this.editMode) {
      this.exportService
        .editConfiguration(postObj, this.exportConfigCard?.id)
        .subscribe({
          next: (response) => {
            this.router.navigate(['auditing']);
            this.toastService.showToast(
              this.translocoService.translate(
                'AUDITING_FILE.AUDITING.PUSH.NOTIFICATION.EDIT_EXPORT_SUCCESS'
              ),
              ToastLevelEnum.Success,
              this.translocoService.translate(
                'AUDITING_FILE.AUDITING.PUSH.NOTIFICATION.GHOST_BUTTON'
              ),
              `/#/auditing`
            );
          },
          error: (error: any) => {
            this.router.navigate(['auditing']);
            this.toastService.showToast(
              this.translocoService.translate(
                'AUDITING_FILE.AUDITING.PUSH.NOTIFICATION.EDIT_EXPORT_FAILED'
              ),
              ToastLevelEnum.Danger,
              this.translocoService.translate(
                'AUDITING_FILE.AUDITING.PUSH.NOTIFICATION.GHOST_BUTTON'
              ),
              `/#/auditing`
            );
            return throwError(() => error);
            console.error(error);
          }
        });
    } else {
      this.exportService.setConfiguration(postObj).subscribe({
        next: (response) => {
          this.router.navigate(['auditing']);
          this.toastService.showToast(
            this.translocoService.translate(
              'AUDITING_FILE.AUDITING.PUSH.NOTIFICATION.CREATE_EXPORT_SUCCESS'
            ),
            ToastLevelEnum.Success,
            this.translocoService.translate(
              'AUDITING_FILE.AUDITING.PUSH.NOTIFICATION.GHOST_BUTTON'
            ),
            `/#/auditing`
          );
        },
        error: (error: any) => {
          this.router.navigate(['auditing']);
          this.toastService.showToast(
            this.translocoService.translate(
              'AUDITING_FILE.AUDITING.PUSH.NOTIFICATION.CREATE_EXPORT_FAILED'
            ),
            ToastLevelEnum.Danger,
            this.translocoService.translate(
              'AUDITING_FILE.AUDITING.PUSH.NOTIFICATION.GHOST_BUTTON'
            ),
            `/#/auditing`
          );
          return throwError(() => error);
          console.error(error);
        }
      });
    }
  }

  getAccordionSummary(item: any) {
    let string = '';
    switch (item) {
      case 0: {
        if (
          this.activityForm.get('exportAll')?.value ||
          this.activityForm.get('activityTypology')?.value.length ==
            this.activityTypologyOptions.length
        ) {
          string = this.translocoService.translate(
            'AUDITING_FILE.AUDITING.PUSH.CONFIG_CARD.ALL_ACTIVITY'
          );
        } else {
          string = this.activityForm.get('activityTypology')?.value;
        }
        break;
      }
      case 1: {
        string = this.destinationTypeOption?.find(
          (item) =>
            item.id == this.destinationTypeForm?.get('destinationType')?.value
        )?.title;
        break;
      }
      case 2: {
        string = this.destinationOption?.find(
          (item) => item.title == this.destinationForm.get('destination')?.value
        )?.title;
        break;
      }
    }
    return string;
  }

  setLabelValue(value: string) {
    if (value) {
      value = (value as string).replace(/\s/g, '_');
      return value.toUpperCase();
    }
    return '';
  }

  showSelectChoice(value: string) {
    let tmp = this.exportService.activeServices.find(
      (item) => item.typologyCMP == value
    );
    if (tmp && tmp.services && tmp.services.length) {
      return true;
    }
    return false;
  }

  checkTypologyLabel(value: any) {
    this.showTypologyLabel = false;
    if (value && value.length) {
      value.some((item: any) => {
        let tmp = this.exportService.activeServices.find(
          (el) => el.typologyCMP == item
        );
        if (tmp && tmp.services && tmp.services.length) {
          this.showTypologyLabel = true;
        }
      });
    }
  }

  cartCancel() {
    this.router.navigate(['auditing']);
    // if (this.changes) {
    //   this.openConfirmCancelModal()
    // }
  }

  navigateToKB() {
    window.open(this.kbService.getKBLinkByID('KB_exportLogAudit'), '_blank');
  }
}
