import {ApikeyValidator} from '@/apps/cmp-apikeys/src/app/components/cmp/forms/validators/apikey.validator';
import {ApikeysService} from '@/apps/cmp-apikeys/src/app/service/apikeys-service/apikeys.service';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  OnDestroy,
  OnInit
} from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {catchError, EMPTY, of, Subject, switchMap, tap} from 'rxjs';
import {
  ArrayValidators,
  CommonValidators,
  KnowledgeBaseService,
  ModalService,
  SharedLibModule,
  StringValidators,
  ToastLevelEnum,
  ToastService
} from 'shared-lib';

@Component({
  selector: 'aru-apikeys-create-apikey',
  templateUrl: './create-apikey.component.html',
  styleUrls: ['./create-apikey.component.scss'],
  imports: [TranslocoModule, SharedLibModule, FormsModule, ReactiveFormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CreateApikeyComponent implements OnInit, OnDestroy {
  private toastService = inject(ToastService);
  private kbService = inject(KnowledgeBaseService);

  formBuilder = inject(FormBuilder);
  translocoService = inject(TranslocoService);
  modalService = inject(ModalService);
  apikeysService = inject(ApikeysService);
  router = inject(Router);
  changes: boolean = true;
  confirmDismiss = new Subject<boolean>();

  isPassword = true;

  mockedApikeyResponse: ApiKey = {
    creationTime: '',
    id: 'CHIAVE PUBBLICA',
    name: 'KEY_NAME',
    secret: 'AKIAVB4EORM3WOZP6CYR',
    status: '',
    tags: []
  };

  createdApikey?: ApiKey;

  //USED FOR TIMELINE
  steps = [
    {
      label: 'APIKEYS_FILE.CREATE_APIKEY.TIMELINE.STEP_1',
      active: true
    },
    {
      label: 'APIKEYS_FILE.CREATE_APIKEY.TIMELINE.STEP_2',
      active: false
    }
  ];

  buttons = [
    {
      id: 1,
      text: this.translocoService.translate(
        'APIKEYS_FILE.CREATE_APIKEY.STEP_1.SUBMIT'
      ),
      skin: 'primary',
      hasBackground: true,
      kind: 'outline',
      disabled: 'true'
    },
    {
      id: 2,
      text: this.translocoService.translate(
        'APIKEYS_FILE.CREATE_APIKEY.STEP_1.CANCEL'
      ),
      skin: 'primary',
      hasBackground: true,
      kind: 'ghost',
      callback: () => {
        this.modalService.openInfo({
          header: 'APIKEYS_FILE.CREATE_APIKEY.MODAL_HEADER_CANCEL',
          text: 'APIKEYS_FILE.CREATE_APIKEY.MODAL_BODY_CANCEL',
          buttons: [
            {
              id: 'confirm',
              callback: () => {
                this.changes = false;
                if (this.firstStep) {
                  this.router.navigate(['/apikeys/list']);
                } else {
                  this.apikeysService
                    .deleteApiKey(this.createdApikey?.id || '')
                    .pipe(
                      tap(() => {
                        this.router.navigate(['/apikeys/list']);
                      })
                    )
                    .subscribe();
                }
              },
              text: 'APIKEYS_FILE.CREATE_APIKEY.SUBMIT_CANCEL',
              skin: 'danger'
            },
            {
              id: 'cancel',
              kind: 'ghost',
              text: 'APIKEYS_FILE.CREATE_APIKEY.CANCEL_CANCEL'
            }
          ]
        });
      }
    }
  ];

  idCopyButton = [
    {
      contentStart: {
        symbol: 'input-copy'
      },
      slot: 'test-slot',
      text: 'APIKEYS_FILE.CREATE_APIKEY.STEP_2.CARD_BODY_CARD_COPY',
      skin: 'primary'
    }
  ];

  secretCopyButton = [
    {
      contentStart: {
        symbol: 'input-copy'
      },
      slot: 'test-slot',
      text: 'APIKEYS_FILE.CREATE_APIKEY.STEP_2.CARD_BODY_CARD_COPY',
      skin: 'primary',
      callback: () => (this.downloadedOrCopiedKey = true)
    }
  ];

  alertButtons: any = [];

  regexPatternName = '^[a-z\\d-]+$';
  regexPatternTags = '^[A-Za-z\\d-]+$';
  apiKeyConfigForm = this.formBuilder.group({
    seca: [false, [CommonValidators.required]],
    name: [
      '',
      {
        updateOn: 'blur',
        validators: [
          StringValidators.noStartEndChar('-'),
          StringValidators.minLengthName(4),
          StringValidators.maxLength(50),
          StringValidators.atLeastOneLowerCase(),
          CommonValidators.required,
          StringValidators.regexValidator(this.regexPatternName)
        ],
        asyncValidators: [ApikeyValidator.nameTaken(this.apikeysService)]
      }
    ],
    tags: [
      new Array<string>(),
      [
        StringValidators.minLengthName(4, true),
        StringValidators.maxLengthTag(20, 'della chiave API', true),
        StringValidators.atLeastOneLetter(true),
        ArrayValidators.minLength(0),
        StringValidators.regexValidator(
          this.regexPatternTags,
          true,
          'patternTag'
        )
      ]
    ]
  });

  firstStep = true;

  canCreateSECAKey: boolean = true;
  showSecaSwitch: boolean = false;
  downloadedOrCopiedKey = false;

  statusChangesSub = this.apiKeyConfigForm.statusChanges
    .pipe(
      tap((status) => {
        this.buttons = this.buttons.map((button: any) => {
          if (button.id === 1) {
            return {
              ...button,
              disabled: status === 'INVALID' ? true : false
            };
          } else {
            return button;
          }
        });
      })
    )
    .subscribe(() => {});

  onBlur() {
    this.buttons = this.buttons.map((button: any) => {
      if (button.id === 1) {
        return {
          ...button,
          disabled: this.apiKeyConfigForm.invalid
        };
      } else {
        return button;
      }
    });
  }

  submit(e: any) {
    const submitFirstStep = () => {
      if (e.detail.id === '1') {
        const body = {
          name: this.apiKeyConfigForm.value.name || '',
          tags: this.apiKeyConfigForm.value.tags || []
        };
        const isSeca = this.apiKeyConfigForm.value.seca;
        const apiCall = isSeca
          ? this.apikeysService.createSecaApiKey(body)
          : this.apikeysService.createApiKey(body);

        apiCall
          .pipe(
            tap((apikey) => {
              this.createdApikey = apikey;
              if (isSeca) {
                this.changes = false;
                this.showToastAndNavigate();
              } else {
                this.firstStep = false;
                this.steps = this.steps.map((step) => ({
                  ...step,
                  active: !step.active
                }));
                this.buttons = this.buttons.map((button: any) => {
                  if (button.id === 1) {
                    return {
                      ...button,
                      kind: 'solid',
                      text: this.translocoService.translate(
                        'APIKEYS_FILE.CREATE_APIKEY.STEP_2.SUBMIT'
                      )
                    };
                  } else {
                    return button;
                  }
                });
              }
            }),
            catchError(() => {
              const language = this.translocoService.getActiveLang();
              const errorMessage = this.translocoService.translate(
                'APIKEYS_FILE.CREATE_APIKEY.STEP_2.ERROR_MESSAGE',
                {name: this.createdApikey?.name},
                language
              );
              this.toastService.showToast(errorMessage, ToastLevelEnum.Danger);
              return EMPTY;
            })
          )
          .subscribe();
      }
    };

    const submitSecondStep = () => {
      if (e.detail.id === '1' && !this.downloadedOrCopiedKey) {
        this.modalService.openInfo({
          header: 'APIKEYS_FILE.CREATE_APIKEY.STEP_2.MODAL_HEADER',
          text: 'APIKEYS_FILE.CREATE_APIKEY.STEP_2.MODAL_BODY',
          buttons: [
            {
              id: 'confirm',
              callback: () => {
                this.changes = false;
                this.showToastAndNavigate();
              },
              text: 'APIKEYS_FILE.CREATE_APIKEY.STEP_2.SUBMIT'
            },
            {
              id: 'cancel',
              kind: 'ghost',
              text: 'APIKEYS_FILE.CREATE_APIKEY.STEP_2.CANCEL'
            }
          ]
        });
      } else if (e.detail.id === '1' && this.downloadedOrCopiedKey) {
        this.changes = false;
        this.showToastAndNavigate();
      }
    };

    if (this.firstStep) {
      submitFirstStep();
    } else {
      submitSecondStep();
    }
  }

  showToastAndNavigate() {
    this.router.navigate(['/apikeys/list']);
    const language = this.translocoService.getActiveLang();
    const successMessage = this.translocoService.translate(
      'APIKEYS_FILE.CREATE_APIKEY.STEP_2.SUCCESS_MESSAGE',
      {name: this.createdApikey?.name},
      language
    );
    this.toastService.showToast(successMessage, ToastLevelEnum.Success);
  }

  constructor() {
    this.alertButtons = [
      {
        text: 'APIKEYS_FILE.CREATE_APIKEY.STEP_2.MORE_INFO',
        kind: 'ghost',
        payload: {href: this.kbService.getKBLinkByID('KB_ApiKeys')}
      },
      {
        text: 'APIKEYS_FILE.CREATE_APIKEY.STEP_2.DOWNLOAD_CSV',
        kind: 'outline',
        payload: {href: ''},
        contentEnd: {
          symbol: 'download',
          color: 'neutral'
        },
        callback: () => {
          //TODO can be moved to utility
          this.downloadedOrCopiedKey = true;
          const csvContent = [
            [
              this.translocoService.translate(
                'APIKEYS_FILE.CREATE_APIKEY.CSV_PUBLIC'
              ),
              this.translocoService.translate(
                'APIKEYS_FILE.CREATE_APIKEY.CSV_PRIVATE'
              )
            ],
            [this.createdApikey?.id, this.createdApikey?.secret]
          ];

          const csvString = csvContent.map((row) => row.join(',')).join('\n');

          const blob = new Blob([csvString], {type: 'text/csv;charset=utf-8;'});
          const url = URL.createObjectURL(blob);

          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', 'apikey.csv');
          document.body.appendChild(link);
          link.click();

          document.body.removeChild(link);
        }
      }
    ];
  }

  ngOnInit() {
    this.getSeca();
  }

  getSeca() {
    this.apikeysService
      .getApikeysDatasource()
      .pipe(
        catchError(() => of({context: {enableSeca: false}})),
        switchMap((response) => {
          this.showSecaSwitch = response.context.enableSeca;

          if (!response.context.enableSeca) {
            return of({canCreateSECAKey: false});
          }

          return this.apikeysService.getSecaApiKey().pipe(
            tap(() => {
              // 200: la chiave SECA esiste già, non si può creare
              this.canCreateSECAKey = false;
            }),
            catchError((error) => {
              // 404: la chiave SECA non esiste, si può creare
              return of({canCreateSECAKey: error.status === 404});
            })
          );
        })
      )
      .subscribe({
        next: (result) => {
          if ('canCreateSECAKey' in result) {
            this.canCreateSECAKey = result.canCreateSECAKey;
          }
        },
        error: () => {
          this.canCreateSECAKey = false;
          this.showSecaSwitch = false;
        }
      });
  }

  openConfirmCancelModal() {
    this.modalService.openInfo({
      header: 'APIKEYS_FILE.CREATE_APIKEY.MODAL_HEADER_CANCEL',
      text: 'APIKEYS_FILE.CREATE_APIKEY.MODAL_BODY_CANCEL',
      buttons: [
        {
          id: 'confirm',
          callback: () => {
            this.changes = false;
            this.confirmDismiss.next(true);
          },
          text: 'APIKEYS_FILE.CREATE_APIKEY.SUBMIT_CANCEL',
          skin: 'danger'
        },
        {
          id: 'cancel',
          kind: 'ghost',
          text: 'APIKEYS_FILE.CREATE_APIKEY.CANCEL_CANCEL',
          callback: () => {
            this.confirmDismiss.next(false);
          }
        }
      ]
    });
  }

  showSecretApiKey() {
    this.isPassword = !this.isPassword;
    this.downloadedOrCopiedKey = true;
  }

  //TODO can be moved to utility
  range(start: number, end: number): number[] {
    return Array.from({length: end - start + 1}, (_, index) => start + index);
  }

  link() {
    window.open(this.kbService.getKBLinkByID('KB_ApiKeys'), '_blank');
  }
  ngOnDestroy(): void {
    this.statusChangesSub.unsubscribe();
  }
}

export type ApiKey = {
  id: string;
  name: string;
  creationTime: string;
  tags: string[];
  status: string;
  secret?: string;
};

export type CreateApiKeyRequestbody = {
  name: string;
  tags: string[];
};

export type Pagination = {
  offset: number;
  limit: number;
  totalCount: number;
};

export type GetApiKeyListResponse = {
  pagination: Pagination;
  values: ApiKey[];
};
