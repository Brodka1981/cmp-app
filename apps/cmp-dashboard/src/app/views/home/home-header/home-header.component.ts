import {WidgetActionService} from '@/apps/cmp-dashboard/src/app/core/services/widgets/widget-action.service';
import {UpperCasePipe} from '@angular/common';
import {Component, EventEmitter, Output, inject} from '@angular/core';
import {TranslocoModule} from '@ngneat/transloco';
import {AngularSvgIconModule} from 'angular-svg-icon';
import * as moment from 'moment';
import {ProfileService, SharedLibModule} from 'shared-lib';

@Component({
  selector: 'aru-dashboard-home-header',
  templateUrl: './home-header.component.html',
  styleUrls: ['./home-header.component.scss'],
  imports: [
    TranslocoModule,
    SharedLibModule,
    AngularSvgIconModule,
    UpperCasePipe
  ]
})
export class HomeHeaderComponent {
  private profileService = inject(ProfileService);
  private widgetActionService = inject(WidgetActionService);

  dataFilter: any;
  tempDataFilter: any = [];
  @Output() handleFilter = new EventEmitter();
  updateDate: any = null;
  loaderUpdateWidget = false;

  constructor() {
    this.updateDate = this.formatDate();
    this.getFilterWidget();
  }

  getFilterWidget() {
    const dataFilter = this.profileService.userProfile.widgetsIds || [];
    this.dataFilter = JSON.stringify(dataFilter);
    this.tempDataFilter = dataFilter;
    this.handleFilter.emit(dataFilter);
  }

  setBtnDropdown() {
    this.tempDataFilter = JSON.parse(this.dataFilter);
  }

  handleCheck(obj: any) {
    this.tempDataFilter.forEach((o: any) => {
      if (o.id === obj.id) o.show = !o.show;
    });
  }

  handleEmitCheck(btnTrigger: HTMLElement) {
    this.loaderUpdateWidget = true;
    this.updateWidget(false, btnTrigger);
  }

  resetManageDashboard(btnTrigger: HTMLElement) {
    this.loaderUpdateWidget = true;
    this.updateWidget(true, btnTrigger);
  }

  updateWidget(reset: boolean, btnTrigger: HTMLElement) {
    const httpCall = reset
      ? this.profileService.resetWidgets()
      : this.profileService.patchWidgets(this.tempDataFilter);
    httpCall.subscribe({
      next: (res) => {
        const data = res?.widgetsIds
          ? this.profileService.getMappingWidgetsIds(res?.widgetsIds)
          : this.tempDataFilter;
        this.tempDataFilter = data;
        this.profileService.updateWidgetsIds(data);
        this.dataFilter = JSON.stringify(data);
        this.handleFilter.emit(data);
        this.updateDate = this.formatDate();
        this.loaderUpdateWidget = false;
      },
      error: (err) => {
        this.setBtnDropdown();
        this.loaderUpdateWidget = false;
      },
      complete: () => {
        // Close dropdown
        btnTrigger.click();
      }
    });
  }

  handleUpdate() {
    this.widgetActionService.setUpdateServiceDashboard(true);
    this.getFilterWidget();
    this.updateDate = this.formatDate();
  }

  formatDate(): string {
    let formatedDate = moment().format('DD/MM/YYYY - HH:mm:ss Z').split(' ');
    let gmt = formatedDate[3].split(':');
    let tz = gmt[0].split('');
    return `${moment().format('DD/MM/YYYY - HH:mm:ss')}`;
  }
}
