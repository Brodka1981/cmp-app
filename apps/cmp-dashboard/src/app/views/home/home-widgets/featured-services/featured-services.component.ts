import {NgStyle} from '@angular/common';
import {AfterViewInit, Component, inject} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule} from '@ngneat/transloco';
import {CmpLegacyService, SharedLibModule} from 'shared-lib';

@Component({
  selector: 'aru-dashboard-featured-services',
  templateUrl: './featured-services.component.html',
  styleUrls: ['./featured-services.component.scss'],
  imports: [TranslocoModule, SharedLibModule, NgStyle]
})
export class FeaturedServicesComponent implements AfterViewInit {
  private cmpLegacyService = inject(CmpLegacyService);
  private router = inject(Router);

  data: any = [];
  show = false;

  ngAfterViewInit() {
    this.initCard();
  }

  initCard() {
    this.data = [
      /*{
        id: 'card0',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_0.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_0.DESCRIPTION',
        image: '../../../../../assets/images/carousel-50percent.png',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_0.BTN'
        },
        pathLegacy:
          'https://admin.dc1.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=1&ss=True&ssocurrentservice=CloudServer&path=Manage-Server-ServerCreation.aspx?servertype=SMART'
      },*/
      /*{
        id: 'card7',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_7.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_7.DESCRIPTION',
        image: '../../../../../assets/images/carousel7.png',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_7.BTN'
        },
        pathLegacy:
          'https://admin.dc1.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=1&ss=True&ssocurrentservice=CloudServer&path=Backup-Manage-Account-AccountList.aspx'
      },*/
      // {
      //   id: 'card1',
      //   title: 'DASHBOARD_FILE.CAROUSEL.CARD_1.TITLE',
      //   description: 'DASHBOARD_FILE.CAROUSEL.CARD_1.DESCRIPTION',
      //   image: '../../../../../assets/images/carousel1.jpg',
      //   btn: {
      //     title: 'DASHBOARD_FILE.CAROUSEL.CARD_1.BTN'
      //   },
      //   pathLegacy:
      //     'https://admin.dc1.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=1&ss=True&ssocurrentservice=CloudComputing&path=Manage-SharedStorage-SharedStorageList.aspx'
      // },
      {
        id: 'card8',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_8.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_8.DESCRIPTION',
        image: '../../../../../assets/images/carousel8.png',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_8.BTN'
        },
        path: {
          url: '/provisioning/deployments/category/628e41c4f174da4517e2062b/typology/containerRegistry',
          queryParams: {typologies: 'Container'}
        }
      },
      {
        id: 'card9',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_9.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_9.DESCRIPTION',
        image: '../../../../../assets/images/carousel9.png',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_9.BTN'
        },
        path: {
          url: '/provisioning/deployments/category/6694f5a733dad6b1edd61b00/typology/backupContainer',
          queryParams: {typologies: 'Backup'}
        }
      },
      {
        id: 'card5',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_5.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_5.DESCRIPTION',
        image: '../../../../../assets/images/carousel5.jpg',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_5.BTN'
        },
        path: {
          url: '/provisioning/deployments/category/666c14b244a32f10d55384e1/typology/dbaas',
          queryParams: {typologies: 'Database'}
        }
      },
      {
        id: 'card4',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_4.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_4.DESCRIPTION',
        image: '../../../../../assets/images/carousel4.jpg',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_4.BTN'
        },
        pathExt: 'https://www.cloud.it/vmware-on-aruba-cloud'
      },
      {
        id: 'card6',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_6.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_6.DESCRIPTION',
        image: '../../../../../assets/images/carousel6.jpg',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_6.BTN'
        },
        path: {
          url: '/provisioning/deployments/category/654cfc408cca0b3c20c5d750/typology/blockStorage/deployment/ITBG-Bergamo',
          queryParams: {typologies: 'Storage'}
        }
      }
      /*{
        id: 'card2',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_2.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_2.DESCRIPTION',
        image: '../../../../../assets/images/carousel2.png',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_2.BTN'
        },
        pathExt: 'https://www.cloud.it/aruba-cloud-nel-report-idc'
      }*/ /*,
      {
        id: 'card3',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_3.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_3.DESCRIPTION',
        image: '../../../../../assets/images/carousel3.jpg',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_3.BTN'
        },
        pathLegacy:
          'https://admin.dc1.computing.cloud.it/SSOAccess.aspx?lang=it-IT&selectdc=true&dc=1&ss=True&ssocurrentservice=CloudPrivate&path=Manage-PrivateCloud-PrivateCloudList.aspx'
      }*/
      /*,
      {
        id: 'card4',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_4.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_4.DESCRIPTION',
        background: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_4.BTN'
        }
      },
      {
        id: 'card5',
        title: 'DASHBOARD_FILE.CAROUSEL.CARD_5.TITLE',
        description: 'DASHBOARD_FILE.CAROUSEL.CARD_5.DESCRIPTION',
        background: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)',
        btn: {
          title: 'DASHBOARD_FILE.CAROUSEL.CARD_5.BTN'
        }
      }*/
    ];
    this.show = true;
  }

  getStyleImg(card: any) {
    let style: any = {
      width: '100%',
      height: '230px',
      borderRadius: '0.25rem'
    };
    if (card.image) {
      style = {
        ...style,
        backgroundImage: `url(${card.image})`,
        backgroundSize: 'cover',
        backgroundColor: 'rgba(0,0,0,0.2)',
        backgroundBlendMode: 'multiply'
        //backgroundSize: '100% 100%',
        // backgroundRepeat: 'no-repeat'
      };
    }
    if (card.background) {
      style = {...style, background: card.background};
    }
    return style;
  }

  getStyleContainer(card: any) {
    return {
      height: '198px',
      display: 'grid',
      flexWrap: 'wrap',
      padding: '16px',
      color: 'white'
    };
  }

  getStyleTitle(card: any) {
    return {
      fontFamily: 'Lato',
      fontSize: '18px',
      fontWeight: 700,
      lineHeight: '20px',
      paddingBottom: '10px'
    };
  }

  getStyleDes(card: any) {
    return {
      overflow: 'hidden',
      //textOverflow: 'ellipsis',
      //whiteSpace: 'nowrap',
      webkitLineClamp: 5,
      webkitBoxOrient: 'vertical',
      display: '-webkit-box'
    };
  }

  getStyleBtn(card: any) {
    return {
      alignContent: 'end'
    };
  }

  handleBtnConfig(card: any) {
    if (card?.pathLegacy) {
      this.cmpLegacyService.goToLegacy(card.pathLegacy);
    } else if (card?.pathExt) {
      window.open(card?.pathExt, '_blank');
    } else if (card?.path) {
      this.router.navigate([card.path?.url], {
        queryParams: card.path?.queryParams
      });
    }
  }
}
