import {Injectable, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {Observable, of} from 'rxjs';
import {ApikeysService} from '../apikeys-service/apikeys.service';

@Injectable({
  providedIn: 'root'
})
export class TableConfigurationService {
  private translocoService = inject(TranslocoService);
  private apikeysService = inject(ApikeysService);

  constructor() {
    this.getTagValues();
    this.setTemplate();
  }

  getTableConfigurationByTypologyId(id: string): Observable<any> {
    return of(this.setTemplate());
  }

  getParameters() {
    return {
      externalPaging: true,
      externalSorting: true,
      page: 0,
      limit: 8,
      filters: [],
      orders: [
        {
          dir: 'desc',
          prop: 'creationTime'
        }
      ],
      search: '',
      dataLimits: [
        {
          name: '8',
          value: 8
        },
        {
          name: '15',
          value: 15
        },
        {
          name: '25',
          value: 25
        },
        {
          name: '50',
          value: 50
        }
      ]
    };
  }

  getTagValues() {
    const data = this.apikeysService.apikeys;
    if (!data) {
      return [];
    }
    let tags: any[] = [];
    data.forEach((row) => {
      tags = [...tags, ...row.tags];
    });
    tags = [...new Set(tags)];
    tags = tags.map((tag) => {
      return {
        key: tag,
        name: tag,
        nameTranslate: false,
        disabled: false
      };
    });
    return tags;
  }

  setTemplate() {
    const language = this.translocoService.getActiveLang();
    const disableStatus = this.translocoService.translate(
      'APIKEYS_FILE.FILTER_TABLE.FILTER_STATUS_DISABLE',
      {},
      language
    );
    const enableStatus = this.translocoService.translate(
      'APIKEYS_FILE.FILTER_TABLE.FILTER_STATUS_ENABLE',
      {},
      language
    );
    return {
      body: {
        _id: {
          $oid: '65c9fe89a6a5d1231135fbcf'
        },
        entity: 'typology_apikeys',
        emptyTemplate: {
          icon: 'security-lock',
          titles: [
            {
              label: 'APIKEYS.TABLE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_1',
              classCustom: 'fw-bold'
            },
            {
              label: 'APIKEYS.TABLE.EMPTY_TEMPLATE_TABLE.TITLE.ROW_2',
              classCustom: ''
            }
          ],
          buttons: [
            {
              id: 'create',
              label: 'APIKEYS.TABLE.EMPTY_TEMPLATE_TABLE.BUTTON.CREATE',
              opaKey: 'create'
            }
          ]
        },
        api: {
          endpoint: 'typologies/{typologyId}/request',
          parameters: {
            externalPaging: true,
            externalSorting: true,
            page: 0,
            limit: 8,
            filters: [],
            orders: [
              {
                dir: 'desc',
                prop: 'creationTime'
              }
            ],
            search: '',
            dataLimits: [
              {
                name: '8',
                value: 8
              },
              {
                name: '15',
                value: 15
              },
              {
                name: '25',
                value: 25
              },
              {
                name: '50',
                value: 50
              }
            ]
          }
        },
        filters: {
          data: [
            {
              key: 'tags',
              name: 'APIKEYS.TABLE.LIST_TABLE.HEADER_COLUMN.TAG',
              path: 'tags',
              type: 'string_array',
              nameTranslate: true,
              filter_type: 'select',
              filter_options: {
                items: {
                  data: this.getTagValues()
                },
                searchable: true,
                clearable: true,
                multiple: true,
                placeholder: 'FILTER_TABLE.SELECT_FILTER'
              },
              readFE: true
            },
            {
              key: 'status',
              name: 'APIKEYS.TABLE.LIST_TABLE.HEADER_COLUMN.STATUS',
              path: 'status',
              type: 'string_array',
              nameTranslate: true,
              filter_type: 'select',
              filter_options: {
                items: {
                  data: [
                    {
                      key: enableStatus,
                      name: enableStatus,
                      nameTranslate: false,
                      disabled: false
                    },
                    {
                      key: disableStatus,
                      name: disableStatus,
                      nameTranslate: false,
                      disabled: false
                    }
                  ]
                },
                searchable: false,
                clearable: true,
                multiple: false,
                placeholder: 'FILTER_TABLE.SELECT_FILTER'
              },
              readFE: true
            },
            {
              key: 'creationTime',
              name: 'APIKEYS.TABLE.LIST_TABLE.HEADER_COLUMN.CREATION_DATE',
              path: 'creationTime',
              type: 'datetime',
              nameTranslate: true,
              filter_type: 'calendar',
              filter_options: {
                items: {
                  //    "endPoint": "typology/{typologyId}/tags",
                  data: [
                    {
                      key: '1',
                      name: 'calendar',
                      nameTranslate: false,
                      disabled: false,
                      manageType: null,
                      type: 'calendar'
                    }
                  ]
                },
                valueSelected: null,
                searchable: true,
                clearable: true,
                multiple: false,
                placeholder: 'FILTER_TABLE.CALENDAR_PLACEHOLDER',
                state: 'default',
                singleDatePicker: false,
                isDisabled: false
              },
              readFE: true
            }
          ],
          search: {
            keys: ['name'],
            name: 'FILTER_TABLE.SEARCH_PLACEHOLDER'
          },
          manageColumns: true
        },
        multipleActions: [
          {
            key: 'export'
          }
        ],
        excelOptions: {
          rows: [
            {
              id: 1,
              name: 'FILTER_TABLE.EXPORT_DATA.RADIO_CHARGE_FILTERED',
              nameTranslate: true,
              checked: false
            },
            {
              id: 2,
              name: 'FILTER_TABLE.EXPORT_DATA.RADIO_CHARGE_SELECTED',
              nameTranslate: true,
              checked: false
            },
            {
              id: 3,
              name: 'FILTER_TABLE.EXPORT_DATA.RADIO_ROW_ALL',
              nameTranslate: true,
              checked: true
            }
          ],
          columns: [
            {
              id: 4,
              name: 'FILTER_TABLE.EXPORT_DATA.RADIO_SHOW_COLUMNS',
              nameTranslate: true,
              checked: false
            },
            {
              id: 5,
              name: 'FILTER_TABLE.EXPORT_DATA.RADIO_ALL_COLUMNS',
              nameTranslate: true,
              checked: true
            }
          ]
        },
        columns: [
          {
            label: 'APIKEYS.TABLE.LIST_TABLE.HEADER_COLUMN.ID',
            flexGrow: 1,
            width: 100,
            frozenLeft: true,
            frozenRight: false,
            key: 'id',
            refactorValue: null,
            sort: true,
            type: 'default',
            show: {
              value: true,
              disabled: true
            },
            tags: [],
            more: [],
            endPoint: null
          },
          {
            label: 'APIKEYS.TABLE.LIST_TABLE.HEADER_COLUMN.NAME',
            flexGrow: 2,
            width: 150,
            frozenLeft: false,
            frozenRight: false,
            key: 'name',
            refactorValue: null,
            sort: true,
            type: 'default',
            show: {
              value: true,
              disabled: false
            },
            tags: [],
            more: [],
            endPoint: null
          },
          {
            label: 'APIKEYS.TABLE.LIST_TABLE.HEADER_COLUMN.TAG',
            flexGrow: 2,
            width: 200,
            frozenLeft: false,
            frozenRight: false,
            key: 'tags',
            refactorValue: null,
            sort: true,
            type: 'arrayToString',
            show: {
              value: true,
              disabled: false
            },
            tags: [],
            more: [],
            endPoint: null,
            optionsType: {}
          },
          {
            label: 'APIKEYS.TABLE.LIST_TABLE.HEADER_COLUMN.STATUS',
            flexGrow: 2,
            width: 200,
            frozenLeft: false,
            frozenRight: false,
            key: 'status',
            refactorValue: null,
            sort: true,
            type: 'default',
            show: {
              value: true,
              disabled: false
            },
            tags: [],
            more: [],
            endPoint: null
          },
          {
            label: 'APIKEYS.TABLE.LIST_TABLE.HEADER_COLUMN.CREATION_DATE',
            flexGrow: 2,
            width: 200,
            frozenLeft: false,
            frozenRight: false,
            key: 'creationTime',
            refactorValue: null,
            sort: true,
            type: 'date',
            show: {
              value: true,
              disabled: false
            },
            tags: [],
            more: [],
            endPoint: null
          },
          {
            label: null,
            flexGrow: 1,
            width: 100,
            frozenLeft: false,
            frozenRight: true,
            key: '',
            refactorValue: null,
            sort: false,
            type: 'more',
            show: {
              value: true,
              disabled: false
            },
            tags: [],
            more: [],
            endPoint: null
          }
        ],
        actions: [
          {
            name: 'APIKEYS.TABLE.LIST_TABLE.MORE_ACTION.DISABLE',
            key: 'disable',
            endpoint: '',
            opaPropertyName: null,
            scrollTo: {
              fragment: '{{id}}'
            }
          },
          {
            name: 'APIKEYS.TABLE.LIST_TABLE.MORE_ACTION.ENABLE',
            key: 'enable',
            endpoint: '',
            opaPropertyName: null,
            scrollTo: {
              fragment: '{{id}}'
            }
          },
          {
            name: 'APIKEYS.TABLE.LIST_TABLE.MORE_ACTION.DELETE',
            key: 'delete',
            endpoint: '',
            opaPropertyName: null,
            alias: 'deleteapikeys',
            scrollTo: {
              fragment: '{{id}}',
              callBack: 'delete'
            }
          }
        ],
        modal: {
          deleteAction: {
            title:
              'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.DELETE.TITLE',
            keyword: true,
            button: [
              {
                label:
                  'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.DELETE.BUTTON_DELETE',
                skin: 'danger'
              },
              {
                label: 'SHARED.MODAL.BTN_LABEL.CANCEL',
                skin: 'primary'
              }
            ],
            widget: [
              {
                layout: 'paragraph',
                description:
                  'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.DELETE.PARAGRAPH',
                listStyle: 'dots',
                list: '{{ rowSelected.name }}',
                info: {
                  text: 'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.DELETE.DISCLAIMER'
                }
              }
            ]
          },
          deleteMultipleAction: {
            title:
              'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.MULTIPLE_DELETE.TITLE',
            paragraph:
              'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.MULTIPLE_DELETE.PARAGRAPH',
            element:
              'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.MULTIPLE_DELETE.ELEMENT',
            disclaimer:
              'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.MULTIPLE_DELETE.DISCLAIMER',
            confirmElimination:
              'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.MULTIPLE_DELETE.CONFIRM_ELIMINATION',
            keyword:
              'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.MULTIPLE_DELETE.KEYWORD',
            placeholderConfirmElimination:
              'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.MULTIPLE_DELETE.PLACEHOLDER_CONFIRM_ELIMINATION',
            button: [
              {
                label:
                  'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.MULTIPLE_DELETE.BUTTON_DELETE',
                type: 'dismiss'
              },
              {
                label: 'SHARED.MODAL.BTN_LABEL.CANCEL',
                type: 'close'
              }
            ]
          }
        }
      }
    };
  }
}
