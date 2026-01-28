import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  OnInit,
  Output
} from '@angular/core';

//input come array di stringhe, come listItem, come chipItem (listitem + color + icon)
@Component({
  selector: 'aru-chips-custom',
  templateUrl: './chips-custom.component.html',
  styleUrls: ['./chips-custom.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ChipsCustomComponent implements OnInit {
  @Input() value: string = '';
  @Input() kind: string = 'solid';
  @Input() isChipVisible: boolean = true;
  @Output() remove: EventEmitter<string> = new EventEmitter<string>();
  //TODO add click on single element

  constructor() {}

  ngOnInit(): void {}

  testRemoveChipEvent(): void {
    this.isChipVisible = false;
  }

  // Aggiungi un metodo per gestire la rimozione della chip
  removeChip() {
    this.remove.emit(this.value);
  }
}
