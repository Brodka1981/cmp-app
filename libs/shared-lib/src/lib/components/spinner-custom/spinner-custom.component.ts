import {NgStyle} from '@angular/common';
import {Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit} from '@angular/core';

@Component({
  selector: 'aru-spinner-custom',
  templateUrl: './spinner-custom.component.html',
  styleUrls: ['./spinner-custom.component.scss'],
  imports: [NgStyle],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SpinnerCustomComponent implements OnInit {
  @Input() width: any;
  @Input() height: any;
  style: any;

  ngOnInit() {
    this.style = {
      width: this.width,
      height: this.height
    };
  }
}
