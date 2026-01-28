import {TemplateWizardModule} from '@/apps/cmp-provisioning/src/app/components/template-wizard/template-wizard.module';
import {WidgetController} from '@/apps/cmp-provisioning/src/app/controllers/widget-controller/widget.controller';
import {NgClass, UpperCasePipe} from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  Input,
  OnDestroy,
  inject
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {Subscription, timer} from 'rxjs';
import {SharedLibModule, Utils} from 'shared-lib';
import {LocalizedDate} from '../../../../../core/pipe/localized_date.pipe';

@Component({
  selector: 'aru-deployment-detail-info-list',
  templateUrl: './deployment-detail-info-list.component.html',
  styleUrls: ['./deployment-detail-info-list.component.scss'],
  imports: [
    TranslocoModule,
    SharedLibModule,
    NgClass,
    LocalizedDate,
    UpperCasePipe,
    TemplateWizardModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DeploymentDetailInfoListComponent implements OnDestroy {
  private widgetController = inject(WidgetController);

  @Input() infoList: any[] | null = null;
  scrollSubscription!: Subscription;
  ngOnDestroy(): void {
    this.scrollSubscription?.unsubscribe();
  }

  openTab(anchor: string, event: any): void {
    event.preventDefault();
    this.widgetController.updateInfo$.next({activeTab: anchor});
    let htmlNodes: any;
    htmlNodes = document.querySelector(`[anchor-tab="${anchor}"`);
    if (htmlNodes) {
      this.scrollSubscription = timer(0).subscribe(() => {
        Utils.ScrollHelper.scrollToNode(
          htmlNodes.parentNode,
          'smooth',
          'center'
        );
      });
    }
  }
}
