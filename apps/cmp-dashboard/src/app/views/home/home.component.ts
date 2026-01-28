import {Component, inject} from '@angular/core';
import {ProfileService, User} from 'shared-lib';
import {WidgetActionService} from '@/apps/cmp-dashboard/src/app/core/services/widgets/widget-action.service';
import {HomeHeaderComponent} from './home-header/home-header.component';
import {WidgetHostDirective} from '../../core/directive/widget-host/widget-host.directive';

@Component({
  selector: 'aru-dashboard-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [HomeHeaderComponent, WidgetHostDirective]
})
export class HomeComponent {
  private profileService = inject(ProfileService);
  private widgetActionService = inject(WidgetActionService);

  user: User;
  widgetsLeft: any = [];
  widgetsRight: any = [];
  typologies: any[] = [];

  constructor() {
    this.user = this.profileService.userProfile;
    this.getTypologies();
    this.setFilter(this.profileService.userProfile.widgetsIds);
  }

  private getTypologies() {
    if (!this.typologies.length)
      this.widgetActionService.getAllTypologies().subscribe(
        (typologies: any[]) => {
          this.typologies = typologies;
          this.widgetActionService.setAllTypologies(this.typologies);
        },
        (error) => {
          //this.router.navigate(['/not-available']);
        }
      );
  }

  setFilter(obj: any) {
    this.widgetsLeft = [];
    this.widgetsRight = [];
    //-------Static Widget---------
    // this.widgetsLeft.push({
    //   id: 'sectionScript',
    //   show: true,
    //   position: 'left'
    // });

    if (this.user.tenant === 'CNSP') {
      this.widgetsLeft.push({
        id: 'sectionConsip',
        show: true,
        position: 'left'
      });
    } else if (this.profileService.getCompanyFrescom())
      this.widgetsLeft.push({
        id: 'featuredServices',
        show: true,
        position: 'left'
      });
    this.widgetsRight.push({
      id: 'residualPortfolio',
      show: true,
      position: 'right'
    });
    //-----------------------------
    obj.forEach((o: any) => {
      if (o.show) {
        if (o.position === 'left') {
          this.widgetsLeft.push(o);
        }
        if (o.position === 'right') {
          this.widgetsRight.push(o);
        }
      }
    });
  }
}
