import {NgClass} from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  OnInit,
  Output
} from '@angular/core';

@Component({
  selector: 'aru-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss'],
  imports: [NgClass],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AlertComponent implements OnInit {
  @Input() title = '';
  @Input() type = 'info';
  @Input() description: string | null = null;
  @Input() paragraph: any | null = null;
  @Input() buttons: any[] = [];
  @Input() direction: undefined | string = 'horizontal'; // vertical | horizontalù

  @Input() ghostButtonText: undefined | string = '';
  @Input() outlinedButtonText: undefined | string = '';

  @Input() isOpen = true;
  @Input() isClosable = false;
  @Output() handleSubmit = new EventEmitter();
  ghostButton = false;
  outlinedButton = false;

  ngOnInit() {
    /** start workaround morningstar :\ **/
    this.paragraph ? (this.description = '') : null;
    /** end **/
    this.direction = this.direction ?? 'horizontal';
    this.ghostButton = this.ghostButtonText ? true : false;
    this.outlinedButton = this.outlinedButtonText ? true : false;
  }
  submit(data: any) {
    const payload = data.detail.payload;
    if (payload) {
      if (payload.action) this.handleSubmit.emit(payload.action);
      if (payload.href) window.open(payload.href, '_blank');
    }
  }

  close(event: Event) {
    this.isOpen = false;
  }
}
