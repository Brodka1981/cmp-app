import {ManageModeEnum} from '@/apps/cmp-provisioning/src/app/core/enums/mange-mode-enum';
import {Injectable, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import * as df from 'd-forest';
import {KnowledgeBaseService} from 'shared-lib';
import {DynamicInputTypeEnum} from '../../core/enums/dynamic-input-type.enum';
import {WidgetLayoutEnum} from '../../core/enums/widget-layout.enum';
import {ManageController} from '../manage-controller/manage.controller';

@Injectable({
  providedIn: 'root'
})
export class TemplateController {
  private manageController = inject(ManageController);
  private kbService = inject(KnowledgeBaseService);
  private translocoService = inject(TranslocoService);

  readonly widgetLayout = WidgetLayoutEnum;
  private duplicateConcatLabel = 'copy';
  private template!: any;
  private templateId!: string;

  get Template() {
    return this.template;
  }
  get TemplateId() {
    return this.templateId;
  }

  saveTemplate(id: string, template: string) {
    this.templateId = id;
    this.template = this.interpolateKbLinks(template);
  }

  cleanTemplate() {
    this.template = null;
  }

  interpolateOnTemplate(
    template: any,
    params: any,
    placeholderRegex: RegExp = /\{{(.*?)\}}/g,
    skipOnLoad: RegExp = /\[\[(.*?)\]]/g
  ) {
    let templateStringed = JSON.stringify(template);
    const placeholders = templateStringed.match(placeholderRegex) as any;
    placeholders?.forEach((placeholder: string) => {
      const executionSkipOnLoad = skipOnLoad.exec(placeholder);
      if (executionSkipOnLoad) {
        let placeholderChar = placeholder.replace(skipOnLoad, ''); //  {{}}
        const prefix = placeholderChar.substring(0, placeholderChar.length / 2);
        const suffic = placeholderChar.substring(placeholderChar.length / 2);
        const placeholderContent = (
          executionSkipOnLoad as RegExpExecArray
        )[1].trim();
        placeholderRegex.lastIndex = 0;
        const newPlaceholder = prefix + placeholderContent + suffic;

        templateStringed = templateStringed.replace(
          `${placeholder}`,
          newPlaceholder
        );
      } else {
        let phText = (
          placeholderRegex.exec(placeholder) as RegExpExecArray
        )[1].trim();
        placeholderRegex.lastIndex = 0;
        /* Check function on placeholders */
        /* extend this function for furthermore case */
        let reverseBoolean = false;
        const {found, ph} = checkPlaceholderFunctions(phText, 'reverse');
        phText = ph;
        reverseBoolean = found;
        /* ******************************** */
        let value: any = '';
        if (params[phText]) {
          value = params[phText];
          if (typeof value === 'string' && value.includes('\\'))
            value = value.replaceAll('\\', '\\\\');
          if (typeof value === 'string' && value.includes('\"'))
            value = value.replaceAll('\"', "''");
        } else {
          // const path = phText.split('.');
          // value = df.findByPath(params, path) as any;
          value = this.deepFind(phText, params);
        }
        if (value !== null) {
          if (Array.isArray(value)) {
            templateStringed = templateStringed.replace(
              `"${placeholder}"`,
              `${JSON.stringify(value)}`
            );
          } else {
            if (typeof value === 'boolean' || typeof value === 'number') {
              const placeholderWithQuote = `"${placeholder}"`;

              if (typeof value === 'boolean' && reverseBoolean) value = !value;

              templateStringed = templateStringed.replaceAll(
                placeholderWithQuote,
                value.toString()
              );
            }

            if (value === undefined) {
              value = null;
              templateStringed = templateStringed.replaceAll(
                `"${placeholder}"`,
                value
              );
            } else {
              if (typeof value === 'object') {
                templateStringed = templateStringed.replaceAll(
                  `"${placeholder}"`,
                  JSON.stringify(value)
                );
              } else {
                templateStringed = templateStringed.replaceAll(
                  placeholder,
                  value
                );
              }
            }
          }
        } else {
          // show null instead the placeholder
          if (typeof value === 'boolean' || typeof value === 'number')
            placeholder = `"${placeholder}"`;
          templateStringed = templateStringed.replace(placeholder, value);
        }
      }
    });
    return JSON.parse(templateStringed);

    function checkPlaceholderFunctions(phText: string, functionName: string) {
      let ph = phText;
      let found = false;
      phText.replace(
        /\s*(\w+)\((.*)\)\s*/g,
        (match: any, functionMatched: any, args: any) => {
          if (functionMatched === functionName) {
            found = true;
            ph = args; // only placeholder cleaned without the function es. reverse(data) -> data
          }
          return ph;
        }
      );
      return {found, ph};
    }
  }

  public deepFind(path: string, source: any) {
    if (!source) return;

    const regex = /[^.[\]]+|\[(.*?)\]/g;
    const keys = path.match(regex);

    if (!keys) return;

    const valueFound = keys.reduce((currentValue: any, key: string) => {
      if (!currentValue) return undefined;

      if (/\[(.*?)\]/g.test(key)) {
        key = key.slice(1, -1);
        if (Array.isArray(currentValue)) {
          const [property, value] = key.split('=');
          if (typeof value === 'undefined') {
            return undefined;
          } else {
            return currentValue.find((item: any) => item[property] == value);
          }
        } else {
          return undefined;
        }
      } else {
        return currentValue[key];
      }
    }, source);

    return valueFound;
  }

  interpolateKbLinks(template: any) {
    let templateStringed = JSON.stringify(template);
    const kbPlaceholders = templateStringed?.match(/\{{KB_(.*?)\}}/g) as any;
    kbPlaceholders?.forEach((kbp: string) => {
      const kbId = kbp.substring(2, kbp.length - 2).trim();
      const linkValue = this.kbService.getKBLinkByID(kbId);
      templateStringed = templateStringed.replaceAll(kbp, linkValue);
    });
    return JSON.parse(templateStringed);
  }

  shuffleList(list: any) {
    return JSON.parse(JSON.stringify(list)).sort(() => Math.random() - 0.5);
  }

  // START FILL WIZARD VALUE FOR DUPLICATE OR EDIT METHODS: ----------------------------- //
  fillTemplate(placeholders: any, template?: any) {
    let templateConfig = template ?? this.template;
    this.prefillWidgetsOnMultipleWidgetGroup(templateConfig, placeholders);
    this.prefillWidgetsOnToggleContent(templateConfig, placeholders);
    this.prefillValueForSingleWidget(templateConfig, placeholders, true);
    return templateConfig;
  }

  /** This function find multipleWidgetGroups components on template.
   * For each component found, and based on the placeholders, initialize the groups within the component
   * by calling the function {@link addGroupsToMultipleWidget}.
   */
  private prefillWidgetsOnMultipleWidgetGroup(
    template: any,
    placeholders: any
  ) {
    const moreMultipleWidgetGroupRef = df.findNodes(
      template,
      (node) => node.layout === WidgetLayoutEnum.MultipleWidgetGroup
    );

    const multipleWidgetGroupKeys: string[] = [];

    moreMultipleWidgetGroupRef.forEach((multipleWidgetGroup: any) => {
      if (this.skipOnDuplicateOrEdit(multipleWidgetGroup.prefillRules)) return;

      multipleWidgetGroupKeys.push(multipleWidgetGroup.groupKey);

      let multipleWidgetGroupRef: any = null;
      Object.keys(placeholders).forEach((key) => {
        multipleWidgetGroupRef = df.findNode(
          multipleWidgetGroup,
          (node) => node.groupKey === key
        );

        if (multipleWidgetGroupRef) {
          this.addGroupsToMultipleWidget(
            multipleWidgetGroupRef,
            placeholders,
            key
          );

          multipleWidgetGroupRef.groups.forEach((groupRef: any, index: any) => {
            const placeholderOnGroup = placeholders[key][index];

            if (placeholderOnGroup) {
              /* not remove */
              groupRef.push({groupId: placeholderOnGroup.id});
              groupRef.id = placeholderOnGroup.id;
              /* not remove */

              this.prefillValueForSingleWidget(groupRef, placeholderOnGroup);

              if (this.manageController.getParsingMode === ManageModeEnum.Edit)
                groupRef.canRemoveOnEdit = false;
            }
          });
        }
      });
    });

    multipleWidgetGroupKeys.forEach((key) => {
      if (placeholders[key]) delete placeholders[key];
    });
  }
  private addGroupsToMultipleWidget(
    multipleWidgetGroupRef: any,
    placeholders: any,
    key: string
  ) {
    // set defaultGroupForAdd and add many groups as they are on the deployment ref (placeholders) to duplicate
    multipleWidgetGroupRef.defaultGroupForAdd = JSON.parse(
      JSON.stringify(multipleWidgetGroupRef.groups[0])
    );
    for (
      let i = multipleWidgetGroupRef.groups.length;
      i < placeholders[key].length;
      i++
    ) {
      multipleWidgetGroupRef.groups = [
        ...multipleWidgetGroupRef.groups,
        JSON.parse(JSON.stringify(multipleWidgetGroupRef.defaultGroupForAdd))
      ];
    }
  }

  /** This function find ToggleContent components on template.
   * For each component found, and based on the placeholders, initialize each inner single widget
   * by calling the function {@link prefillValueForSingleWidget} and set the content edited flag.
   */
  private prefillWidgetsOnToggleContent(template: any, placeholders: any) {
    const toggleContentWidgets = df.findNodes(
      template,
      (node) => node.layout === WidgetLayoutEnum.ToggleContent
    );

    toggleContentWidgets.forEach((toggleContent: any) => {
      let toggleContentRef: any = null;
      Object.keys(placeholders).forEach((key) => {
        toggleContentRef = df.findNode(
          toggleContent,
          (node) => node.contentKey === key
        );

        if (toggleContentRef) {
          toggleContentRef.edited = placeholders[key].edited;
          this.prefillValueForSingleWidget(toggleContentRef, placeholders[key]);
        }
      });
    });
  }
  private prefillValueForSingleWidget(
    template: any,
    placeholders: any,
    excludeOnGroups = false
  ) {
    Object.keys(this.widgetLayout).map((key) => {
      const layout = this.widgetLayout[key as keyof typeof WidgetLayoutEnum];
      let layoutTarget;
      switch (layout) {
        case WidgetLayoutEnum.Form:
          layoutTarget = df.findNodes(
            template,
            (node) => node.layout === layout
          );

          layoutTarget.forEach((form: any) => {
            const nodePath = df.findPath(template, (node) => node === form);
            if (
              excludeOnGroups &&
              nodePath.includes('groups' || 'defaultGroupForAdd')
            )
              return;

            Object.entries(placeholders).forEach(([key, value]) => {
              if (this.isObject(value)) {
                let inputGroupNode = df.findNode(
                  form,
                  (node) => node.inputGroupKey === key
                );
                Object.entries(value as any).forEach(([key, value]) => {
                  this.updateFormFieldValue(inputGroupNode, key, value);
                });
              } else {
                this.updateFormFieldValue(form, key, value);
              }
            });
          });
          break;
        case WidgetLayoutEnum.Cards:
        case WidgetLayoutEnum.CardsSelect:
        case WidgetLayoutEnum.Tiles:
          layoutTarget = df.findNodes(
            template,
            (node) => node.layout === layout
          );
          layoutTarget.forEach((form: any) => {
            const nodePath = df.findPath(template, (node) => node === form);
            if (
              excludeOnGroups &&
              nodePath.includes('groups' || 'defaultGroupForAdd')
            )
              return;
            const apiModel = form?.api?.model;
            const parentData = form?.dataFromParent ? form.model : null;
            const datasource = form?.datasource;
            if (apiModel) {
              // elements from back-end api
              this.setSelectedItem(apiModel, placeholders, form);
            } else if (datasource) {
              // elements from datasource
              this.setSelectedItemOnModel(form.model, placeholders, form);
            } else if (parentData) {
              // elements from parentData
              this.setSelectedItemOnModel(parentData, placeholders, form);
            } else {
              // static elements on yaml template
              this.setSelectedItemOnStaticElements(form, placeholders);
            }
          });
          break;
        default:
          break;
      }
    });
  }

  private updateFormFieldValue(node: any, key: string, value: unknown) {
    df.updateNodes(
      node,
      (node) => node.key === key,
      (node) => {
        let checkedValue;
        switch (node.type) {
          case DynamicInputTypeEnum.Select:
          case DynamicInputTypeEnum.LookUp:
            checkedValue = this.checkFieldValue(node, value);
            if (typeof checkedValue !== 'undefined') {
              node.currentValue = checkedValue;
              node.selected = checkedValue;
            }
            break;
          case DynamicInputTypeEnum.Tag:
          case DynamicInputTypeEnum.Toggle:
          default:
            checkedValue = this.checkFieldValue(node, value);
            if (typeof checkedValue !== 'undefined') {
              node.value = checkedValue;
              node.currentValue = checkedValue;
            }
            break;
        }
        if (node.markAsCopyOnDuplicate) {
          node.value =
            this.manageController.getParsingMode == ManageModeEnum.Duplicate
              ? `${value}${this.translocoService.translate(
                  this.duplicateConcatLabel
                )}`
              : value;
        }
      }
    );
  }

  private checkFieldValue(node: any, value: unknown) {
    const prefillRules = node.prefillRules;
    let currentValue = value;

    if (prefillRules) {
      if (this.skipOnDuplicateOrEdit(prefillRules)) {
        return;
      } else if (prefillRules.datasource) {
        currentValue = this.manageController.getDataSource(
          prefillRules.datasource
        );
      } else if (prefillRules.provisioning) {
        currentValue = this.manageController.searchOnDeepDataSource(
          prefillRules.provisioning,
          true
        );
      }
    }
    return currentValue;
  }

  private setSelectedItemOnStaticElements(form: any, placeholders: any) {
    if (form.elements) {
      form.elements.forEach((elements: any) => {
        const placeholderValue = form?.upgradable
          ? placeholders[elements.input.key].currentValue
          : placeholders[elements.input.key];
        if (!elements.input || !placeholderValue) {
          return;
        } else if (placeholderValue === elements.input.value) {
          elements.input.checked = true;
        } else {
          delete elements.input.checked;
        }
      });
    }
  }
  private setSelectedItemOnModel(model: any, placeholders: any, form: any) {
    if (Array.isArray(model)) {
      model.forEach((m: any) => {
        const placeholderValue =
          this.manageController.checkUpgradableValueOnLoad(
            form,
            placeholders,
            m.input.key
          );
        if (placeholderValue) {
          let checkedValue = this.checkFieldValue(form, placeholderValue);
          if (typeof checkedValue !== 'undefined') form.selected = checkedValue;
        }
      });
    } else {
      model.selected = this.manageController.checkUpgradableValueOnLoad(
        form,
        placeholders,
        model.input.key
      );
    }
  }
  private setSelectedItem(apiModel: any, placeholders: any, form: any) {
    const placeholderValue = this.manageController.checkUpgradableValueOnLoad(
      form,
      placeholders,
      apiModel.input.key
    );
    if (placeholderValue) {
      let checkedValue = this.checkFieldValue(form, placeholderValue);
      if (typeof checkedValue !== 'undefined') form.api.selected = checkedValue;
    }
  }

  private skipOnDuplicateOrEdit(rules: any) {
    if (rules) {
      if (
        (rules.duplicable === false &&
          this.manageController.getParsingMode == ManageModeEnum.Duplicate) ||
        (rules.excludeOnEdit === true &&
          this.manageController.getParsingMode == ManageModeEnum.Edit)
      )
        return true;
    }
    return false;
  }

  // END FILL WIZARD VALUE FOR DUPLICATE OR EDIT METHODS: ----------------------------- //

  private isObject(item: any) {
    return !!item && typeof item === 'object' && !Array.isArray(item);
  }
}
