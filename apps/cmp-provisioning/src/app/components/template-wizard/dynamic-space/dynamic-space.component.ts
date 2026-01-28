import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'aru-dynamic-space',
  templateUrl: './dynamic-space.component.html',
  styleUrls: ['./dynamic-space.component.scss'],
  standalone: false
})
export class DynamicSpaceComponent implements OnInit {
  @Input() index!: number;
  @Input() fieldset: any;
  style: any;

  constructor() {}

  ngOnInit(): void {
    this.style = {
      padding: this.fieldset?.padding,
      margin: this.fieldset?.margin
    };
  }
}
