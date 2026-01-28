import {BreakpointObserver, Breakpoints} from '@angular/cdk/layout';
import {LowerCasePipe, NgClass} from '@angular/common';
import {
  Component,
  inject,
  OnDestroy,
  OnInit,
  ViewEncapsulation
} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {
  TourAnchorNgxBootstrapDirective,
  TourAnchorNgxBootstrapPopoverDirective,
  TourService
} from 'ngx-ui-tour-ngx-bootstrap';
import {forkJoin, Subscription} from 'rxjs';
import {
  CmpLegacyService,
  Configuration,
  GetFeedbackService,
  GoogleTagManagerService,
  GtmEvent,
  GtmType,
  LoaderService,
  ProfileService,
  SharedLibModule,
  WebPageInfo,
  TenantEnum,
  User,
  LanguagesService
} from 'shared-lib';
import {Menu, SideNav, SubMenu} from '../../core/models/menu.model';
import {MenuService} from '../../core/services/menu-services/menu.service';

const SKIP_TOUR_KEY = 'skip-tour';
@Component({
  selector: 'aru-shell-sidebar',
  templateUrl: 'sidebar.component.html',
  styleUrls: ['sidebar.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [
    TranslocoModule,
    SharedLibModule,
    TourAnchorNgxBootstrapDirective,
    TourAnchorNgxBootstrapPopoverDirective,
    NgClass,
    LowerCasePipe
  ]
})
export class SidebarComponent implements OnInit, OnDestroy {
  router = inject(Router);
  private breakpointObserver = inject(BreakpointObserver);
  private menuService = inject(MenuService);
  private tourService = inject(TourService);
  private profileService = inject(ProfileService);
  private getFeedbackService = inject(GetFeedbackService);
  private cmpLegacyService = inject(CmpLegacyService);
  private googleTagManagerService = inject(GoogleTagManagerService);
  private languagesService = inject(LanguagesService);

  user: User;
  private loaderService = inject(LoaderService);

  navMenu: SideNav[] = [];
  attributeMenu: Menu[] = [];
  width = window.innerWidth;
  notificatioNumberToRead = 0;
  webPageInfo: WebPageInfo;
  webPageInfoSubject: Subscription;
  currentLangSubject$: Subscription;
  showChatBotLang: boolean = false;

  constructor() {
    this.webPageInfoSubject = this.profileService.WebPageInfo.subscribe(
      (data: WebPageInfo) => {
        this.webPageInfo = data;
      }
    );
    this.currentLangSubject$ =
      this.languagesService.currentLangSubject$.subscribe((lang: string) => {
        this.showChatBotLang = lang === 'it';
      });
  }

  ngOnInit(): void {
    // se necessario reinserire il notificaitonNumberSubject, fare attenzione, viene triggerato sempre anche senza notifiche
    // crea problemi con la chiusura del tour Tooltip

    // this.notificationService.NotificatioNumberToReadSubject.subscribe(
    //   (res: number) => {
    //     this.notificatioNumberToRead = res;
    //     this.setNavMenu(this.attributeMenu);
    //   }
    // );
    this.user = this.profileService.userProfile;
    this.initNavMenu();
  }

  ngOnDestroy() {
    this.webPageInfoSubject.unsubscribe();
    this.currentLangSubject$.unsubscribe();
  }

  initNavMenu() {
    forkJoin({
      templatesList: this.menuService.getTemplatesList()
      //apiWhitelist: this.menuService.getApiWhitelist()
    }).subscribe((res: any) => {
      this.attributeMenu = res.templatesList.attributeMenu;
      this.setNavMenu(res.templatesList);
    });
  }

  setNavMenu(data: SideNav[], apiWhitelist?: boolean) {
    this.navMenu = data;

    //----Notifications-----
    /*this.navMenu.push({ menu: [
        {
          icon:"notifications",
          label:"SLIDER.NOTIFICATIONS",
          route:"notifications",
          subMenu:[],
          badge:{
            value: this.notificatioNumberToRead
          }
        }
      ], title: 'SLIDER.NOTIFICATIONS'});*/
    //----------------------

    this.navMenu.forEach((obj: SideNav) => {
      obj.attributeMenus = obj.attributeMenus
        .filter((menu: Menu) => {
          this.checkSubMenuActive(menu);
          // Il check canManage dell'apikeys da gestire lato BE.
          //return menu.route != 'apikeys' || false;
          return true;
        })
        .filter(Boolean);
    });
    if (this.profileService.userProfile.firstAccessTooltip) {
      this.startOnboardingTour();
    }
  }

  getActiveMenu(item: Menu) {
    if (item.routeChild?.includes('deployments/category')) {
      return this.router.url.includes(
        '/' + item.routeChild?.split('deployments/')[1]
      );
    }
    return this.router.url.includes('/' + item.routeChild);
  }

  openSubUrl(event: any, item: Menu, submenu: SubMenu) {
    event.preventDefault();
    if (item.pathLegacy) {
      this.emitGtmItemMenuEvent(item?.label, '', item.pathLegacy);
      this.cmpLegacyService.goToLegacy(item.pathLegacy);
    } else {
      const url = `${item.route}/${item.routeChild}/${submenu.routeChild}`;
      this.emitGtmItemMenuEvent(item?.label, url);
      this.router.navigate([url]);
    }
  }

  openUrl(item: Menu) {
    if (item.pathLegacy) {
      this.emitGtmItemMenuEvent(item?.label, '', item.pathLegacy);
      this.cmpLegacyService.goToLegacy(item.pathLegacy);
    } else {
      const url = item.routeChild
        ? `${item.route}/${item.routeChild}`
        : `${item.route}`;
      this.emitGtmItemMenuEvent(item?.label, url);
      this.router.navigate([url]);
    }
  }

  checkSubMenuActive(menu: Menu) {
    if (menu.routeChild && this.router.url.search(menu.route) !== -1) {
      menu.open = true;
      return true;
    }
    return false;
  }

  private startOnboardingTour() {
    if (
      !this.breakpointObserver.isMatched([
        Breakpoints.HandsetPortrait,
        Breakpoints.TabletPortrait,
        Breakpoints.Small
      ])
    ) {
      const tourAlreadySkipped = localStorage.getItem(SKIP_TOUR_KEY);
      if (!tourAlreadySkipped) this.tourService.start();
    }
  }

  openGetFeedback() {
    this.getFeedbackService.openGetFeedback(this.profileService.userProfile);
  }

  getCart() {
    return (
      this.profileService.getPermissionRole() && this.webPageInfo.cartCompanyUrl
    );
  }

  openCart() {
    this.profileService.openCart();
  }

  getChatBot() {
    return (
      this.profileService.getCompanyFrescom() &&
      TenantEnum[this.user.tenant] > -1
    );
  }

  openChatBot() {
    let height = 750;
    let width = 500;
    var left = (screen.width - width) / 2;
    var top = (screen.height - height) / 2;
    window.open(
      '/#/chat-bot',
      'assistenza',
      'width=' +
        width +
        ',height=' +
        height +
        ', top=' +
        top +
        ', left=' +
        left +
        ',scrollbars=no,resizable=no,toolbar=no,location=no,menubar=no,status=no'
    );
  }

  emitGtmItemMenuEvent(
    link_text: string,
    link_url: string,
    link_external?: string
  ) {
    this.googleTagManagerService.pushEvent({
      event: GtmEvent.ItemMenu,
      type: GtmType.Menu,
      link_text,
      link_url: link_external
        ? link_external
        : `${Configuration.host}/#/${link_url}`,
      index: '1'
    });
  }
}
