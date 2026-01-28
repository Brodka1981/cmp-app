import {Component, CUSTOM_ELEMENTS_SCHEMA, Input} from '@angular/core';

@Component({
  selector: 'aru-cmp-text',
  templateUrl: './text.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AruCmpTextComponent {
  @Input() text: string;
  private _color: string;
  @Input()
  get color() {
    return this._color;
  }
  set color(value: string) {
    if (value === 'primary') value = 'info';
    this._color = value || this._color;
  }

  @Input() weight?: string = 'normal';
  private _size = 'md';
  @Input()
  get size() {
    return this._size;
  }
  set size(value: string) {
    if (value === 'xl') this.isTitle = true;
    this._size = value || this._size;
  }

  isTitle = false;

  private _titleTag = 3;

  @Input()
  get titleTag() {
    return this._titleTag;
  }

  set titleTag(value: number) {
    if (value) this.isTitle = true;
    this._titleTag = value || this._titleTag;
  }
}
