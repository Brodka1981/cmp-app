import {NgStyle, NgTemplateOutlet} from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  Input,
  OnInit,
  ViewChild
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import * as _ from 'lodash';
import {catchError, map, of} from 'rxjs';
import {LocationLimitRefactorPipe} from '../../../../../../../apps/cmp-provisioning/src/app/core/pipe/location-limit-refactor.pipe';
import {Urls} from '../../../../../../../apps/cmp-provisioning/src/app/core/services/urls';
import {ToastLevelEnum} from '../../../core/enums/toast.enum';
import {DateFormatterPipe} from '../../../core/pipe/dateFormat.pipe';
import {CmpLegacyService} from '../../../services/cmp-legacy/cmp-legacy.service';
import {HttpBaseService} from '../../../services/http-base.service';
import {ProfileService} from '../../../services/profile/profile.service';
import {ToastService} from '../../../services/toast/toast.service';
import {AlertComponent} from '../../alert/alert.component';
import {ButtonComponent} from '../../button/button.component';
import {CmpInputLookupComponent} from '../../cmp/forms/input-lookup/input-lookup.component';
import {CmpInputRadioComponent} from '../../cmp/forms/input-radio/input-radio.component';
import {CmpInputStringComponent} from '../../cmp/forms/input-string/input-string.component';
import {CmpSelectBoxComponent} from '../../cmp/forms/select-box/select-box.component';
import {SkeletonGroupComponent} from '../../cmp/skeleton-group/skeleton-group.component';
import {SkeletonComponent} from '../../cmp/skeleton/skeleton.component';
import {CustomModalComponent} from '../../custom-modal/custom-modal.component';

@Component({
  selector: 'aru-custom-folder-modal',
  imports: [
    TranslocoModule,
    CustomModalComponent,
    CmpInputLookupComponent,
    DateFormatterPipe,
    LocationLimitRefactorPipe,
    CmpInputRadioComponent,
    ReactiveFormsModule,
    AlertComponent,
    CmpInputStringComponent,
    SkeletonComponent,
    SkeletonGroupComponent,
    NgStyle,
    CmpSelectBoxComponent,
    NgTemplateOutlet,
    ButtonComponent
  ],
  templateUrl: './folderModal.component.html',
  styleUrl: './folderModal.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class FolderModalComponent implements OnInit {
  @ViewChild('customModal')
  private customModal!: CustomModalComponent;
  private translocoService = inject(TranslocoService);
  private http = inject(HttpBaseService);
  private toastService = inject(ToastService);
  private cmpLegacyService = inject(CmpLegacyService);
  private profileService = inject(ProfileService);

  @Input() readTransloco = 'PROVISIONING_FILE';
  @Input() fieldset: any;
  @Input() btnDismissCallBack?: (data: any) => any;

  data: any[] = [];
  folderList: any;
  selectedFolder: any;
  showRadioButton: boolean = false;
  showBanner: boolean = false;
  showResetSection: boolean = false;
  hasUserPermission = true;
  paragraphParams: any;
  alertButtons = [
    {
      text: this.translocoService.translate(
        'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.TABS.SERVICES_MODAL.BANNER.BTN'
      ),
      kind: 'outline',
      payload: {
        action: {url: 'https://customerarea.aruba.it/#!/cloud/cloudDetails'}
      }
    }
  ];

  payload: Payload = new Payload();
  linkableServiceResponse: LinkableServiceResponse =
    new LinkableServiceResponse();
  notSafeServiceSelected = false;
  regex: string =
    "^[a-zA-Z0-9.,;:?!@#$%^&*\\\\\\\\_~'()-/+]+$";
  validators = [
    Validators.required,
    Validators.pattern(this.regex),
    Validators.minLength(4)
  ];
  form: FormGroup = new FormGroup({
    folderName: new FormControl(null, {
      validators: this.validators,
      updateOn: 'blur'
    }),
    folderSelected: new FormControl(null)
  });

  loader = true;
  emptyFolder = false;
  actionFolderList: string;
  customErrors = {
    required: this.translocoService.translate(
      'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.INPUT.ERRORS_MESSAGE.REQUIRED'
    ),
    pattern: this.translocoService.translate(
      'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.INPUT.ERRORS_MESSAGE.PATTERN'
    ),
    minlength: this.translocoService.translate(
      'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.INPUT.ERRORS_MESSAGE.MINLENGTH',
      {minLength: 4}
    )
  };

  get showAutorechargeBanner() {
    return (
      this.linkableServiceResponse.autorechargeServicesCount > 0 &&
      !this.linkableServiceResponse.autorecharge &&
      this.linkableServiceResponse.safe &&
      this.hasUserPermission
    );
  }

  ngOnInit() {
    this.hasUserPermission = this.profileService.getCompanyFrescom();
  }

  goToLegacy(data: any): void {
    this.cmpLegacyService.goToLegacy(
      'https://customerarea.aruba.it?ReturnUrl=/cloud'
    );
  }

  resetModal() {
    this.fieldset.title = 'PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.TITLE';
    this.customModal.btnDismissLabel = this.translocoService.translate(
      'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.BTN_CONFIRM'
    );
    this.customModal.btnDismissDisabled = false;
    this.fieldset.createFolder = true;
    this.fieldset.addService = false;
    this.resetValue();
    this.getServices();
  }

  formValid() {
    if (this.fieldset?.createFolder) {
      if (
        this.form.get('folderName')?.value?.length > 0 &&
        this.payload.ids.length > 0 &&
        new RegExp(this.regex, '').test(this.form.get('folderName')?.value)
      )
        return true;
    } else if (this.fieldset?.addService) {
      return this.form.valid && !this.showBanner;
    } else {
      return this.payload.ids.length > 0;
    }
    return false;
  }

  getServices() {
    if (this.fieldset.addService) {
      this.form.get('folderName')?.clearValidators();
      this.form.get('folderSelected')?.setValidators(Validators.required);
      let url = `${Urls().FOLDER_CONFIGURATION_SERVICE.base}/list?typology=${
        this.fieldset.typologyId
      }&serviceId=${this.fieldset.serviceId}`;
      this.http.get(url, {}, false).subscribe(
        (data: {action: string; folders: any[]}) => {
          this.loader = false;
          this.folderList = [];
          this.emptyFolder = data?.folders?.length > 0;
          this.actionFolderList = data?.action;
          this.folderList =
            data.folders?.map((item: any) => {
              item.value = item.id;
              item.label = item.name;
              return item;
            }) || [];
          if (this.folderList.length == 0) this.showResetSection = true;
        },
        (err: Error) => {
          this.loader = false;
        }
      );
    } else {
      this.form.get('folderSelected')?.clearValidators();
      this.form.get('folderName')?.setValidators(this.validators);
      let url = `${Urls().FOLDER_CONFIGURATION_SERVICE.base}/linkableservices?`;
      if (this.fieldset?.folderId) {
        url += `folderId=${this.fieldset.folderId}`;
      }
      if (this.fieldset?.typologyId) {
        url += `typology=${this.fieldset?.typologyId}`;
      }
      if (this.fieldset?.serviceId) {
        url += `&serviceId=${this.fieldset?.serviceId}`;
      }

      this.http.get(url, {}, false).subscribe(
        (data: LinkableServiceResponse) => {
          this.loader = false;
          this.linkableServiceResponse = data;
          this.showRadioButton =
            (this.linkableServiceResponse.safe &&
              this.notSafeServiceSelected) ||
            false;
          this.data = this.mappingDataResponse(_.cloneDeep(data.items));
          if (
            this.fieldset.createFolder &&
            this.fieldset.serviceId &&
            this.fieldset.typologyId
          ) {
            this.setPayload(this.data);
          }
        },
        (err: Error) => {
          this.loader = false;
        }
      );
    }
  }

  mappingDataResponse(data: CategoryFolder[]) {
    return data?.map((category) => {
      category.isCollapsable = true;
      category.type = 'checkbox';
      category.text = this.translocoService.translate(
        'SHELL_FILE.' + category.name
      );
      category.children.map((typology) => {
        typology.isCollapsable = true;
        typology.text = this.translocoService.translate(
          'SHELL_FILE.' + typology.name
        );
        typology.type = 'checkbox';
        typology.children.map((service) => {
          service.isCollapsable = true;
          if (service.alreadyPresent) {
            service.disabled = true;
            service.checked = true;
          } else {
            if (
              service.id == this.fieldset.serviceId &&
              service.typology == this.fieldset.typologyId
            ) {
              service.checked = true;
            }
          }
          service.type = 'checkbox';
          service.statusService = service.status;
          service.status = null;
          service.text = this.generateHTMLForText(service);
          return service;
        });
        typology.subChoices = typology.children;
        return typology;
      });
      category.subChoices = category.children;
      return category;
    });
  }

  generateHTMLForText(service: ServiceFolder) {
    let styleStatus = this.getFolderCustomCss(service.statusService);
    let styleAutoRenew = this.getFolderCustomCss(service.autorenew);
    let statusLabel = this.translocoService.translate(
      'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.LOOKUP.STATUS'
    );
    let statusService = this.translocoService.translate(
      `SHELL_FILE.SHARED.RESOURCE.STATE.${service.statusService.toUpperCase()}`
    );
    let autoRenewLabel = this.translocoService.translate(
      'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.LOOKUP.AUTO_RECHARGE'
    );
    if (service.printAutorenew) {
      autoRenewLabel = this.translocoService.translate(
        'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.LOOKUP.AUTO_RENEW'
      );
    }
    let autoRenew = this.translocoService.translate(
      `PROVISIONING_FILE.PROVISIONING.FOLDER.TABLE.COLUMN.REFACTOR_VALUE.AUTOMATIC_RENEW.${service.autorenew
        .toString()
        .toUpperCase()}`
    );
    return `<div><strong>${service.name}</strong> - ${statusLabel}: <span style="${styleStatus}">${statusService}</span> - ${autoRenewLabel}: <span style="${styleAutoRenew}">${autoRenew}</span></div>`;
  }

  getFolderCustomCss(value: any) {
    let style: any;
    switch (value) {
      case 'Active':
      case 'InUse':
      case true:
        style = {
          color: 'green',
          'font-weight': 'bold'
        };
        break;
      case 'Activating':
      case 'Enabling':
        style = {
          color: 'grey',
          'font-weight': 'bold'
        };
        break;
      case 'Blocking':
      case 'Blocked':
      case 'Deleting':
      case 'Disabling':
      case 'Disabled':
      case 'Failed':
      case 'Inactive':
      case 'InCreation':
      case 'NotUsed':
      case 'Reserved':
      case 'Shutdown':
      case 'Suspended':
      case 'UpdateFailed':
      case 'Updating':
      case 'Used':
      case 'Upgrading':
      case 'Reinitializing':
      case false:
        style = {
          color: 'red',
          'font-weight': 'bold'
        };
        break;
      default:
        break;
    }
    return style
      ? Object.entries(style)
          .map(([key, value]) => `${key}: ${value}`)
          .join('; ')
      : '';
  }

  onRadioSelected(value: boolean) {
    this.payload!.safe = value;
  }

  change(event: any): void {
    this.setPayload(event?.detail?.inputGroupInputs);
  }

  open() {
    this.resetValue();
    this.getServices();
    this.customModal.open(null, 'xl');
  }

  resetValue() {
    this.loader = true;
    this.folderList = [];
    this.data = [];
    this.selectedFolder = null;
    this.showRadioButton = false;
    this.showBanner = false;
    this.linkableServiceResponse = new LinkableServiceResponse();
    this.notSafeServiceSelected = false;
    this.emptyFolder = false;
    this.showResetSection = false;
    this.actionFolderList = '';
    this.form.setValue({folderName: null, folderSelected: null});
    this.payload = new Payload();
  }

  close() {
    this.notSafeServiceSelected = false;
    this.showRadioButton = false;
    this.customModal.close();
  }

  dismiss() {
    this.notSafeServiceSelected = false;
    return this.apiRequest(this.payload);
  }

  setPayload(data: any): Payload {
    if (!data) return this.payload;
    const result = data
      .map((element: CategoryFolder) => {
        return element.subChoices || [];
      })
      .reduce((item1: TypologyFolder[], item2: TypologyFolder[]) => {
        return item1.concat(item2);
      })
      .map((typology: TypologyFolder) => {
        return typology.subChoices || [];
      })
      .reduce((item1: ServiceFolder[], item2: ServiceFolder[]) =>
        item1.concat(item2)
      )
      .filter((item: ServiceFolder) => item.checked && !item.disabled);
    this.notSafeServiceSelected = result.some(
      (item: ServiceFolder) => item.autorenewNeeded
    );
    this.showRadioButton =
      (this.linkableServiceResponse.safe && this.notSafeServiceSelected) ||
      false;
    const ids: string[] = result.map(
      (item: ServiceFolder) => item.id + '@' + item.typology
    );
    this.payload!.ids = [...new Set(ids)];

    if (!this.showRadioButton) {
      this.payload.safe = this.linkableServiceResponse.safe;
    }

    return this.payload;
  }

  apiRequest(data: Payload) {
    if (this.fieldset?.createFolder) {
      data.name = this.form.get('folderName')?.value;
      const url = `${Urls().FOLDER_CONFIGURATION_SERVICE.base}`;
      return this.http.post(url, data).pipe(
        map(() => {
          const msg = this.translocoService.translate(
            'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.ACTION_MESSAGES.CREATE.MESSAGE'
          );
          this.toastService.showToast(msg, ToastLevelEnum.Success);
          if (this.btnDismissCallBack) this.btnDismissCallBack(data);
          return true;
        }),
        catchError((e: any) => {
          const msg = this.translocoService.translate(
            e.error?.errors[0].errorLabel
              ? e.error?.errors[0].errorLabel
              : 'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CREATE.ACTION_MESSAGES.CREATE.ERROR'
          );
          this.toastService.showToast(msg, ToastLevelEnum.Danger);
          return of(false);
        })
      );
    } else if (this.fieldset?.addService) {
      let isSafe = this.showRadioButton ? this.payload.safe : (this.selectedFolder?.automaticRenew);
      let postData = {
        ids: [`${this.fieldset.serviceId}@${this.fieldset.typologyId}`],
        safe: isSafe || false
      };
      const url = `${Urls().FOLDER_CONFIGURATION_SERVICE.base}/${
        this.form.get('folderSelected')?.value
      }/services`;
      return this.http.put(url, postData).pipe(
        map(() => {
          const msg = this.translocoService.translate(
            'PROVISIONING_FILE.PROVISIONING.FOLDER.EXTERNAL_TAB.MODAL.CONNECT.ACTION_MESSAGES.CREATE.MESSAGE'
          );
          this.toastService.showToast(msg, ToastLevelEnum.Success);
          if (this.btnDismissCallBack) this.btnDismissCallBack(data);
          return true;
        }),
        catchError((e: any) => {
          const msg = this.translocoService.translate(
            e.error?.errors[0].errorLabel
              ? e.error?.errors[0].errorLabel
              : 'PROVISIONING_FILE.PROVISIONING.FOLDER.EXTERNAL_TAB.MODAL.CONNECT.ACTION_MESSAGES.CREATE.ERROR'
          );
          this.toastService.showToast(msg, ToastLevelEnum.Danger);
          return of(false);
        })
      );
    } else {
      const url = `${Urls().FOLDER_CONFIGURATION_SERVICE.base}/${
        this.fieldset.folderId
      }/services`;
      return this.http.put(url, data).pipe(
        map(() => {
          const msg = this.translocoService.translate(
            'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CONNECT.ACTION_MESSAGES.CREATE.MESSAGE'
          );
          this.toastService.showToast(msg, ToastLevelEnum.Success);
          if (this.btnDismissCallBack) this.btnDismissCallBack(data);
          return true;
        }),
        catchError((e: any) => {
          const msg = this.translocoService.translate(
            e.error?.errors[0].errorLabel
              ? e.error?.errors[0].errorLabel
              : 'PROVISIONING_FILE.PROVISIONING.FOLDER.DETAIL.MODAL.CONNECT.ACTION_MESSAGES.CREATE.ERROR'
          );
          this.toastService.showToast(msg, ToastLevelEnum.Danger);
          return of(false);
        })
      );
    }
  }

  onSelectChange(event: any) {
    this.selectedFolder = this.folderList.find((el: any) => el.id == event);
    this.showBanner =
      this.hasUserPermission &&
      this.selectedFolder?.automaticRenew &&
      this.actionFolderList?.toLocaleLowerCase() === 'showbanner';
    this.showRadioButton =
      this.selectedFolder?.automaticRenew &&
      this.actionFolderList?.toLocaleLowerCase() === 'ask';
  }

  preventOpenOnDisabled() {}
}

class Payload {
  safe: boolean | null = true;
  ids: string[] = [];
  name: string;
}

class LinkableServiceResponse {
  safe: boolean | null;
  autorecharge: boolean;
  autorechargeServicesCount: number = 0;
  items: CategoryFolder[];
}

class CategoryFolder {
  id: string;
  name: string;
  type: string;
  text: string;
  isCollapsable: boolean;
  children: TypologyFolder[] = [];
  subChoices: TypologyFolder[] = [];
}

class TypologyFolder {
  id: string;
  name: string;
  type: string;
  label: string;
  text: string;
  isCollapsable: boolean;
  children: ServiceFolder[] = [];
  subChoices: ServiceFolder[] = [];
}

class ServiceFolder {
  id: string;
  name: string;
  type: string;
  label: string;
  text: string;
  status: any;
  statusService: string;
  checked: boolean;
  alreadyPresent: boolean;
  autorenew: boolean;
  disabled: boolean;
  autorenewNeeded: boolean;
  isCollapsable: boolean;
  typology: string;
  printAutorenew: boolean;
}
