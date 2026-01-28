import {TemplateDataSection} from '@/apps/cmp-auditing/src/app/auditing/templateDataSection.enum';
import {ExportService} from '@/apps/cmp-auditing/src/app/core/services/export-service';
import {OperationService} from '@/apps/cmp-auditing/src/app/core/services/operation-service/operation.service';
import {CommonModule, KeyValue, KeyValuePipe} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectorRef,
  Component,
  Input,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {
  CardComponent,
  DateFormatterPipe,
  IsArrayPipe,
  JsonEditorComponent
} from 'shared-lib';
import {Charge} from '../../model/charge.model';
import {Event, ImpactedResource} from '../../model/eventsType';
import {AuditFilterKeys, mapEventForTypology} from './eventLogFilterMap';

@Component({
  selector: 'aru-auditing-resource-detail-card',
  templateUrl: './resource-detail-card.component.html',
  styleUrls: ['./resource-detail-card.component.scss'],
  imports: [
    TranslocoModule,
    CardComponent,
    DateFormatterPipe,
    KeyValuePipe,
    IsArrayPipe,
    JsonEditorComponent,
    CommonModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ResourceDetailCardComponent implements OnInit {
  private operationService = inject(OperationService);
  private exportService = inject(ExportService);
  private router = inject(Router);
  private cd = inject(ChangeDetectorRef);

  @Input() cardType: string = 'infoTemplate';
  @Input() charge!: any;

  // _rawLog = initialLog
  private _rawLog: Event;

  // _log = initialLog refactored
  protected _log: Event;

  @Input()
  set log(value: Event) {
    if (value) this.setDetailInfo(value);
  }

  get log(): Event {
    return this._log;
  }

  @Input() tab: boolean = false;
  infoKeys: any[];
  dataSection: string = '';

  @ViewChild('actionsChartMenuEl') actionsChartMenuEl: any;

  isLink: boolean = false;
  actionsChartMenu: any[] = [
    {
      contentStart: {
        symbol: 'more'
      },
      slot: 'test-slot',
      text: '',
      skin: 'secondary',
      hasDropdown: true
    }
  ];

  jsonEditorOptions = {
    mode: 'view',
    modes: ['view', 'preview'],
    enableSort: false,
    enableTransform: false
  };

  impactedResources: ImpactedResource[] = [];
  notInludedKey: string[] = ['KMSCONNECTEDSERVICEID'];
  actions: any[] = [];

  ngOnInit() {
    this.dataSection = this.operationService?.data?.dataSection
      ? this.operationService?.data?.dataSection
      : '';

    if (
      !this.exportService.activeServices ||
      !this.exportService.activeServices.length
    ) {
      this.exportService.getActiveServices().subscribe((resp) => {
        this.exportService.activeServices = resp.body;
        this.setDetailInfo();
      });
    } else {
      this.setDetailInfo();
    }
  }

  setDetailInfo(log?: any) {
    this.refactorLog(log ?? this._rawLog);

    this.isLink = this.checkOptionalLink();

    if (
      this.charge.properties.cloud.resourceTypology.toUpperCase() ==
        TemplateDataSection.SecurityGroup.toUpperCase() &&
      this.charge.event.value != 'SecurityGroupUpdateRequest'
    ) {
      this.infoKeys = ['ruleName'];
    } else {
      this.infoKeys =
        this.charge.properties.cloud.info &&
        this.isArray(this.charge.properties.cloud.info)
          ? this.charge.properties.cloud.info.forEach((item: any) => {
              return Object.keys(this.charge.properties.cloud.info);
            })
          : Object.keys(this.charge.properties.cloud.info);
    }
    if (
      this.charge.properties.cloud.resourceTypology.toUpperCase() ==
      TemplateDataSection.KMS.toUpperCase()
    ) {
      this.infoKeys = this.infoKeys.filter(
        (el) => el != 'kmsConnectedServiceID'
      );
    }
    this.filterInfoKeysByTypology(
      this.charge.properties.cloud.resourceTypology
    );

    this.infoKeys = this.mappingInfoKey();
    this.cd.detectChanges();
  }

  private mappingInfoKey() {
    const groups: Record<string, {[key: string]: string}> = {};
    this.infoKeys.forEach((initialKey) => {
      const match = initialKey.match(/^(old|new|news)([A-Z].*)$/);
      if (match) {
        let [, prefix, key] = match;
        if (!groups[key]) groups[key] = {};
        groups[key][prefix] = initialKey;
      } else {
        if (!groups[initialKey]) groups[initialKey] = {};
        groups[initialKey]['item'] = initialKey;
      }
    });

    let sortedGroupByOldKey = Object.values(groups).map(({old, ...rest}) =>
      old ? {old, ...rest} : {...rest}
    );

    let groupedKeyValue = [];
    for (let index = 0; index < sortedGroupByOldKey.length; index++) {
      const groupKeys = sortedGroupByOldKey[index];

      let keys = Object.values(groupKeys);
      let groupKeyValue: {[key: string]: any} = {};

      try {
        keys.forEach((key: string) => {
          let value = this.charge.properties.cloud.info[key];
          switch (true) {
            case typeof value === 'boolean':
              value = value.toString();
              break;
            case Array.isArray(value):
              value = value.join(', ');
              break;
            default:
              break;
          }

          groupKeyValue[
            `AUDITING.CHARGE_DETAIL.INFO_CARD_DETAIL.${key.toUpperCase()}`
          ] = value;
        });

        groupedKeyValue[index] = groupKeyValue;
      } catch (error) {
        console.warn(
          `keys: ${keys} not founds into properties -> cloud -> info`
        );
      }
    }

    return groupedKeyValue;
  }

  private filterInfoKeysByTypology(typology: string): void {
    const eventValue = this.charge.event.value.toUpperCase();

    const typologyDataFilters =
      mapEventForTypology[
        typology.toUpperCase() as keyof typeof mapEventForTypology
      ];
    if (typologyDataFilters) {
      typologyDataFilters.forEach((filter: AuditFilterKeys) => {
        const {events, includeKeys, excludeKeys} = filter;
        if (events && events.length > 0) {
          const upperCaseEvents = events.map((e) => e.toUpperCase());
          if (upperCaseEvents.includes(eventValue)) {
            this.infoKeys = this.infoKeys.filter(
              (key) =>
                (!excludeKeys || !excludeKeys?.includes(key)) &&
                (!includeKeys || includeKeys?.includes(key))
            );
          }
        } else {
          this.infoKeys = this.infoKeys.filter(
            (key) =>
              (!excludeKeys || !excludeKeys?.includes(key)) &&
              (!includeKeys || includeKeys?.includes(key))
          );
        }
      });
    }
  }

  private refactorLog(log: any) {
    if (!this._rawLog) this._rawLog = structuredClone(log);

    let refactorLog: any = {};
    if (log) {
      refactorLog = log;
      delete refactorLog.internal;
      delete refactorLog.severityLevelDetails;
      delete refactorLog.Timestamp;
      this.actions = refactorLog.actions
        ? structuredClone(refactorLog.actions)
        : [];
      delete refactorLog.actions;
      delete refactorLog.categoryId;
      delete refactorLog.typologyId;
      delete refactorLog.title;
      delete refactorLog.impactedResources;
      this.setImpactedResource(
        refactorLog?.properties?.cloud?.impactedResources
      );
      this._log = refactorLog;
    }
  }

  isArray(item: any): boolean {
    return Array.isArray(item);
  }

  checkOptionalLink() {
    let tmp = this.actions.find((item) => item.key == 'resourceDetail');
    return tmp && !tmp.disabled;
  }

  copyTextToClipboard() {
    const textToCopy = JSON.stringify(this.log);
    navigator.clipboard.writeText(textToCopy);
    this.toggleMenu();
  }

  downloadTextAsFile() {
    const event = this.charge.event;
    const timestamp = this.charge['@timestamp'].replace(', ', '-');
    if (!event.value || !timestamp) {
      console.error('Impossibile creare il file. Dati mancanti o non validi.');
      return;
    }

    const fileName = `${event.value}_${timestamp}.txt`;
    const textToDownload = JSON.stringify(this.log);
    const blob = new Blob([textToDownload], {type: 'text/plain'});

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    window.URL.revokeObjectURL(url);
    this.toggleMenu();
  }

  toggleMenu() {
    if (this.actionsChartMenuEl?.nativeElement) {
      // checks if handleChartMenu has a native element
      const menu = this.actionsChartMenuEl.nativeElement; // gets the native element as an AruMenu
      // const navbar = this.navbarMenuEnd.nativeElement as AruMenu; // gets the native element as an AruMenu
      if (menu.menuItemRefs?.length) {
        // checks if navbar has any menu item references
        [...menu.menuItemRefs].forEach((menu: any) => {
          if (menu?.shadowRoot) {
            // checks if menu has a shadow root
            const buttonMenu = menu.shadowRoot.querySelector('aru-button-menu'); // gets the aru-button-menu element inside the shadow root
            if (buttonMenu?.isActive) {
              // checks if the button menu is active
              buttonMenu.togglePanel(); // toggles the panel of the button menu
            }
          }
        });
      }
    }
  }

  openOptionalLink(charge: Charge) {
    let u = this.exportService.getResourcePath(
      charge.properties.cloud.resourceId,
      charge.location
    );
    const optionalLink = u;
    //window.location.href = optionalLink;
    this.router.navigate([optionalLink]);
  }

  setImpactedResource(impactedResources: ImpactedResource) {
    if (impactedResources) {
      const impactedResourceArray = Array.isArray(impactedResources)
        ? impactedResources
        : [impactedResources];

      // Get values of keys ending with 'Name'
      this.impactedResources = impactedResourceArray.flatMap((resource: any) =>
        Object.keys(resource)
          .filter((key) => key.endsWith('Name')) // Only keys ends with 'Name'
          .map((key) => ({
            id: resource[key.slice(0, -4) + 'Id'], // es: resourceName -> resourceId
            name: resource[key]
          }))
      );
    } else {
      this.impactedResources = [];
    }
  }

  openImpactedResourceDetail(item: ImpactedResource) {
    const path = this.exportService.getResourcePath(item.id);
    this.router.navigate([path]);
  }

  originalOrder(
    a: KeyValue<string, string>,
    b: KeyValue<string, string>
  ): number {
    return 0;
  }

  isBoolLike(value: any): boolean {
    return (
      value === true || value === false || value === 'True' || value === 'False'
    );
  }
}
