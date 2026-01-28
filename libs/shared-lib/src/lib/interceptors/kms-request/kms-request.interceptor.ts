import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {
  catchError,
  filter,
  from,
  map,
  mergeMap,
  Observable,
  of,
  timer
} from 'rxjs';

@Injectable()
export class KmsRequestInterceptor implements HttpInterceptor {
  mockTableKey = [];
  kmsCreation = `kind: Template
metadata:
  version: v1
  type: KMS
  title: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.METADATA.TITLE
  description: >-
    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.METADATA.DESCRIPTION
  icon: >-
    data:image/png;base64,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
  button: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.METADATA.BTN
spec:
  title: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.TITLE
  steps:
    - title: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.TITLE
      widget:
        - layout: form
          description: >-
            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.DESCRIPTION
          elements:
            - summaryType: inputValue
              label: >-
                PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.LABEL
              input:
                key: name
                type: text
                required: true
                placeholder: >-
                  PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.PLACEHOLDER
                minLength: 4
                maxLength: 50
                pattern:
                  - pattern: '^[a-z0-9d-]{0,50}$'
                  - startEndWith: "^([^-])(.*([^-])){0,}$"
                  - lowerCaseLetter: "[a-z]"
                patternInfo: >-
                  PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.FILL_INFO
                markAsCopyOnDuplicate: true
                validationBE:
                  verb: post
                  service: deployment
                  url: /web/{{typologyId}}/validate?id={{ deploymentId }}
                  body: provisioning
                  filterErrorByKey: Name
                errors:
                  required: >-
                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.ERRORS_MESSAGE.REQUIRED
                  pattern: >-
                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.ERRORS_MESSAGE.PATTERN
                  startEndWith: >-
                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.ERRORS_MESSAGE.STARTENDWITH
                  lowerCaseLetter: >-
                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.ERRORS_MESSAGE.LOWERCASELETTER
                  minlength: >-
                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.ERRORS_MESSAGE.MINLENGTH
                  alreadyExist: >-
                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.ERRORS_MESSAGE.ALREADY_EXIST
            - summaryType: lengthWithLabel
              label: >-
                PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.TAG.LABEL
              optionLabel: >-
                PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.TAG.OPTIONAL_LABEL
              input:
                key: tag
                type: tag
                required: false
                maxItems: 5
                dynamic-input-tag: 4
                maxLength: 20
                separatorKeysCode:
                  - 32
                placeholder: >-
                  PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.TAG.PLACEHOLDER
                secondaryPlaceholder: >-
                  PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.TAG.PLACEHOLDER_2
                patternInfo: >-
                  PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.TAG.FILL_INFO
                pattern: '^[A-Za-z0-9d-]{0,}$'
                validationBE:
                  verb: post
                  service: deployment
                  url: /web/{{typologyId}}/validate?id={{ deploymentId }}
                  body: provisioning
                  filterErrorByKey: Tags
                errors:
                  pattern: >-
                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.TAG.ERRORS_MESSAGE.PATTERN
                  minlength: >-
                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.TAG.ERRORS_MESSAGE.MINLENGTH
                  maxlength: >-
                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.TAG.ERRORS_MESSAGE.MAXLENGTH
            - summaryType: optionLabel
              label: >-
                PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.PROJECT.LABEL
              input:
                key: project
                type: select
                disabledOnEdit: true
                required: true
                placeholder: >-
                  PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.PROJECT.PLACEHOLDER
                options:
                  - value: ""
                    label: >-
                      PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.PROJECT.PLACEHOLDER
                selected: default
                infoLabel: >-
                  PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.PROJECT.FILL_INFO
                datasource: projects
                model:
                  value: "{{ id }}"
                  label: "{{ name }}"

    - title: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.POSITION.TITLE
      widget:
        - layout: message
          type: info
          description: >-
            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.POSITION.INFO_MESSAGE

        - layout: paragraph
          description: >-
            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.POSITION.DESCRIPTION
        - layout: tiles
          datasource: regions
          onCart: false
          model:
            summaryType: customLabel
            customLabel: "{{ abbreviation }} - {{ crowdInName }}"
            shortLabel: "{{ abbreviation }}"
            label: "{{ crowdInName }}"
            input:
              checked: "{{ singleRegion }}"
              value: "{{ value }}"
              key: location
              required: true
              selected: true
              icon: "{{ flag }}"
              disabled: "{{ unavailable }}"
              disabledOnEdit: true

    - title: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.PRICING_PLAN.TITLE
      widget:
        - layout: cards
          observe: location
          onInit: false
          onCart: false
          updateOnItemChange:
            # - bundle
            - limitBehaviour
            - client
            - dataCenter
            - location
          api:
            verb: get
            service: deployment
            url: "/web/kms/ecommerce/plans?resource={{ provisioning }}"
            ecommerce: true
            model:
              summaryType: label
              label: >-
                PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.PRICING_MONTH
              price:
                current:
                  label: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.PRICING_PLAN.RATE.MONTHLY_PROJECTION
                  value: "{{ price }}"
                  currency: "{{ currency }}_SYMBOL"
                oldValue:
                  priceLabel: "PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.PRICING_PLAN.RATE.MONTHLY_PROJECTION"
                  priceParams:
                    value: "{{ monthlyProjection }}"
                    currency: "{{ currency }}_SYMBOL"
              input:
                value: "{{ price }}"
                #value: "{{ name }}"
                key: price
                checkedIfUnique: true
                selected: true
                required: true
                checked: "{{ default }}"
                disabledOnEdit: true

    - title: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INTEGRATION_SERVICE.TITLE
      widget:
        - layout: message
          type: info
          description: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INTEGRATION_SERVICE.BANNER

        - layout: paragraph
          title:
            label: >-
              PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INTEGRATION_SERVICE.HEADER
        #   description: >-
        #     PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INTEGRATION_SERVICE.ROW_2
        #   params:
        #     price: "X,XX"
        #     currency: €
        #     separator: "/"
        #     projection: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INTEGRATION_SERVICE.PROJECTION.HOUR

        - layout: price
          datasource: context.licensePrice
          model:
            - contentStart:
                suffix: "PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INTEGRATION_SERVICE.COST_PER_LICENSE.TITLE"
                size: "md"
                color: "default"
              contentEnd:
                suffix: "PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INTEGRATION_SERVICE.COST_PER_LICENSE.PARAGRAPH"
                params:
                  value: "{{ hourlyPrice }}"
                  currency: "{{ currency }}"
                size: "md"
                color: "info"
                isBold: true

        - layout: form
          elements:
                  - label: >-

                    summaryType: inputValue
                    input:
                      datasource: "context.licensePrice"
                      model:
                        label: "{{ hourlyPrice }} {{ currency }}"
                        value: "{{ hourlyPrice }} {{ currency }}"
                      hidden: true
                      key: n_lincense
                      type: text
                      required: false
                      disabledOnEdit: true


  dismissGuardModal:
    create:
      title: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.MODALS_KMS.CANCEL.TITLE
      confirmButton: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.MODALS_KMS.CANCEL.BTN_LABEL.CONFIRM
      paragraph1: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.MODALS_KMS.CANCEL.PARAGRAPHS_1
      paragraph2: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.MODALS_KMS.CANCEL.PARAGRAPHS_2
    edit:
      title: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.MODALS_KMS.CANCEL_EDIT.TITLE
      confirmButton: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.MODALS_KMS.CANCEL_EDIT.BTN_LABEL.CONFIRM
      paragraph1: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.MODALS_KMS.CANCEL_EDIT.PARAGRAPHS_1
      paragraph2: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.MODALS_KMS.CANCEL_EDIT.PARAGRAPHS_2
  action:
    messages:
      pendingCreation: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.ACTION_MESSAGES.PENDING.MESSAGE
      duplicate: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.ACTION_MESSAGES.DUPLICATE.MESSAGE
      edit: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.ACTION_MESSAGES.EDIT.MESSAGE
    buttons: >-
      SHELL_FILE.NOTIFICATIONS.MESSAGE.BUTTONS.DETAILS`;

  kmsDetail = `kind: Template_DeploymentDetail_Kms
metadata:
  version: v1
variables:
  actions:
    associate: &associate
      type: manageContent
      alias: associate
      manageParams:
        manageMode: create
        typologyId: kmsService
        controllerName: kms
        deploymentParentId: "{{ id }}"
        enableCancelCreationModal: false
        enableOnInit: true
    createKey: &createKey
      type: manageContent
      alias: createKey
      manageParams:
        manageMode: create
        typologyId: kmsKeys
        controllerName: kms
        deploymentParentId: "{{ id }}"
        enableCancelCreationModal: false
        enableOnInit: true
    createFolder: &createFolder
      type: manageContent
      alias: createFolder
      manageParams:
        manageMode: create
        typologyId: createFolder
        controllerName: folders
        deploymentParentId: "{{ id }}"
        enableCancelCreationModal: false
        enableOnInit: true
    connectFolder: &connectFolder
      type: manageContent
      alias: connectFolder
      manageParams:
        manageMode: create
        typologyId: connectFolder
        controllerName: folders
        deploymentParentId: "{{ id }}"
        enableCancelCreationModal: false
        enableOnInit: true



spec:
  banners:
    - layout: message
      paragraph:
        text: >-
          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.BANNER
        params:
          dateTime:
            value: "{{ properties.version.scheduledUpdateDate }}"
            formatDate:
              format: "DD/MM/YYYY HH:mm"
              splitTime: true
      type: info

  title: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TITLE
  details:
    icon: >-
      cloud-key-management
    name: "{{ name }}"
    # dashboardState:
    #   info: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_DESCRIPTION
    elements:
      - label: >-
          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.STATE
        type: state
        value: "{{ state }}"
        badge: "{{ badge }}"
        tooltip:
          text: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.TOOLTIP
          condition:
            value: "{{ disableReason }}"
            equalValue: "NoCredit"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.TAG
        value: "{{ tag }}"
        type: tag
      - label: >-
          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.ID
        type: id
        value: "{{ id }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.POSITION
        type: location
        attributes:
          value: "{{ region.name }}"
          icon: "{{ region.flag }}"
      # - label: >-
      #     PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.PLAN
      #   type: text
      #   value: "{{ bundle }}"
      # - label: >-
      #     PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.ADD_ON
      #   type: text
      #   value: ""
      # - label: >-
      #     PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.N_CLIENTS
      #   type: text
      #   value: "{{ properties.client.0.client }}"

      - label: >-
          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.PROJECT
        type: text
        value: "{{ projectName }}"
      - label: >-
          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.CREATION_DATE
        type: date
        value: "{{ creationDate }}"
#      - label: >-
#          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.USERNAME
#        type: text
#        value: "{{ username }}"
      # - label: >-
      #     PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO_LIST_LABELS.MOUNTPATH
      #   type: text
      #   value: "userpass_{{ username }}"

    info: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.INFO
    actions:
      sectionTitle: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.ACTIONS.TITLE
      btn:
        - label: >-
            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.ACTIONS.BTN_LABEL.EDIT
          icon: >-
            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAjVBMVEUAAAAAVaoAgL8AZswAgKokbbYAcaocccYSbbYRd7sPeMMUgMQVc70Ucr4Tc74TdL0UdL0Uc7wTdL4TcrwTdLwUc7wUdL4Tc7wVdL0Udb0UdLwTdLwVdL0Udb0UdL0Uc70UdL0UdLwVdL0UdL0UdL4Udb0UdL0UdL0UdL0UdL0UdL0UdL0UdL0UdL3///872ZX7AAAALXRSTlMAAwQFBgcJCQ4PERpJTmpscHN5hpGZnJ2ur7C4ubzIyczO09be4+vu9Pj5+v4uVz44AAAAAWJLR0QuVNMQhwAAAGZJREFUGNNjYCAesIirCSDz2WR05HUFkeQVdUUZZTWY4XwpHRVtYS1pGJ9ZUoefQ1lXiQuJz8CjqcqNylfgwsFnENPhY+DVkuOE8Zm0RFD4DKy6EkLIfAZGdV1daU5kR7NzceDzIwBY4ghZvrJGCQAAAABJRU5ErkJggg==
          action:
            type: edit

#        - label: >-
#            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.ACTIONS.BTN_LABEL.GO_TO
#          icon: >-
#            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAImSURBVHgBnVRNbtpAFH5vZqDLECXd0xOE3ABCG6k7cgLIDYiSrgO7qiTBPQH0BmRVVS2Ke4K6J4izqxqQvG7tmX6DDXHd2DQ8aTT4Y973fuZ7w5Rju2ef68ZwWwjGTlWLMZNvyHgm0tfzq8PxY378OJEYwRkkHBijr5mNnxyvMYs9Y0wVQXwyUT9LzBmyLpEYMrNvTHQ8u3jlUk72zHJkifHZm100+/8QrsiIP/wOuRs4jYDW2O7ZtIftnEifILizIqx0P1aVKn/DlzsbNI/oCbZz+sVBRe0w/LUfOK99YUEpSz2AgZLihJ5oUSRjX/VstMgwye4Wv/voRY82sGW7wlBsIylZt6BSYvz3oSkuh1pZZ63JnV82j9NYGKqxUnqoVNhBycI6BT/eNvz0IdzgV60fltWiXQjyIhskvkBzB7ntKRa0Bex79tD88uUEm130/M0UEol9Kd9uodftxaWgqVt5pxKyjtGEMo1Ha0xAN3eJQAvJ5lfNcTEV1+z0CG0WZVWs+jclS3wrUpKroCO3VDIYNTkEuF9EBuy9EMLPEuIR6eAR8X++a074IYK4waRM4hPU+r8yU76JjlOzvJxLthKwfzrryOxQSFm+QXZ0PzhYyIlpQ9s5/dRiViM7dlJyY6ljVRgdUyQkefeDQ2+JlUplvJemjVzqWB7IjtJDkUuolOqgN+dW0GjHCo8FLpK2HPSyfoUlJw2vYYIrMWKJtJf38Fr7A8fgGVe9aKA3AAAAAElFTkSuQmCC
#          action: *goTo

        - label: >-
            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.ACTIONS.BTN_LABEL.CONNECT
          icon: >-
            data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik01IDMuNzVDNC42Njg0OCAzLjc1IDQuMzUwNTQgMy44ODE3IDQuMTE2MTIgNC4xMTYxMkMzLjg4MTcgNC4zNTA1NCAzLjc1IDQuNjY4NDggMy43NSA1VjEzQzMuNzUgMTMuMzMxNSAzLjg4MTcgMTMuNjQ5NSA0LjExNjEyIDEzLjg4MzlDNC4zNTA1NCAxNC4xMTgzIDQuNjY4NDggMTQuMjUgNSAxNC4yNUgxM0MxMy40MTQyIDE0LjI1IDEzLjc1IDE0LjU4NTggMTMuNzUgMTVDMTMuNzUgMTUuNDE0MiAxMy40MTQyIDE1Ljc1IDEzIDE1Ljc1SDVDNC4yNzA2NSAxNS43NSAzLjU3MTE4IDE1LjQ2MDMgMy4wNTU0NiAxNC45NDQ1QzIuNTM5NzMgMTQuNDI4OCAyLjI1IDEzLjcyOTMgMi4yNSAxM1Y1QzIuMjUgNC4yNzA2NSAyLjUzOTczIDMuNTcxMTggMy4wNTU0NiAzLjA1NTQ2QzMuNTcxMTggMi41Mzk3MyA0LjI3MDY1IDIuMjUgNSAyLjI1SDE2QzE2LjcyOTMgMi4yNSAxNy40Mjg4IDIuNTM5NzMgMTcuOTQ0NSAzLjA1NTQ2QzE4LjQ2MDMgMy41NzExOCAxOC43NSA0LjI3MDY1IDE4Ljc1IDVWOUMxOC43NSA5LjQxNDIxIDE4LjQxNDIgOS43NSAxOCA5Ljc1QzE3LjU4NTggOS43NSAxNy4yNSA5LjQxNDIxIDE3LjI1IDlWNUMxNy4yNSA0LjY2ODQ4IDE3LjExODMgNC4zNTA1NCAxNi44ODM5IDQuMTE2MTJDMTYuNjQ5NSAzLjg4MTcgMTYuMzMxNSAzLjc1IDE2IDMuNzVINVoiIGZpbGw9IiMxNDc0QkQiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMC45Njk3IDEyLjk2OTdDMTEuMjYyNiAxMi42NzY4IDExLjczNzQgMTIuNjc2OCAxMi4wMzAzIDEyLjk2OTdMMTMuNTMwMyAxNC40Njk3QzEzLjgyMzIgMTQuNzYyNiAxMy44MjMyIDE1LjIzNzQgMTMuNTMwMyAxNS41MzAzTDEyLjAzMDMgMTcuMDMwM0MxMS43Mzc0IDE3LjMyMzIgMTEuMjYyNiAxNy4zMjMyIDEwLjk2OTcgMTcuMDMwM0MxMC42NzY4IDE2LjczNzQgMTAuNjc2OCAxNi4yNjI2IDEwLjk2OTcgMTUuOTY5N0wxMS45MzkzIDE1TDEwLjk2OTcgMTQuMDMwM0MxMC42NzY4IDEzLjczNzQgMTAuNjc2OCAxMy4yNjI2IDEwLjk2OTcgMTIuOTY5N1oiIGZpbGw9IiMxNDc0QkQiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05IDkuNzVDOC42Njg0OCA5Ljc1IDguMzUwNTQgOS44ODE3IDguMTE2MTIgMTAuMTE2MUM3Ljg4MTcgMTAuMzUwNSA3Ljc1IDEwLjY2ODUgNy43NSAxMVYxMkM3Ljc1IDEyLjQxNDIgNy40MTQyMSAxMi43NSA3IDEyLjc1QzYuNTg1NzkgMTIuNzUgNi4yNSAxMi40MTQyIDYuMjUgMTJWMTFDNi4yNSAxMC4yNzA3IDYuNTM5NzMgOS41NzExOCA3LjA1NTQ2IDkuMDU1NDZDNy41NzExOCA4LjUzOTczIDguMjcwNjUgOC4yNSA5IDguMjVIMTlDMTkuNzI5MyA4LjI1IDIwLjQyODggOC41Mzk3MyAyMC45NDQ1IDkuMDU1NDZDMjEuNDYwMyA5LjU3MTE4IDIxLjc1IDEwLjI3MDcgMjEuNzUgMTFWMTlDMjEuNzUgMTkuNzI5MyAyMS40NjAzIDIwLjQyODggMjAuOTQ0NSAyMC45NDQ1QzIwLjQyODggMjEuNDYwMyAxOS43MjkzIDIxLjc1IDE5IDIxLjc1SDlDOC4yNzA2NSAyMS43NSA3LjU3MTE4IDIxLjQ2MDMgNy4wNTU0NiAyMC45NDQ1QzYuNTM5NzMgMjAuNDI4OCA2LjI1IDE5LjcyOTMgNi4yNSAxOVYxOEM2LjI1IDE3LjU4NTggNi41ODU3OSAxNy4yNSA3IDE3LjI1QzcuNDE0MjEgMTcuMjUgNy43NSAxNy41ODU4IDcuNzUgMThWMTlDNy43NSAxOS4zMzE1IDcuODgxNyAxOS42NDk1IDguMTE2MTIgMTkuODgzOUM4LjM1MDU0IDIwLjExODMgOC42Njg0OCAyMC4yNSA5IDIwLjI1SDE5QzE5LjMzMTUgMjAuMjUgMTkuNjQ5NSAyMC4xMTgzIDE5Ljg4MzkgMTkuODgzOUMyMC4xMTgzIDE5LjY0OTUgMjAuMjUgMTkuMzMxNSAyMC4yNSAxOVYxMUMyMC4yNSAxMC42Njg1IDIwLjExODMgMTAuMzUwNSAxOS44ODM5IDEwLjExNjFDMTkuNjQ5NSA5Ljg4MTcgMTkuMzMxNSA5Ljc1IDE5IDkuNzVIOVoiIGZpbGw9IiMxNDc0QkQiLz4KPC9zdmc+Cg==
          action: *associate

        - label: >-
            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.HEADER_BTN
          icon: >-
            data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMi42NzM2IDYuMjQ5NzZDMTIuNDUxNiA2LjI1MDA0IDEyLjIzNDYgNi4zMTYgMTIuMDUgNi40MzkzNUMxMS44NjUgNi41NjI5NyAxMS43MjA4IDYuNzM4NjcgMTEuNjM1NyA2Ljk0NDI0QzExLjU1MDUgNy4xNDk4IDExLjUyODMgNy4zNzYgMTEuNTcxNyA3LjU5NDIzQzExLjYxNTEgNy44MTI0NiAxMS43MjIyIDguMDEyOTIgMTEuODc5NiA4LjE3MDI1QzEyLjAzNjkgOC4zMjc1OSAxMi4yMzczIDguNDM0NzMgMTIuNDU1NiA4LjQ3ODE0QzEyLjY3MzggOC41MjE1NSAxMi45IDguNDk5MjcgMTMuMTA1NiA4LjQxNDEyQzEzLjMxMTEgOC4zMjg5NyAxMy40ODY4IDguMTg0NzggMTMuNjEwNSA3Ljk5OTc3QzEzLjczNDEgNy44MTQ3NyAxMy44IDcuNTk3MjYgMTMuOCA3LjM3NDc2TDEzLjggNy4zNzI3NkMxMy43OTkzIDcuMDc1MTcgMTMuNjgwNyA2Ljc4OTk5IDEzLjQ3MDMgNi41Nzk1NUMxMy4yNjAyIDYuMzY5NDYgMTIuOTc1NiA2LjI1MDkzIDEyLjY3ODUgNi4yNDk3NiIgZmlsbD0iIzIyMjIyMiIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTE2LjI2MDEgMy43NDM1QzE0LjI3MzEgMS43NTIxOCAxMS4wNTE5IDEuNzUyMTcgOS4wNjQ5NiAzLjc0MzQ1QzcuNTk4MTUgNS4yMTM3NSA3LjIxODY1IDcuMzU5NTcgNy45MjI5NCA5LjE4OTM0QzguMDI5MzIgOS40NjU3MiA3Ljk2MzEgOS43Nzg4MyA3Ljc1MzkzIDkuOTg4NDhMMi4yNSAxNS41MDQ5VjE3Ljc0OThINC40ODY3TDUuNDIyIDE2LjgxMTdWMTUuMjg1N0M1LjQyMiAxNC44NzE1IDUuNzU3NzkgMTQuNTM1NyA2LjE3MiAxNC41MzU3SDYuODg3VjEzLjgxNjhDNi44ODcgMTMuNDAyNSA3LjIyMjc5IDEzLjA2NjggNy42MzcgMTMuMDY2OEg5LjE1NzkxTDkuOTY4MTUgMTIuMjU0OUMxMC4xODAxIDEyLjA0MjUgMTAuNDk4MyAxMS45NzY5IDEwLjc3NyAxMi4wODgyQzEyLjYxMDYgMTIuODIgMTQuNzc4IDEyLjQ0MzggMTYuMjYwMyAxMC45NTk4TTYuOTIyIDE2LjAzNTdINy42MzdDOC4wNTEyMSAxNi4wMzU3IDguMzg3IDE1LjcgOC4zODcgMTUuMjg1N1YxNC41NjY4SDkuNDY5QzkuNjY4MTYgMTQuNTY2OCA5Ljg1OTE1IDE0LjQ4NzUgOS45OTk4NCAxNC4zNDY2TDEwLjY5NTIgMTMuNjQ5OEMxMi45NTc5IDE0LjM1NzQgMTUuNTI2NyAxMy44MTY4IDE3LjMyMTYgMTIuMDE5OEMxOS44OTM1IDkuNDQxMSAxOS44OTQxIDUuMjYxODMgMTcuMzIxOSAyLjY4NEMxNC43NDg5IDAuMTA1MzMzIDEwLjU3NjEgMC4xMDUzMzMgOC4wMDMwOSAyLjY4NEM2LjIyNDY2IDQuNDY2NjUgNS42ODQ5NyA3LjAwOTQzIDYuMzYyNSA5LjI1OTMzTDAuOTY5MDY5IDE0LjY2NUMwLjgyODc4NCAxNC44MDU2IDAuNzUgMTQuOTk2MSAwLjc1IDE1LjE5NDdWMTguNDk5OEMwLjc1IDE4LjkxNCAxLjA4NTc5IDE5LjI0OTggMS41IDE5LjI0OThINC43OThDNC45OTcyOSAxOS4yNDk4IDUuMTg4MzkgMTkuMTcwNCA1LjMyOTEgMTkuMDI5M0w2LjcwMzEgMTcuNjUxM0M2Ljg0MzI4IDE3LjUxMDcgNi45MjIgMTcuMzIwMyA2LjkyMiAxNy4xMjE3VjE2LjAzNTdaTTE2LjI2MDEgMy43NDM1QzE4LjI0NzggNS43MzU1NSAxOC4yNDggOC45NjY0MyAxNi4yNjAzIDEwLjk1OThMMTYuMjYwMSAzLjc0MzVaIiBmaWxsPSIjMTQ3NEJEIi8+Cjwvc3ZnPgo=
          action: *createKey


#        - label: >-
#            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.ACTIONS.BTN_LABEL.CHANGE_PASSWORD
#          icon: >-
#            data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMjEiIHZpZXdCb3g9IjAgMCAyMSAyMSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik01LjcwNTA1IDUuMjkwNUM1LjUxNzYzIDUuMTA0MzggNS4yNjQxOSA0Ljk5OTkgNSA0Ljk5OTlDNC43MzUyMSA0Ljk5OTkgNC40ODEyMiA1LjEwNDg2IDQuMjkzNjcgNS4yOTE3N0w0LjI5Mjc4IDUuMjkyNjZDNC4xNTI5IDUuNDMyNTMgNC4wNTc2NCA1LjYxMDc1IDQuMDE5MDQgNS44MDQ3N0MzLjk4MDQ1IDUuOTk4NzggNC4wMDAyNSA2LjE5OTg5IDQuMDc1OTUgNi4zODI2NUM0LjE1MTY1IDYuNTY1NDEgNC4yNzk4NSA2LjcyMTYyIDQuNDQ0MzIgNi44MzE1MkM0LjYwODggNi45NDE0MyA0LjgwMjE4IDcuMDAwMDkgNSA3LjAwMDA5QzUuMTk3ODIgNy4wMDAwOSA1LjM5MTIgNi45NDE0MyA1LjU1NTY4IDYuODMxNTJDNS43MjAxNSA2LjcyMTYyIDUuODQ4MzUgNi41NjU0MSA1LjkyNDA1IDYuMzgyNjVDNS45OTk3NSA2LjE5OTg5IDYuMDE5NTUgNS45OTg3OCA1Ljk4MDk2IDUuODA0NzdDNS45NDIzNiA1LjYxMDc1IDUuODQ3MSA1LjQzMjUzIDUuNzA3MjIgNS4yOTI2NiIgZmlsbD0iIzE0NzRCRCIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTIuNzUgMS41QzIuMDU2NjUgMS41IDEuNSAyLjA2MTc3IDEuNSAyLjc1VjguNzVDMS41IDkuNDQzMzUgMi4wNjE3NyAxMCAyLjc1IDEwSDcuNzVDOC4xNjQyMSAxMCA4LjUgMTAuMzM1OCA4LjUgMTAuNzVDOC41IDExLjE2NDIgOC4xNjQyMSAxMS41IDcuNzUgMTEuNUgyLjc1QzEuMjM4MjMgMTEuNSAwIDEwLjI3NjcgMCA4Ljc1VjIuNzVDMCAxLjIzODIzIDEuMjIzMzUgMCAyLjc1IDBIMTYuNzVDMTguMjYxOCAwIDE5LjUgMS4yMjMzNSAxOS41IDIuNzVWNS43NUMxOS41IDYuMTY0MjEgMTkuMTY0MiA2LjUgMTguNzUgNi41QzE4LjMzNTggNi41IDE4IDYuMTY0MjEgMTggNS43NVYyLjc1QzE4IDIuMDU2NjUgMTcuNDM4MiAxLjUgMTYuNzUgMS41SDIuNzVaIiBmaWxsPSIjMTQ3NEJEIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMTAuNzA0NiA1LjI5MDVDMTAuNTE3MSA1LjEwNDM4IDEwLjI2MzcgNC45OTk5IDkuOTk5NSA0Ljk5OTlDOS43MzQ3MSA0Ljk5OTkgOS40ODA3MiA1LjEwNDg2IDkuMjkzMTcgNS4yOTE3N0w5LjI5MjI4IDUuMjkyNjZDOS4xNTI0MSA1LjQzMjUzIDkuMDU3MTQgNS42MTA3NCA5LjAxODU0IDUuODA0NzdDOC45Nzk5NCA1Ljk5ODc5IDguOTk5NzUgNi4xOTk4OSA5LjA3NTQ1IDYuMzgyNjVDOS4xNTExNSA2LjU2NTQxIDkuMjc5MzQgNi43MjE2MiA5LjQ0MzgzIDYuODMxNTJDOS42MDgzMSA2Ljk0MTQzIDkuODAxNjggNy4wMDAwOSA5Ljk5OTUgNy4wMDAwOUMxMC4xOTczIDcuMDAwMDkgMTAuMzkwNyA2Ljk0MTQzIDEwLjU1NTIgNi44MzE1MkMxMC43MTk3IDYuNzIxNjIgMTAuODQ3OCA2LjU2NTQyIDEwLjkyMzYgNi4zODI2NUMxMC45OTkzIDYuMTk5ODkgMTEuMDE5MSA1Ljk5ODc4IDEwLjk4MDUgNS44MDQ3N0MxMC45NDE5IDUuNjEwNzUgMTAuODQ2NiA1LjQzMjUzIDEwLjcwNjcgNS4yOTI2NiIgZmlsbD0iIzE0NzRCRCIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTE1LjcwNTEgNS4yOTA1QzE1LjUxNzYgNS4xMDQzOCAxNS4yNjQyIDQuOTk5OSAxNSA0Ljk5OTlDMTQuNzM1MiA0Ljk5OTkgMTQuNDgxMiA1LjEwNDg1IDE0LjI5MzcgNS4yOTE3N0wxNC4yOTI4IDUuMjkyNjZDMTQuMTUyOSA1LjQzMjUzIDE0LjA1NzYgNS42MTA3NSAxNC4wMTkgNS44MDQ3N0MxMy45ODA0IDUuOTk4OCAxNC4wMDAzIDYuMTk5OSAxNC4wNzYgNi4zODI2NUMxNC4xNTE2IDYuNTY1NCAxNC4yNzk4IDYuNzIxNjEgMTQuNDQ0MyA2LjgzMTUyQzE0LjYwODggNi45NDE0MyAxNC44MDIyIDcuMDAwMDkgMTUgNy4wMDAwOUMxNS4xOTc4IDcuMDAwMDkgMTUuMzkxMiA2Ljk0MTQzIDE1LjU1NTcgNi44MzE1MkMxNS43MjAyIDYuNzIxNjEgMTUuODQ4NCA2LjU2NTQgMTUuOTI0IDYuMzgyNjVDMTUuOTk5NyA2LjE5OTkgMTYuMDE5NiA1Ljk5ODggMTUuOTgxIDUuODA0NzdDMTUuOTQyNCA1LjYxMDc1IDE1Ljg0NzEgNS40MzI1MyAxNS43MDcyIDUuMjkyNjYiIGZpbGw9IiMxNDc0QkQiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNS42ODkxIDguMjUwMDNDMTYuNzYxMSA4LjI0NjM5IDE3LjgwNjQgOC41ODQ0IDE4LjY3MzMgOS4yMTUwMUMxOS41NDAyIDkuODQ1NjIgMjAuMTgzNiAxMC43MzYgMjAuNTEwMiAxMS43NTcxQzIwLjgzNjkgMTIuNzc4MSAyMC44Mjk3IDEzLjg3NjYgMjAuNDg5NyAxNC44OTMzQzIwLjE0OTggMTUuOTEgMTkuNDk0NyAxNi43OTE5IDE4LjYxOTcgMTcuNDExMUMxNy43NDUxIDE4LjAyOTkgMTYuNjk2MyAxOC4zNTQyIDE1LjYyNTEgMTguMzM3QzE1LjI1NSAxOC4zMzI2IDE0Ljg4NyAxOC4yODYzIDE0LjUyODMgMTguMTk5M0wxMi41MjEyIDIwLjIxMDZDMTIuNTIwNyAyMC4yMTEgMTIuNTIwMyAyMC4yMTE0IDEyLjUxOTkgMjAuMjExOEMxMi4zNTA1IDIwLjM4MjQgMTIuMTQ5MSAyMC41MTc4IDExLjkyNzEgMjAuNjEwMkMxMS43MDQ5IDIwLjcwMjcgMTEuNDY2NiAyMC43NTAyIDExLjIyNTkgMjAuNzVIMTAuMDc4NkM5LjU5MzYgMjAuNzUgOS4xMjg0OSAyMC41NTczIDguNzg1NTcgMjAuMjE0NEM4LjQ0MjY1IDE5Ljg3MTUgOC4yNSAxOS40MDY0IDguMjUgMTguOTIxNEw4LjI1IDE3Ljc3NzRDOC4yNTA5NSAxNy4yOTQ0IDguNDQyMjMgMTYuODMxMiA4Ljc4MjM4IDE2LjQ4ODNMMTAuODAwNSAxNC40NjZDMTAuNTg5OSAxMy41ODQ4IDEwLjYyIDEyLjY2MDEgMTAuODkxOSAxMS43ODk3QzExLjIxMTYgMTAuNzY2NSAxMS44NDg5IDkuODcxNzIgMTIuNzExNSA5LjIzNTI0QzEzLjU3NDEgOC41OTg3NiAxNC42MTcxIDguMjUzNjcgMTUuNjg5MSA4LjI1MDAzWk0xNy43OTA5IDEwLjQyOEMxNy4xODE4IDkuOTg0OTUgMTYuNDQ3NCA5Ljc0NzQ3IDE1LjY5NDIgOS43NTAwMkMxNC45NDEgOS43NTI1OCAxNC4yMDgyIDkuOTk1MDQgMTMuNjAyMSAxMC40NDIyQzEyLjk5NjEgMTAuODg5NCAxMi41NDgyIDExLjUxODEgMTIuMzIzNiAxMi4yMzdDMTIuMDk5IDEyLjk1NTkgMTIuMTA5MyAxMy43Mjc3IDEyLjM1MyAxNC40NDA0QzEyLjM3OTcgMTQuNTE4NSAxMi4zOTMzIDE0LjYwMDUgMTIuMzkzMyAxNC42ODMxQzEyLjM5MzMgMTQuODgxNyAxMi4zMTQ1IDE1LjA3MjMgMTIuMTc0MiAxNS4yMTI5TDkuODQ3MzggMTcuNTQ0NkM5Ljg0NzE5IDE3LjU0NDggOS44NDc1NyAxNy41NDQ0IDkuODQ3MzggMTcuNTQ0NkM5Ljc4NTY0IDE3LjYwNzEgOS43NTAzMSAxNy42OTIgOS43NSAxNy43Nzk5VjE4LjkyMTRDOS43NSAxOS4wMDg2IDkuNzg0NjIgMTkuMDkyMSA5Ljg0NjI0IDE5LjE1MzhDOS45MDc4NSAxOS4yMTU0IDkuOTkxNDIgMTkuMjUgMTAuMDc4NiAxOS4yNUMxMC4wNzg2IDE5LjI1IDEwLjA3ODYgMTkuMjUgMTAuMDc4NiAxOS4yNUgxMS4yMjU5QzExLjI2ODQgMTkuMjUwMSAxMS4zMTE1IDE5LjI0MTcgMTEuMzUwOCAxOS4yMjUzQzExLjM5IDE5LjIwOSAxMS40MjU3IDE5LjE4NSAxMS40NTU2IDE5LjE1NDhMMTEuNDU3NSAxOS4xNTI5TDEzLjc4MTEgMTYuODI0NUMxMy45ODQ5IDE2LjYyMDMgMTQuMjg3NiAxNi41NTExIDE0LjU1OTggMTYuNjQ2NEMxNC45MDg1IDE2Ljc2ODQgMTUuMjc0NyAxNi44MzI5IDE1LjY0NDEgMTYuODM3MUwxNS42NDc4IDE2LjgzNzJDMTYuNDAwOSAxNi44NDk2IDE3LjEzODQgMTYuNjIxNyAxNy43NTMyIDE2LjE4NjdDMTguMzY4MSAxNS43NTE2IDE4LjgyODMgMTUuMTMyIDE5LjA2NzEgMTQuNDE3NkMxOS4zMDYgMTMuNzAzMyAxOS4zMTEgMTIuOTMxNSAxOS4wODE2IDEyLjIxNDFDMTguODUyMSAxMS40OTY3IDE4LjQgMTAuODcxMSAxNy43OTA5IDEwLjQyOFoiIGZpbGw9IiMxNDc0QkQiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNi40NTUyIDEyLjU0MDZDMTYuMjY3OCAxMi4zNTQ1IDE2LjAxNDQgMTIuMjUgMTUuNzUwMiAxMi4yNUMxNS40ODU0IDEyLjI1IDE1LjIzMTQgMTIuMzU1IDE1LjA0MzkgMTIuNTQxOUwxNS4wNDMgMTIuNTQyOEMxNC45MDMxIDEyLjY4MjYgMTQuODA3OCAxMi44NjA4IDE0Ljc2OTIgMTMuMDU0OUMxNC43MzA2IDEzLjI0ODkgMTQuNzUwNCAxMy40NSAxNC44MjYxIDEzLjYzMjdDMTQuOTAxOCAxMy44MTU1IDE1LjAzIDEzLjk3MTcgMTUuMTk0NSAxNC4wODE2QzE1LjM1OSAxNC4xOTE1IDE1LjU1MjQgMTQuMjUwMiAxNS43NTAyIDE0LjI1MDJDMTUuOTQ4IDE0LjI1MDIgMTYuMTQxNCAxNC4xOTE1IDE2LjMwNTkgMTQuMDgxNkMxNi40NzAzIDEzLjk3MTcgMTYuNTk4NSAxMy44MTU1IDE2LjY3NDIgMTMuNjMyN0MxNi43NDk5IDEzLjQ1IDE2Ljc2OTcgMTMuMjQ4OSAxNi43MzExIDEzLjA1NDlDMTYuNjkyNSAxMi44NjA4IDE2LjU5NzMgMTIuNjgyNiAxNi40NTc0IDEyLjU0MjgiIGZpbGw9IiMxNDc0QkQiLz4KPC9zdmc+Cg==
#          idIdentifier: change_password_btn
#          action:
#            verb: put
#            service: deployment
#            errorMessage: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.CONFIRM_PASSWORD_PLACEHOLDER.SUCCESS_MESSAGE
#            url: >-
#              /web/kms/{{id}}/changepassword
#            modalData:
#              - password
#              - confirmPassword
#            type: changepassword
#            modal:
#              enableFormValidation: true
#              button:
#                - label: PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.CONFIRM_BTN
#                  skin: primary
#                - label: PROVISIONING.DEPLOYMENT_MODAL.DELETE.BUTTON_CANCEL
#                  skin: primary
#              title: PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.TITLE
#              widget:
#                - layout: form
#                  description: >-
#                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.PARAGRAPH
#                  elements:
#                    - summaryType: inputValue
#                      label: >-
#                        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.PASSWORD_TEXT
#                      input:
#                        key: password
#                        type: password
#                        showPasswordBtn: true
#                        required: true
#                        placeholder: >-
#                          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.PASSWORD_PLACEHOLDER
#                        minLength: 8
#                        maxLength: 20
#                        pattern:
#                          - pattern: '^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!#$%&()*+,-./:;=?@[\\\\]\\\\\\\\_{|}])[A-Za-z0-9!#$%&()*+,-./:;=?@[\\\\]\\\\\\\\_{|}]{7,20}$'
#                        patternInfo: >-
#                          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.FILL_INFO_PASSWORD
#                        errors:
#                          required: >-
#                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.ERRORS_MESSAGE.REQUIRED
#                          pattern: >-
#                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.ERRORS_MESSAGE.PATTERN
#                          minlength: >-
#                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.ERRORS_MESSAGE.MINLENGTH
#
#                    - summaryType: inputValue
#                      label: >-
#                        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.CONFIRM_PASSWORD_TEXT
#                      input:
#                        key: confirmPassword
#                        type: password
#                        showPasswordBtn: true
#                        required: true
#                        minLength: 8
#                        maxLength: 20
#                        placeholder: >-
#                          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.CONFIRM_PASS_PLACEHOLDER
#                        pattern:
#                          - pattern: '^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!#$%&()*+,-./:;=?@[\\\\]\\\\\\\\_{|}])[A-Za-z0-9!#$%&()*+,-./:;=?@[\\\\]\\\\\\\\_{|}]{7,20}$'
#                        errors:
#                          required: >-
#                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.ERRORS_MESSAGE.REQUIRED
#                          pattern: >-
#                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.ERRORS_MESSAGE.PATTERN
#                          minlength: >-
#                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.ERRORS_MESSAGE.MINLENGTH
#                          passwordMismatch: >-
#                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CHANGE_PASSWORD.ERRORS_MESSAGE.PASSWORD_MISMATCH
#            messages: >-
#              PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.ACTION_MESSAGES.EDIT.MESSAGE

        - label: >-
            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.ACTIONS.BTN_LABEL.DELETE
          icon: >-
            data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTkiIHZpZXdCb3g9IjAgMCAxNiAxOSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMy4yNSA0LjAwMkMxMy4yNSAzLjU4Nzc5IDEzLjU4NTggMy4yNTIgMTQgMy4yNTJIMTVDMTUuNDE0MiAzLjI1MiAxNS43NSAzLjU4Nzc5IDE1Ljc1IDQuMDAyQzE1Ljc1IDQuNDE2MjEgMTUuNDE0MiA0Ljc1MiAxNSA0Ljc1MkgxNEMxMy41ODU4IDQuNzUyIDEzLjI1IDQuNDE2MjEgMTMuMjUgNC4wMDJaIiBmaWxsPSIjMTQ3NEJEIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNSA3LjE5MkM1LjQxNDIxIDcuMTkyIDUuNzUgNy41Mjc3OSA1Ljc1IDcuOTQyVjE0LjAwMkM1Ljc1IDE0LjQxNjIgNS40MTQyMSAxNC43NTIgNSAxNC43NTJDNC41ODU3OSAxNC43NTIgNC4yNSAxNC40MTYyIDQuMjUgMTQuMDAyVjcuOTQyQzQuMjUgNy41Mjc3OSA0LjU4NTc5IDcuMTkyIDUgNy4xOTJaIiBmaWxsPSIjMTQ3NEJEIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNOCA2LjAzMkM4LjQxNDIxIDYuMDMyIDguNzUgNi4zNjc3OSA4Ljc1IDYuNzgyVjE1LjA1MkM4Ljc1IDE1LjQ2NjIgOC40MTQyMSAxNS44MDIgOCAxNS44MDJDNy41ODU3OSAxNS44MDIgNy4yNSAxNS40NjYyIDcuMjUgMTUuMDUyVjYuNzgyQzcuMjUgNi4zNjc3OSA3LjU4NTc5IDYuMDMyIDggNi4wMzJaIiBmaWxsPSIjMTQ3NEJEIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMTEgNy4xOTJDMTEuNDE0MiA3LjE5MiAxMS43NSA3LjUyNzc5IDExLjc1IDcuOTQyVjE0LjAwMkMxMS43NSAxNC40MTYyIDExLjQxNDIgMTQuNzUyIDExIDE0Ljc1MkMxMC41ODU4IDE0Ljc1MiAxMC4yNSAxNC40MTYyIDEwLjI1IDE0LjAwMlY3Ljk0MkMxMC4yNSA3LjUyNzc5IDEwLjU4NTggNy4xOTIgMTEgNy4xOTJaIiBmaWxsPSIjMTQ3NEJEIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNS42OSAwLjI1TDEwLjMxIDAuMjVDMTAuNjgwNyAwLjI1MDEzMSAxMS4wNDIxIDAuMzY3OTg3IDExLjM0MTUgMC41ODY1NzZDMTEuNjQwOSAwLjgwNTE2NSAxMS44NjMyIDEuMTEzMTkgMTEuOTc2MyAxLjQ2NjI1TDEyLjcxNDMgMy43NzEzMUMxMi44NDA2IDQuMTY1NzkgMTIuNjIzMiA0LjU4Nzk4IDEyLjIyODcgNC43MTQyOEMxMS44MzQyIDQuODQwNTkgMTEuNDEyIDQuNjIzMTggMTEuMjg1NyA0LjIyODY5TDEwLjU0NzcgMS45MjM3NUMxMC41MzE2IDEuODczMzEgMTAuNDk5OCAxLjgyOTMxIDEwLjQ1NzEgMS43OTgwOEMxMC40MTQ0IDEuNzY2OTEgMTAuMzYyOSAxLjc1MDA3IDEwLjMxIDEuNzVINS42OTAyNkM1LjYzNzQgMS43NTAwNyA1LjU4NTY1IDEuNzY2OTEgNS41NDI5NCAxLjc5ODA4QzUuNTAwMTkgMS44MjkzIDUuNDY4NDQgMS44NzMyOCA1LjQ1MjI4IDEuOTIzNjlMNC43MTQyOCA0LjIyODY5QzQuNTg3OTggNC42MjMxOCA0LjE2NTc5IDQuODQwNTkgMy43NzEzMSA0LjcxNDI4QzMuMzc2ODIgNC41ODc5OCAzLjE1OTQxIDQuMTY1NzkgMy4yODU3MiAzLjc3MTMxTDQuMDIzNzIgMS40NjYzMUM0LjEzNjc5IDEuMTEzMjUgNC4zNTkwNyAwLjgwNTE2NSA0LjY1ODQ5IDAuNTg2NTc2QzQuOTU3OTEgMC4zNjc5ODcgNS4zMTkyOCAwLjI1MDEzMSA1LjY5IDAuMjVaIiBmaWxsPSIjMTQ3NEJEIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMC4yNSA0LjAwMkMwLjI1IDMuNTg3NzkgMC41ODU3ODYgMy4yNTIgMSAzLjI1MkgyQzIuNDE0MjEgMy4yNTIgMi43NSAzLjU4Nzc5IDIuNzUgNC4wMDJDMi43NSA0LjQxNjIxIDIuNDE0MjEgNC43NTIgMiA0Ljc1MkgxQzAuNTg1Nzg2IDQuNzUyIDAuMjUgNC40MTYyMSAwLjI1IDQuMDAyWiIgZmlsbD0iIzE0NzRCRCIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTEuMjUgNEMxLjI1IDMuNTg1NzkgMS41ODU3OSAzLjI1IDIgMy4yNUgxNEMxNC4xOTg5IDMuMjUgMTQuMzg5NyAzLjMyOTAyIDE0LjUzMDMgMy40Njk2N0MxNC42NzEgMy42MTAzMiAxNC43NSAzLjgwMTA5IDE0Ljc1IDRMMTQuNzUgMTUuOTk1N0MxNC43NSAxNy41MTQgMTMuNTE5NSAxOC43NDUgMTIuMDAxMiAxOC43NDU3TDQuMDAxMTcgMTguNzQ5MUMyLjQ4MTkyIDE4Ljc0OTggMS4yNDk5OCAxNy41MTg0IDEuMjQ5OTggMTUuOTk5MUwxLjI1IDRaTTIuNzUgNC43NUwyLjc0OTk4IDE1Ljk5OTFDMi43NDk5OCAxNi42ODk3IDMuMzA5OTYgMTcuMjQ5NCA0LjAwMDUyIDE3LjI0OTFMMTIuMDAwNSAxNy4yNDU3QzEyLjY5MDcgMTcuMjQ1NCAxMy4yNSAxNi42ODU4IDEzLjI1IDE1Ljk5NTdMMTMuMjUgNC43NUgyLjc1WiIgZmlsbD0iIzE0NzRCRCIvPgo8L3N2Zz4K
          action:
            verb: delete
            service: deployment
            url: >-
              /web/{{deployment.typology.id }}/{{ id }}
            queryParams:
              - nested
            type: delete
            modal:
              button:
                - label: PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.DELETE.BUTTON_DELETE
                  skin: danger
                - label: PROVISIONING.DEPLOYMENT_MODAL.DELETE.BUTTON_CANCEL
                  skin: primary
              title: PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_DELETE.TITLE
              keyword: true
              widget:
                - layout: paragraph
                  description: >-
                    PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.DELETE.PARAGRAPH
                  listStyle: dots
                  list: "{{ name }}"
                  info:
                    text: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MODALS.DELETE.DISCLAIMER
                - layout: conditional
                  if: "{{ nestedResources }}"
                  then:
                    - layout: message
                      type: warning
                      description: PROVISIONING_FILE.PROVISIONING.DEPLOYMENT_MODAL.DELETE.BANNER.MESSAGE
                      direction: vertical
                    - layout: form
                      elements:
                        - paragraph: PROVISIONING_FILE.PROVISIONING.DEPLOYMENT_MODAL.DELETE.RADIO_LABEL
                          input:
                            key: nested
                            type: radio
                            required: true
                            selected: true
                            radioList:
                              - label: >-
                                  PROVISIONING_FILE.PROVISIONING.DEPLOYMENT_MODAL.DELETE.OPTION_1
                                value: true
                                actionValue:
                                  captchaKey: >-
                                    PROVISIONING_FILE.PROVISIONING.DEPLOYMENT_MODAL.MULTIPLE_DELETE.KEYWORD_OPTION_1
                              - label: >-
                                  PROVISIONING_FILE.PROVISIONING.DEPLOYMENT_MODAL.DELETE.OPTION_2
                                value: false
                                actionValue:
                                  captchaKey: >-
                                    PROVISIONING_FILE.PROVISIONING.DEPLOYMENT_MODAL.MULTIPLE_DELETE.KEYWORD_OPTION_2
                                messages: >-
                                  PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.ACTION_MESSAGES.DELETE.MESSAGE
                                param:
                                  name: "{{ name }}"
            messages: >-
              PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.ACTION_MESSAGES.DELETE.MESSAGE
            messagesNested: >-
              PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.ACTION_MESSAGES.DELETE_NESTED.MESSAGE
            param:
              name: "{{ name }}"

    costList:
      labelCost: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.COSTS
      valueCost: "{{ totalPrice }}"
      currency: "{{ currency }}"
      labelPricing: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.PRICING_LABEL
      valuePricing: "HOUR"
    widget:
      - layout: tabs
        tabData:
          - tabKey: services
            tabTitle: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TITLE
            widget:
              - layout: header
                actions:
                  - label: >-
                      PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.ACTIONS.BTN_LABEL.CONNECT
                    skin: primary
                    contentStart:
                      symbol: add
                    action: *associate

              - layout: table
                tableTemplateId: kmsServices
                deploymentId: '{{ id }}'

          - tabKey: keys
            tabTitle: >-
              PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.TITLE
            widget:
              - layout: header
                actions:
                  - label: >-
                      PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.HEADER_BTN
                    skin: primary
                    action: *createKey

              - layout: table
                tableTemplateId: kmsKeys
                deploymentId: '{{ id }}'

          - tabKey: plan
            bgColor: white
            padding: 1
            tabTitle: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.PLAN.TITLE
            widget:
              - layout: paragraph
                title:
                  label: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.PLAN.KMS_COST

              - layout: columnText
                paddingBottom: true
                data:
                  leftText: 'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.PLAN.KMS_COST'
                  minDigitsPriceRightPrefix: 5
                  maxDigitsPriceRightPrefix: 5
                  rightCurrency: EUR
                  colorRight: 'text-blue'
                  rightTextWeigh: 'bold'
                  rightTextPrefix: '{{ kmsPrice }}'
                  rightText: '/'
                  rightTextSuffix: 'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.PRICING_PLAN.PRICE.HOUR_WITHOUT_CURRENCY'


              - layout: paragraph
                title:
                  label: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.PLAN.SERVICE_COST_HEADER

              - layout: columnText
                paddingBottom: true
                data:
                  leftText: 'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.PLAN.SERVICE_COST'
                  minDigitsPriceRightPrefix: 5
                  maxDigitsPriceRightPrefix: 5
                  rightCurrency: EUR
                  rightTextWeigh: 'bold'
                  rightTextPrefix: '{{ servicesPrice }}'
                  rightText: '/'
                  rightTextSuffix: 'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.PRICING_PLAN.PRICE.HOUR_WITHOUT_CURRENCY'


              - layout: columnText
                paddingBottom: true
                data:
                  leftText: 'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.PLAN.PRICE_LABEL'
                  leftTextWeigh: 'bold'
                  rightCurrency: EUR
                  minDigitsPriceRightPrefix: 5
                  maxDigitsPriceRightPrefix: 5
                  colorRight: 'text-blue'
                  rightTextWeigh: 'bold'
                  rightTextPrefix: '{{ totalPrice }}'
                  rightText: '/'
                  rightTextSuffix: 'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.PRICING_PLAN.PRICE.HOUR_WITHOUT_CURRENCY'


              - layout: columnText
                paddingBottom: true
                data:
                  leftText: 'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.PLAN.MONTH_PROJECTION'
                  leftTextWeigh: 'bold'
                  rightCurrency: EUR
                  minDigitsPriceRightPrefix: 5
                  maxDigitsPriceRightPrefix: 5
                  colorRight: 'text-blue'
                  rightTextWeigh: 'bold'
                  rightTextPrefix: '{{ monthlyTotalPrice }}'
                  rightText: '/'
                  rightTextSuffix: 'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.PRICING_PLAN.PRICE.MONTH_WITHOUT_CURRENCY'

          - tabKey: auditing
            tabTitle: >-
              PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.MONITORING.TITLE
            widget:
              - layout: mfe
                app: cmpAuditing
                module: Component
                component: Auditing
                data:
                  dataSection: 'kms'
                  deploymentId: '{{ id }}'

          - tabKey: folders
            tabTitle: >-
              PROVISIONING_FILE.PROVISIONING.FOLDER.EXTERNAL_TAB.TAB_TITLE
            widget:
              - layout: header
                actions:
                  - label: >-
                      PROVISIONING_FILE.PROVISIONING.FOLDER.EXTERNAL_TAB.CREATE_BTN
                    kind: outline
                    skin: primary
                    action: *createFolder
                  - label: >-
                      PROVISIONING_FILE.PROVISIONING.FOLDER.EXTERNAL_TAB.CONNECT_BTN
                    skin: primary
                    action: *connectFolder

              - layout: table
                tableTemplateId: connectedFolders
                deploymentId: '{{ id }}'
                typologyId: kms

      - width: 1.2
`;

  kmsServiceTable = {
    _id: {
      $oid: '66a20313890dafd3d177da99'
    },
    entity: 'kmsServices',
    api: {
      verb: 'get',
      service: 'deployment',
      endpoint: '/web/kms/{deploymentId}/services',
      parameters: {
        page: 0,
        externalPaging: true,
        limit: 8,
        filters: [],
        orders: [],
        search: '',
        dataLimits: [
          {
            name: '8',
            Value: 8
          },
          {
            name: '15',
            Value: 15
          },
          {
            name: '25',
            Value: 25
          },
          {
            name: '50',
            Value: 50
          }
        ]
      }
    },
    filters: {
      data: [
        {
          key: 'creationDate',
          name: 'PROVISIONING.MANAGE.STORAGE.BLOCK_STORAGE.DETAIL.VOLUMES_TABLE.COLUMN.DATE',
          path: 'creationDate',
          type: 'datetime',
          nameTranslate: true,
          filter_type: 'calendar',
          filter_function: 'between',
          filter_options: {
            items: {
              endPoint: null,
              data: [
                {
                  key: '1',
                  name: 'calendar',
                  nameTranslate: false,
                  disabled: true,
                  manageType: null,
                  type: 'calendar'
                }
              ]
            },
            valueSelected: null,
            searchable: false,
            clearable: false,
            multiple: false,
            placeholder: 'FILTER_TABLE.CALENDAR_PLACEHOLDER',
            state: 'default',
            singleDatePicker: null,
            isDisabled: false
          },
          readFE: true
        },
        {
          key: 'status',
          name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.COLUMN.STATUS',
          path: 'status',
          type: 'string_array',
          nameTranslate: true,
          filter_type: 'select',
          filter_function: 'eq',
          filter_options: {
            items: {
              endpoint: '/web/kms/{deploymentId}/services/select?field=status',
              verb: 'get',
              service: 'deployment',
              data: []
            },
            valueSelected: null,
            searchable: false,
            clearable: false,
            multiple: false,
            placeholder: 'FILTER_TABLE.SELECT_FILTER',
            state: null,
            singleDatePicker: null,
            isDisabled: null
          },
          readFE: true,
          crowdinBase:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.STATE'
        },
        {
          key: 'type',
          name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.COLUMN.TYPE',
          path: 'type',
          type: 'string_array',
          nameTranslate: true,
          filter_type: 'select',
          filter_function: 'eq',
          filter_options: {
            items: {
              endpoint: '/web/kms/{deploymentId}/services/select?field=type',
              verb: 'get',
              service: 'deployment',
              data: []
            },
            valueSelected: null,
            searchable: false,
            clearable: false,
            multiple: false,
            placeholder: 'FILTER_TABLE.SELECT_FILTER',
            state: null,
            singleDatePicker: null,
            isDisabled: null
          },
          readFE: true,
          crowdinBase:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.TYPE'
        }
      ],
      selectionType: 'none',
      search: {
        keys: ['name'],
        name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.SEARCH_PLACEHOLDER'
      },
      manageColumns: true
    },
    multipleActions: [
      {
        name: 'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MULTIPLE_ACTION.XLS',
        key: 'export',
        endpoint: '/typology/{typologyId}/export-deployments',
        verb: 'get',
        service: 'deployment',
        tame: null,
        disabled: false,
        opaPropertyName: null
      }
    ],
    modal: {
      deleteAction: {
        title:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.DELETE.TITLE',
        keyword: true,
        button: [
          {
            label:
              'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.DELETE.BUTTON.DELETE',
            skin: 'danger'
          },
          {
            label:
              'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.DELETE.BUTTON.CANCEL',
            skin: 'primary'
          }
        ],
        widget: [
          {
            layout: 'paragraph',
            description:
              'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.DELETE.PARAGRAPH',
            listStyle: 'dots',
            list: '{{ rowSelected.name }}'
          }
        ]
      },
      changeNameAction: {
        title:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.TITLE',
        button: [
          {
            label:
              'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.BUTTONS.EDIT',
            skin: 'danger'
          },
          {
            label:
              'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.BUTTONS.CANCEL',
            skin: 'primary'
          }
        ],
        widget: [
          {
            layout: 'form',
            elements: [
              {
                summaryType: 'inputValue',
                label:
                  'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.INPUT.TITLE',
                input: {
                  key: 'name',
                  type: 'text',
                  required: true,
                  placeholder:
                    'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.INPUT.PLACEHOLDER',
                  minLength: 5,
                  maxLength: 50,
                  pattern: [
                    {
                      pattern: '^[a-zd-]+$'
                    }
                  ],
                  patternInfo:
                    'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.INPUT.DESCRIPTION',
                  errors: {
                    required:
                      'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.ERRORS_MESSAGE.REQUIRED',
                    pattern:
                      'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.ERRORS_MESSAGE.PATTERN',
                    minlength:
                      'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.ERRORS_MESSAGE.MINLENGTH'
                  }
                }
              }
            ]
          }
        ]
      },
      keyLabelAction: {
        title:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.TITLE',
        widget: [
          {
            layout: 'message',
            type: 'warning',
            description:
              'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.DOWNLOAD_COPY.WARNING_PARAGRAPH'
          },
          {
            layout: 'form',
            elements: [
              {
                summaryType: 'inputValue',
                input: {
                  key: 'certificate',
                  type: 'password-label',
                  showText: false,
                  hasCopyButton: true,
                  text: '{{ rowSelected.keyToDownload.key }}',
                  title:
                    'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.DOWNLOAD_COPY.INPUT.CERTIFICATE_TITLE',
                  buttonLabel:
                    'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.DOWNLOAD_COPY.INPUT.DOWNLOAD_BUTTON'
                }
              },
              {
                summaryType: 'inputValue',
                input: {
                  key: 'private_key',
                  type: 'password-label',
                  showText: false,
                  hasCopyButton: true,
                  text: '{{ rowSelected.keyToDownload.cert }}',
                  title:
                    'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.DOWNLOAD_COPY.INPUT.PRIVATE_KEY_TITLE',
                  buttonLabel:
                    'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.DOWNLOAD_COPY.INPUT.DOWNLOAD_BUTTON'
                }
              }
            ]
          }
        ]
      }
    },
    columns: [
      {
        label:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.COLUMN.NAME',
        flexGrow: 2,
        width: 100,
        frozenLeft: true,
        frozenRight: false,
        key: 'name',
        refactorValue: null,
        sort: true,
        type: 'default',
        show: {
          value: true,
          disabled: true
        },
        tags: [],
        more: [],
        endPoint: '{id}',
        verb: 'get',
        service: 'deployment',
        optionsType: {
          opaKey: 'detail',
          deploymentParentId: true
        },
        sortFieldKey: 'name'
      },
      {
        label:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.COLUMN.TYPE',
        key: 'type',
        width: 150,
        frozenLeft: false,
        frozenRight: false,
        refactorValue: null,
        sort: true,
        type: 'default',
        show: {
          value: true,
          disabled: false
        },
        tags: [],
        more: [],
        optionsType: {
          crowdinBase:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.TYPE'
        }
      },
      {
        label:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.COLUMN.STATUS',
        flexGrow: 2,
        width: 100,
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
        endPoint: null,
        optionsType: {
          crowdinBase:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.STATUS'
        },
        sortFieldKey: 'status'
      },
      {
        label:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.COLUMN.CREATION_DATE',
        flexGrow: 2,
        width: 100,
        frozenLeft: false,
        frozenRight: false,
        key: 'creationDate',
        refactorValue: null,
        sort: true,
        type: 'date',
        show: {
          value: true,
          disabled: false
        },
        tags: [],
        more: [],
        endPoint: '{id}',
        verb: 'get',
        service: 'deployment',
        optionsType: {
          opaKey: 'detail',
          deploymentParentId: true
        }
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
          disabled: true
        },
        tags: [],
        more: [{}, {}],
        endPoint: null
      }
    ],
    emptyTemplate: {
      titles: [
        {
          label:
            'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.EMPTY_TEMPLATE_TABLE.ROW_1',
          classCustom: 'fw-bold'
        },
        {
          label:
            'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.EMPTY_TEMPLATE_TABLE.ROW_2'
        }
      ],
      icon: 'cloud-key-management'
    },
    actions: [
      {
        name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.ACTIONS.COPY',
        key: 'keyLabel',
        endpoint: '/web/kms/{deploymentId}/services/{id}/download',
        type: 'test',
        verb: 'get',
        service: 'deployment',
        opaPropertyName: null,
        deploymentParentId: true
      },
      {
        name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.ACTIONS.MODIFY_NAME',
        key: 'manageContent',
        alias: 'changeName',
        opaPropertyName: null,
        deploymentParentId: true
      },
      {
        name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.ACTIONS.DELETE',
        key: 'delete',
        endpoint: '/web/kms/{deploymentId}/services/{id}?type=KmipVpc',
        verb: 'delete',
        service: 'deployment',
        opaPropertyName: null,
        deploymentParentId: true
      }
    ]
  };

  kmsServiceCreationEdit = `kind: Template
metadata:
  version: v1
spec:
  title: PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CONNECT.TITLE
  widget:
    - layout: message
      initializeOn:
        - create
      type: info
      description: PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CONNECT.BANNER

    - layout: paragraph
      initializeOn:
        - create
      description: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CONNECT.PARAGRAPH

    - layout: form
      elements:
                    - summaryType: optionLabel
                      initializeOn:
                      - edit
                      input:
                              key: type
                              type: select
                              hidden: true
                              required: true
                              placeholder: >-
                                PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CONNECT.SELECT_PLACEHOLDER
                              infoLabel: >-
                                PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CONNECT.SELECT_PLACEHOLDER
                              selected: KmipVpc
                              options:
                                - value: KmipVpc
                                  label: Virtual Privare Cloud VMware
                              # api:
                              #   verb: get
                              #   service: deployment
                              #   url: "/web/kms/search"
                              # model:
                              #       value: "{{[[ name ]]}}"
                              #       label: "{{[[ name ]]}}"

                    - summaryType: optionLabel
                      initializeOn:
                        - create
                      input:
                              key: type
                              type: select
                              hidden: false
                              required: true
                              placeholder: >-
                                PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CONNECT.SELECT_PLACEHOLDER
                              infoLabel: >-
                                PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CONNECT.SELECT_PLACEHOLDER
                              selected: KmipVpc
                              options:
                                - value: KmipVpc
                                  label: Virtual Privare Cloud VMware

                    - summaryType: inputValue
                      label: >-
                        PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.INPUT.TITLE
                      input:
                        key: name
                        type: text
                        required: true
                        placeholder: >-
                          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.INPUT.PLACEHOLDER
                        minLength: 5
                        maxLength: 50
                        validationBE:
                          verb: post
                          service: deployment
                          url: /web/kms/{{ parentId }}/services/validate
                          body: provisioning
                          filterErrorByKey: Name
                        pattern:
                          - pattern: '^[a-zd-]+$'
                          - startEndWith: "^([^-])(.*([^-])){0,}$"
                          - lowerCaseLetter: "[a-z]"
                        patternInfo: >-
                          PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.INPUT.DESCRIPTION
                        errors:
                          required: >-
                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.ERRORS_MESSAGE.REQUIRED
                          pattern: >-
                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.ERRORS_MESSAGE.PATTERN
                          startEndWith: >-
                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.ERRORS_MESSAGE.STARTENDWITH
                          lowerCaseLetter: >-
                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.ERRORS_MESSAGE.LOWERCASELETTER
                          minlength: >-
                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.ERRORS_MESSAGE.MINLENGTH
                          alreadyExist: >-
                            PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.SPEC.SECTION.INFORMATION_KMS.FORM_FIELDS.NAME.ERRORS_MESSAGE.ALREADY_EXIST

  button:
    - label: PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.MODAL_CONNECT.BTN_CONFIRM
      skin: "primary"
    - label: PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.MODALS.MODIFY_NAME.BUTTONS.CANCEL
      skin: "primary"
  dismissGuardModal:
    create:
      title: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.MODALS_ENTRY_RULES.CANCEL.TITLE
      confirmButton: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.MODALS_ENTRY_RULES.CANCEL.BTN_LABEL.CONFIRM
      paragraph1: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.MODALS_ENTRY_RULES.CANCEL.PARAGRAPHS_1
    edit:
      title: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.MODALS_ENTRY_RULES.CANCEL_EDIT.TITLE
      confirmButton: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.MODALS_ENTRY_RULES.CANCEL_EDIT.BTN_LABEL.CONFIRM
      paragraph1: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.MODALS_ENTRY_RULES.CANCEL_EDIT.PARAGRAPHS_1
    duplicate:
      title: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.MODALS_ENTRY_RULES.CANCEL_DUPLICATION.TITLE
      confirmButton: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.MODALS_ENTRY_RULES.CANCEL_DUPLICATION.BTN_LABEL.CONFIRM
      paragraph1: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.MODALS_ENTRY_RULES.CANCEL_DUPLICATION.PARAGRAPHS_1
  action:
    messages:
      pendingCreation: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.ENTRY.ACTION_MESSAGES.PENDING.MESSAGE
      duplicate: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.ENTRY.ACTION_MESSAGES.DUPLICATE.MESSAGE
      edit: >-
        PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.ENTRY.ACTION_MESSAGES.EDIT.MESSAGE
    buttons: >-
      PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.ENTRY.ACTION_MESSAGES.PENDING.GHOST_BUTTON
services:
          datasource:
            verb: 'get'
            service: 'deployment'
            url: '/web/{{controllerName}}/datasource?id=&parentId={{deploymentParentId}}'
          placeholders:
            service: 'deployment'
            verb: 'get'
            url: '/web/kms/{{deploymentParentId}}/services/{{deploymentId}}'
          create:
            service: 'deployment'
            verb: 'post'
            url: '/web/kms/{{ deploymentParentId }}/services'
          edit:
            service: 'deployment'
            verb: 'put'
            url: '/web/kms/{{ deploymentParentId }}/services/{{deploymentId}}'

`;

  kmsKeysTable = {
    _id: {
      $oid: '669a414de4490ba97702f9ea'
    },
    entity: 'kmsKeys',
    api: {
      verb: 'get',
      service: 'deployment',
      endpoint: '/web/kms/{deploymentId}/keys',
      parameters: {
        page: 0,
        externalPaging: true,
        limit: 8,
        filters: [],
        orders: [],
        search: '',
        dataLimits: [
          {
            name: '8',
            Value: 8
          },
          {
            name: '15',
            Value: 15
          },
          {
            name: '25',
            Value: 25
          },
          {
            name: '50',
            Value: 50
          }
        ]
      }
    },
    filters: {
      data: [
        {
          key: 'type',
          name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.TABLE.COLUMN.TYPE',
          path: 'type',
          type: 'string_array',
          nameTranslate: true,
          filter_type: 'select',
          filter_function: 'eq',
          filter_options: {
            items: {
              endpoint: '/web/kms/{deploymentId}/keys/select?field=type',
              verb: 'get',
              service: 'deployment',
              data: [
                {
                  key: null,
                  name: null,
                  nameTranslate: false,
                  disabled: false,
                  manageType: {
                    operation: 0,
                    value: null,
                    values: [],
                    rangeValues: null
                  },
                  type: null
                }
              ]
            },
            valueSelected: null,
            searchable: false,
            clearable: false,
            multiple: false,
            placeholder: 'FILTER_TABLE.SELECT_FILTER',
            state: null,
            singleDatePicker: null,
            isDisabled: null
          },
          readFE: true
        },
        {
          key: 'status',
          name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.TABLE.COLUMN.STATUS',
          path: 'status',
          type: 'string_array',
          nameTranslate: true,
          filter_type: 'select',
          filter_function: 'eq',
          filter_options: {
            items: {
              endpoint: '/web/kms/{deploymentId}/keys/select?field=status',
              verb: 'get',
              service: 'deployment',
              data: []
            },
            valueSelected: null,
            searchable: false,
            clearable: false,
            multiple: false,
            placeholder: 'FILTER_TABLE.SELECT_FILTER',
            state: null,
            singleDatePicker: null,
            isDisabled: null
          },
          readFE: true,
          crowdinBase:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.STATE'
        }
      ],
      search: {
        keys: ['name'],
        name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.TABLE.SEARCH_PLACEHOLDER'
      },
      manageColumns: true
    },
    columns: [
      {
        label:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.TABLE.COLUMN.NAME',
        flexGrow: 2,
        width: 100,
        frozenLeft: true,
        frozenRight: false,
        key: 'name',
        refactorValue: null,
        sort: true,
        type: 'default',
        show: {
          value: true,
          disabled: true
        },
        tags: [],
        more: [],
        endPoint: '{id}',
        verb: 'get',
        service: 'deployment',
        optionsType: {
          opaKey: 'detail',
          deploymentParentId: true
        },
        sortFieldKey: 'name'
      },
      {
        label:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.TABLE.COLUMN.ID',
        flexGrow: 2,
        width: 150,
        frozenRight: false,
        frozenLeft: false,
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
        label:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.TABLE.COLUMN.TYPE',
        key: 'type',
        width: 150,
        frozenLeft: false,
        frozenRight: false,
        refactorValue: null,
        sort: true,
        type: 'default',
        show: {
          value: true,
          disabled: false
        },
        tags: [],
        more: []
      },
      {
        label:
          'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.TABLE.COLUMN.STATUS',
        flexGrow: 2,
        width: 100,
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
        endPoint: null,
        optionsType: {
          crowdinBase:
            'PROVISIONING_FILE.PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.SERVICES.TABLE.STATUS'
        },
        sortFieldKey: 'status'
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
          disabled: true
        },
        tags: [],
        more: [{}, {}],
        endPoint: null
      }
    ],
    multipleActions: [
      {
        name: 'PROVISIONING.MANAGE.SECURITY.KMS.KMS_TABLE.MULTIPLE_ACTION.XLS',
        key: 'export',
        endpoint: '/typology/{typologyId}/export-deployments',
        verb: 'get',
        service: 'deployment',
        tame: null,
        disabled: false,
        opaPropertyName: null
      }
    ],
    emptyTemplate: {
      titles: [
        {
          label:
            'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.EMPTY_TEMPLATE_TABLE.TITLE.ROW_1',
          classCustom: 'fw-bold'
        }
      ],
      buttons: [],
      icon: 'cloud-key-management'
    },
    actions: [
      {
        name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.TABLE.ACTIONS.COPY',
        key: 'copy',
        endPoint: '{id}',
        verb: 'get',
        service: 'deployment',
        opaPropertyName: null,
        deploymentParentId: true
      },
      {
        name: 'PROVISIONING.MANAGE.SECURITY.KMS.DETAIL.TABS.KEYS.TABLE.ACTIONS.MODIFY_NAME',
        key: 'manageContent',
        alias: 'changeName',
        opaPropertyName: null,
        deploymentParentId: true
      }
    ]
  };

  constructor() {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    let url = request.url;

    // return next.handle(request);
    request = this.getNewRequest(request, url);
    if (
      url.includes('/api/deploymentservice/web/kms/') &&
      url.includes('/keys/search')
    ) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            //newRes["body"] = this.mockTableKey
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (url.includes('/web/templates/detail?id=kms')) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            newRes['body'].content = this.kmsDetail;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (
      url.includes('api/deploymentservice/web/templates/filters?id=kmsServices')
    ) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            //newRes["body"].content = this.kmsServiceTable
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (
      url.includes('deploymentservice/web/templates/provisioning?id=kmsService')
    ) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            //newRes["body"].content = this.kmsServiceCreationEdit
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (
      url.includes('api/deploymentservice/web/templates/filters?id=kmsKeys')
    ) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            newRes['body'].content = this.kmsServiceTable;
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else if (
      url.includes(
        'http://localhost:8080/api/deploymentservice/web/templates/provisioning?id=kms'
      )
    ) {
      return next.handle(request).pipe(
        map((res) => {
          if (res instanceof HttpResponse) {
            let newRes = res.clone();
            // @ts-ignore
            //newRes["body"].content = this.kmsCreation
            return newRes;
          }
          return res;
        }),
        catchError((err) => {
          return of(err);
        })
      );
    } else {
      return next.handle(request);
    }
  }

  getNewRequest(request: any, url: string) {
    if (
      url.includes(
        '/api/deploymentservice/web/kms/6703fa516c3f1e3e0491a011?api-version=1.0'
      ) &&
      !url.includes('templates/filters') &&
      !url.includes('searchPage') &&
      !url.includes('assets')
    ) {
      url = url.replaceAll('kms', 'kaas');
      return request.clone({url});
    }

    if (
      url.includes('/keys') &&
      !url.includes('templates/filters') &&
      !url.includes('searchPage') &&
      !url.includes('assets')
    ) {
      url = url.replaceAll('keys', 'services');
      return request.clone({url});
    } else {
      if (
        url.includes('detail') &&
        !url.includes('templates/filters') &&
        !url.includes('searchPage') &&
        !url.includes('search') &&
        !url.includes('assets')
      ) {
        // url = url.replaceAll('kms', 'kaas');
        return request.clone({url});
      }

      return request;
    }
  }
}
