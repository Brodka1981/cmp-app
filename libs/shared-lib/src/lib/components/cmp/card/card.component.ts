import {NgTemplateOutlet} from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  Input,
  TemplateRef
} from '@angular/core';
import {AruButtonAreaInterface} from '@morningstar/morningstar/elements';
import {TranslocoModule} from '@ngneat/transloco';

@Component({
  selector: 'cmp-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
  imports: [NgTemplateOutlet, TranslocoModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CmpCardComponent {
  @Input() icon: string = '';
  @Input() header: string = '';
  @Input() infoText?: string; // more
  @Input() transparent = false;
  @Input() buttons: AruButtonAreaInterface[] = [];

  private _body?: string | TemplateRef<any>;
  bodyKind: BodyKind = 'none';
  @Input()
  public set body(value: string | TemplateRef<any> | undefined) {
    this._body = value;
    if (!value) {
      this.bodyKind = 'none';
    } else {
      if (typeof value === 'string') {
        this.bodyKind = 'string';
      } else {
        this.bodyKind = 'template';
      }
    }
  }

  public get body() {
    return this._body;
  }

  public get hasFooter() {
    return this.buttons.length > 0;
  }

  public get hasInfo() {
    return this.infoText != undefined;
  }
}

type BodyKind = 'none' | 'string' | 'template';
