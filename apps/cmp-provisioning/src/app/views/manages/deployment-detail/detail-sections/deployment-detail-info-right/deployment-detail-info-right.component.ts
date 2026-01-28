import {NgClass} from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  inject
} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {ProfileService, SharedLibModule, User} from 'shared-lib';
import {WidgetHostDirective} from '../../../../../core/directive/widget-host/widget-host.directive';
import {LocalizedDate} from '../../../../../core/pipe/localized_date.pipe';

@Component({
  selector: 'aru-deployment-detail-info-right',
  templateUrl: './deployment-detail-info-right.component.html',
  styleUrls: ['./deployment-detail-info-right.component.scss'],
  imports: [
    TranslocoModule,
    NgClass,
    SharedLibModule,
    WidgetHostDirective,
    LocalizedDate
  ]
})
export class DeploymentDetailInfoRightComponent implements OnChanges {
  private profileService = inject(ProfileService);

  @Input() deploymentDetail: any;
  @Input() opaActions: any;
  @Output() handleCustomAction = new EventEmitter();
  toggleEvent: any;
  user: User;

  constructor() {
    this.user = this.profileService.userProfile;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['deploymentDetail']) {
      this.deploymentDetail = {...this.deploymentDetail};
      if (this.toggleEvent)
        this.toggleEvent.target.checked =
          this.deploymentDetail?.spec?.details?.costList?.toggle?.value;
    }
  }

  customAction(event: any) {
    this.handleCustomAction.emit(event);
  }

  getToggleText(toggle: any) {
    if (toggle?.options) {
      return (
        toggle.options.find((obj: any) => obj.value == toggle.value?.toString())
          ?.label || ''
      );
    }
    return '';
  }

  toggleSelectionCallBack(event: any, toggle: any) {
    this.toggleEvent = event;
    let newValue = event.target.checked;
    if (toggle.action) {
      if (toggle.action?.modalData) {
        toggle.action.modalData.value = newValue;
      }
      toggle.action.value = newValue;
      toggle.value = newValue;
      this.handleCustomAction.emit(toggle.action);
    }
  }
}
