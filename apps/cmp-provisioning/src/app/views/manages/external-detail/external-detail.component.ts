import {Component, OnDestroy, OnInit, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import * as YAML from 'yaml';
import {TemplateController} from '@/apps/cmp-provisioning/src/app/controllers/template-controller/template.controller';
import {WidgetAction} from '@/apps/cmp-provisioning/src/app/core/models/WidgetAction.model';
import {Subscription, switchMap} from 'rxjs';
import {WidgetController} from '@/apps/cmp-provisioning/src/app/controllers/widget-controller/widget.controller';
import {BreadcrumbProvisioningService} from '@/apps/cmp-provisioning/src/app/core/services/breadcrumb-provisioning-service/breadcrumb-provisioning.service';
import { WidgetHostDirective } from '../../../core/directive/widget-host/widget-host.directive';
import {ExternalActionEnum} from '../../../core/enums/external-action.enum';
import {DynamicService} from '../../../core/services/dynamic-service/dynamic.service';
import {GoogleTagManagerService, GtmView} from 'shared-lib';

@Component({
    selector: 'aru-external-detail',
    templateUrl: './external-detail.component.html',
    styleUrls: ['./external-detail.component.scss'],
    imports: [WidgetHostDirective]
})
export class ExternalDetailComponent implements OnInit, OnDestroy {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private templateController = inject(TemplateController);
  private widgetController = inject(WidgetController);
  private breadcrumbProvisioningService = inject(BreadcrumbProvisioningService);
  private dynamicService = inject(DynamicService);
  private googleTagManagerService = inject(GoogleTagManagerService);

  detailId: string = '';
  deploymentId = '';
  categoryId = '';
  typologyId = '';
  typologyChildId = '';
  deploymentChildId = '';
  templateUpdated: any;
  widgetActionSubscription!: Subscription;
  templateTable: any = {};
  actionTableSelected: any;

  ngOnInit() {
    this.activatedRoute.params
      .pipe(
        switchMap((params: any) => {
          return this.activatedRoute.params;
        })
      )
      .subscribe((data: any) => {
        this.initData();
      });
    this.widgetActionSubscription =
      this.widgetController.HandleAction.subscribe((action: WidgetAction) => {
        this.customAction(action);
      });
  }

  ngOnDestroy() {
    this.widgetActionSubscription?.unsubscribe();
    this.breadcrumbProvisioningService.resetBreadcrumb();
  }

  private initData(datafromRefresh?: any) {
    this.categoryId =
      this.activatedRoute.snapshot.paramMap.get('categoryId') ?? '';
    this.typologyId =
      this.activatedRoute.snapshot.paramMap.get('typologyId') ?? '';
    this.deploymentId =
      this.activatedRoute.snapshot.paramMap.get('deploymentId') ?? '';
    this.typologyChildId =
      this.activatedRoute.snapshot.paramMap.get('typologyChildId') ?? '';
    this.deploymentChildId =
      this.activatedRoute.snapshot.paramMap.get('deploymentChildId') ?? '';
    const detailTemplateId =
      this.activatedRoute.snapshot.paramMap.get('detailTemplateId') ?? '';

    const detailData = this.activatedRoute.snapshot.data?.['detailData'];
    this.detailId = detailData.detailId;
    const data = datafromRefresh ?? detailData.deploymentData;
    this.updateDetailData(detailData.template, data);

    this.googleTagManagerService.pageView(
      `${GtmView.ExternalDetail} - ${this.typologyId} - ${detailTemplateId}`
    );
  }

  private updateDetailData(template: any, deploymentData: any) {
    const templateParsed = this.templateController.interpolateKbLinks(
      YAML.parse(template)
    );
    this.templateUpdated = this.templateController.interpolateOnTemplate(
      templateParsed,
      deploymentData
    );
    this.setBreadcrumb();
  }

  private setBreadcrumb() {
    this.breadcrumbProvisioningService.setBreadcrumbDetail(
      this.categoryId,
      this.typologyId,
      this.templateUpdated
    );
  }

  public customAction(action: WidgetAction): any {
    //if (action.setActiveTab) return (this.activeTab = action.setActiveTab);
    if (action.disabled) return;
    if (action && action.modal) {
      //this.setDynamicModal(action);
    } else {
      if (action.layout === 'table') {
        this.manageActionTable(action, action.modalData);
      } else {
        //this.verifyActionType(action);
      }
    }
  }

  private manageActionTable(action: any, modalCallbackData?: any) {
    //if (action.typeAction === 'multi') this.manageMultipleActionTable(action);
    if (action && action.template) {
      this.templateTable[action.template.entity] = action.template;
    }
    if (action && (action.type || action.key)) {
      this.actionTableSelected = action;
      switch (action.type || action.key) {
        case ExternalActionEnum.GoToPurchaseServer:
          this.redirectToPurchaseServer(action);
          break;
        default:
          break;
      }
    }
  }

  private redirectToPurchaseServer(action: any): void {
    const httpMethod = action.verb.toUpperCase();
    this.dynamicService
      .dynamicAction(action.service, httpMethod, action.endpoint, false)
      .subscribe({
        next: (data) => {
          const form = document.createElement('form');
          const inputData = data.data;

          form.method = data.method;
          form.action = data.formUrl;
          form.target = '_blank';

          for (const key in inputData) {
            const hiddenField = document.createElement('input');
            hiddenField.type = 'hidden';
            hiddenField.name = key;
            hiddenField.value = inputData[key];

            form.appendChild(hiddenField);
          }

          document.body.appendChild(form);
          form.submit();
        },
        error: (e) => {
          console.error(e);
        }
      });
  }
}
