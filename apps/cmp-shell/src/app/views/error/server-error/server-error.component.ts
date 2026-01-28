import {Component} from '@angular/core';
import {HeaderComponent} from '../../../components/header/header.component';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'aru-server-error',
  templateUrl: './server-error.component.html',
  styleUrls: ['./server-error.component.scss'],
  imports: [HeaderComponent, RouterOutlet]
})
export class ServerErrorComponent {}
