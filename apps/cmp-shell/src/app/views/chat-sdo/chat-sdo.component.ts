import {Component, inject, OnDestroy, OnInit, Renderer2} from '@angular/core';
import {Configuration, LoadScriptService} from 'shared-lib';
import {CidSDO, UrlSDO} from '@shell-assets/scripts/chat_sdo/chat_sdo.model';

// @ts-ignore
import {getScriptChatSDO} from '@shell-assets/scripts/chat_sdo/chat_sdo.js';
import {Subscription} from 'rxjs';

const SCRIPT_ID_CHAT_SDO = 'cmp-script-chat-sdo';

@Component({
  selector: 'aru-chat-sdo',
  templateUrl: './chat-sdo.component.html',
  styleUrl: './chat-sdo.component.css'
})
export class ChatSdoComponent implements OnInit, OnDestroy {
  private renderer = inject(Renderer2);
  private loadScriptService = inject(LoadScriptService);

  currentLangSubject$: Subscription;

  ngOnInit() {
    this.loadScriptChatSdo();
  }

  ngOnDestroy() {
    this.removeScriptChatSdo();
  }

  loadScriptChatSdo() {
    this.loadScriptService.loadJsScriptText(
      this.renderer,
      getScriptChatSDO(
        this.getTypeChatSDO(CidSDO),
        this.getTypeChatSDO(UrlSDO)
      ),
      SCRIPT_ID_CHAT_SDO
    );
  }

  removeScriptChatSdo() {
    // const target = document.getElementById('chat-bot');
    // if (target) target.style.display = 'none';
    // this.loadScriptService.removeScript(
    //   this.renderer,
    //   this.getTypeChatSDO(UrlSDO)
    // );
    this.loadScriptService.removeScript(this.renderer, SCRIPT_ID_CHAT_SDO);
  }

  getTypeChatSDO(typeSDO: any) {
    if (Configuration.production) {
      return typeSDO.production;
    } else if (Configuration.stage) {
      return typeSDO.stage;
    } else if (Configuration.dev) {
      return typeSDO.dev;
    } else if (Configuration.local) {
      return typeSDO.local;
    }
  }
}
