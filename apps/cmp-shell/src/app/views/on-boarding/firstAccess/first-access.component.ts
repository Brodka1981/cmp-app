import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {FooterComponent} from '../../../components/footer/footer.component';
import {HeaderComponent} from '../../../components/header/header.component';

@Component({
  selector: 'aru-first-access',
  templateUrl: './first-access.component.html',
  styleUrls: ['./first-access.component.scss'],
  imports: [HeaderComponent, RouterOutlet, FooterComponent]
})
export class FirstAccessComponent {}
