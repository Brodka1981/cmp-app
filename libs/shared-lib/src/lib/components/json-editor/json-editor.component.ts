import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

interface JsonEditorOptions {
  mode: string;
  modes: string[];
  enableSort: boolean;
  enableTransform: boolean;
}

@Component({
  selector: 'aru-json-editor-wrapper',
  templateUrl: './json-editor.component.html',
  styleUrls: ['./json-editor.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class JsonEditorComponent {
  @Input() json: Object;
  @Input() options: JsonEditorOptions;

  @Output() change = new EventEmitter<any>();
  @Output() modeChange = new EventEmitter<any>();
  @Output() validationFailed = new EventEmitter<any>();

  private readonly defaultJsonEditorArgs = {
    options: {
      mode: 'tree',
      modes: ['code', 'form', 'text', 'tree', 'view', 'preview'],
      enableSort: false,
      enableTransform: false
    },
    json: {
      array: [1, 2, 3],
      boolean: true,
      null: null,
      number: 123,
      object: {a: 'b', c: 'd'},
      string: 'string'
    }
  };

  ngOnInit() {
    this.json = this.json || this.defaultJsonEditorArgs.json;
    this.options = this.options || this.defaultJsonEditorArgs.options;
  }

  onChange(event: Event) {
    const customEvent = event as CustomEvent<any>;
    if (customEvent.detail !== undefined) {
      this.change.emit(customEvent.detail);
    }
  }

  onModeChange(event: Event) {
    const customEvent = event as CustomEvent<any>;
    if (customEvent.detail !== undefined) {
      this.modeChange.emit(customEvent.detail);
    }
  }

  onValidationFailed(event: Event) {
    const customEvent = event as CustomEvent<any>;
    if (customEvent.detail !== undefined) {
      this.validationFailed.emit(customEvent.detail);
    }
  }
}
