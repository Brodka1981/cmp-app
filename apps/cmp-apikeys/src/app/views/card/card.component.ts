import {NgTemplateOutlet} from '@angular/common';
import {CUSTOM_ELEMENTS_SCHEMA, Component, OnInit, inject} from '@angular/core';
import {Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {SharedLibModule} from 'shared-lib';

@Component({
  selector: 'aru-cmp-apikeys-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
  imports: [TranslocoModule, SharedLibModule, NgTemplateOutlet],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CardComponent implements OnInit {
  private translocoService = inject(TranslocoService);
  private router = inject(Router);

  creditManagementLink: string = '';
  buttons: any = [];
  buttonInfo: any;

  buttonInfoAPI: any;
  buttonsAPI: any = [];

  ngOnInit() {
    this.initApikeys();
    this.initApi();
  }

  private initApikeys() {
    this.buttonInfo = {
      id: 'goToApiKeyInfo',
      text: this.translocoService.translate(
        'APIKEYS_FILE.APIKEYS.CARD.MORE_INFO'
      ),
      skin: 'primary',
      href: this.translocoService.translate(
        'APIKEYS_FILE.APIKEYS.CARD.MORE_INFO_LINK'
      ),
      hasBackground: false,
      kind: 'ghost'
    };
    this.buttons = [
      {
        id: 'goToApiKey',
        text: this.translocoService.translate(
          'APIKEYS_FILE.APIKEYS.CARD.GO_TO'
        ),
        skin: 'primary',
        hasBackground: true,
        payload: {goToTableComponente: true},
        kind: 'outline'
      }
    ];
    this.buttons[0].callback = this.goTo.bind(this);
  }

  private initApi() {
    this.buttonInfoAPI = {
      id: 'knowledgeInfo',
      text: '',
      skin: 'primary',
      hasBackground: false,
      kind: 'ghost'
    };
    this.buttonsAPI = [
      {
        id: 'knowledge',
        text: this.translocoService.translate(
          'APIKEYS_FILE.API.CARD.MORE_INFO'
        ),
        skin: 'primary',
        contentEnd: {
          symbol: 'link-external',
          color: 'neutral'
        },
        hasBackground: true,
        kind: 'outline'
      }
    ];
    this.buttonsAPI[0].callback = this.goToExternalLink.bind(this);
  }

  private goTo() {
    this.router.navigate(['apikeys/list']);
  }

  private goToExternalLink() {
    window.open(
      this.translocoService.translate('APIKEYS_FILE.API.CARD.MORE_INFO_LINK'),
      '_blank'
    );
  }

  handleClickEvent(link: any) {
    console.log(link);
    window.open(link, '_blank');
  }
}
