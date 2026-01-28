import {Injectable, inject} from '@angular/core';
import * as signalR from '@microsoft/signalr';
import {LogLevel} from '@microsoft/signalr';
import {Configuration} from '../../models/configuration.models';
import {CookieCustomService} from '../cookie-custom/cookie-custom.service';
const XSRF_TOKEN = 'XSRF-TOKEN';

@Injectable({
  providedIn: 'root'
})
export class SignalRService {
  private cookieCustomService = inject(CookieCustomService);
  private hubConnectionBuilder: signalR.HubConnection;

  init() {
    const url = `${Configuration.host}${Configuration.signalRService}`;
    const xsrf_token = this.cookieCustomService.getCookie(XSRF_TOKEN);
    const headers = {'X-XSRF-TOKEN': xsrf_token};
    this.hubConnectionBuilder = new signalR.HubConnectionBuilder()
      .withUrl(url, {
        headers
        //skipNegotiation: true,
        //transport: signalR.HttpTransportType.WebSockets
      })
      .configureLogging(LogLevel.Information)
      .build();
    this.connect();
  }

  private connect() {
    this.hubConnectionBuilder
      .start()
      .then(() => console.info('SignalR: Connection started.......!'))
      .catch((err) =>
        console.error('SignalR: Error while connect with server. Error:', err)
      );
  }

  public onEvent(event: string, callBack: (args: any) => any) {
    this.hubConnectionBuilder.on(event, callBack);
  }

  public offEvent(event: string, callBack?: (args: any) => any) {
    if(callBack){
      this.hubConnectionBuilder.off(event, callBack);
    }
    else {
      this.hubConnectionBuilder.off(event);
    }
  }

  public disconnect() {
    this.hubConnectionBuilder.stop();
  }
}
