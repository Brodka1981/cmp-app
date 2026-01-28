import {ArrayValidators, CommonValidators, ModalService} from 'shared-lib';
import {CalendarRange, ListItem} from 'shared-lib';
import {Component, OnInit, inject} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {ModalTestComponent} from './modal-test.component';

@Component({
  selector: 'aru-cmp-monitoring-test',
  templateUrl: './test.component.html',
  providers: [ModalService],
  standalone: false
})
export class TestComponent implements OnInit {
  private _fb = inject(FormBuilder);
  private _modalService = inject(ModalService);

  items: ListItem[] = [];
  selectItems: ListItem[] = [];
  template: TemplateBinding = new TemplateBinding();

  form: FormGroup;

  constructor() {
    this.form = this._fb.group({
      selectValue: [null, CommonValidators.required],
      selectMultiValue: [[1, 4], ArrayValidators.minLength(1)],
      text: [null, CommonValidators.required],
      int: [null, [CommonValidators.required]],
      decimal: [null, [CommonValidators.required]],
      textMultiline: [null, CommonValidators.required]
    });
    this.items = [
      new ListItem('hour', 'MONITORING_FILE.MONITORING.FILTERS.TIME.BTN.HOUR'),
      new ListItem('day', 'MONITORING_FILE.MONITORING.FILTERS.TIME.BTN.DAY'),
      new ListItem('week', 'MONITORING_FILE.MONITORING.FILTERS.TIME.BTN.WEEK'),
      new ListItem('month', 'MONITORING_FILE.MONITORING.FILTERS.TIME.BTN.MONTH')
    ];
    this.selectItems = [
      new ListItem(1, 'Roma'),
      new ListItem(2, 'Milano'),
      new ListItem(3, 'Napoli'),
      new ListItem(4, 'Firenze')
    ];
  }

  public reset() {
    this.template = new TemplateBinding();
    this.form.get('selectValue')?.setValue(null);
    this.form.get('selectMultiValue')?.setValue([]);
    this.form.get('text')?.setValue(null);
    this.form.get('int')?.setValue(null);
    this.form.get('decimal')?.setValue(null);
    this.form.get('textMultiline')?.setValue(null);
  }

  public changeMulti() {
    if (this.template.selectMultiValue[0] == 1) {
      this.template.selectMultiValue = [2, 4];
    } else {
      this.template.selectMultiValue = [1, 3];
    }
  }

  ngOnInit() {}

  openModal = (): void => {
    this._modalService.open(ModalTestComponent, {
      data: 'ciao',
      callback: (result) => {
        alert(result);
      }
    });
  };
}

export class TemplateBinding {
  singleValue?: string = 'month';
  multipleValue?: string[] = [];
  int?: number;
  decimal?: number;
  dateValue?: CalendarRange = {
    from: '2023/10/01',
    to: '2023/10/07'
  };
  selectValue?: number = 1;
  selectMultiValue: number[] = [1, 3];
}
