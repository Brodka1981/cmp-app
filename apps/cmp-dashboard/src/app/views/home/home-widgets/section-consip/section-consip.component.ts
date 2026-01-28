import {Component, OnInit} from '@angular/core';
import {ButtonComponent, CardComponent, TranslocoObjectPipe} from 'shared-lib';
import {TranslocoModule} from '@ngneat/transloco';

@Component({
  selector: 'aru-dashboard-section-consip',
  imports: [
    CardComponent,
    TranslocoModule,
    TranslocoObjectPipe,
    ButtonComponent
  ],
  templateUrl: './section-consip.component.html',
  styleUrl: './section-consip.component.css'
})
export class SectionConsipComponent implements OnInit {
  card: any;

  ngOnInit() {
    this.initCard();
  }

  private initCard() {
    this.card = {
      id: 'sectionConsip',
      title: 'DASHBOARD_FILE.SECTION_CONSIP.CARD.TITLE',
      description: '',
      //icon: 'user',
      iconLocal: '',
      buttons: []
    };
  }

  handleSubmitButton(event: any) {}

  handleClickSubmitEvent() {
    window.open('https://www.acn.gov.it/portale/home', '_blank');
  }
}
