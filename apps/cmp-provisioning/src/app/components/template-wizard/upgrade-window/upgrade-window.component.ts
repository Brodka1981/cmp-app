import {
  AfterViewInit,
  Component,
  EventEmitter,
  Output,
  ViewChild,
  inject
} from '@angular/core';
import {FormGroup, UntypedFormBuilder} from '@angular/forms';
import {CustomModalComponent} from 'shared-lib';
import {UpgradeValues} from '../../../core/models/UpgradeValues.model';

@Component({
  selector: 'aru-upgrade-window',
  templateUrl: './upgrade-window.component.html',
  styleUrls: ['./upgrade-window.component.scss'],
  standalone: false
})
export class UpgradeWindowComponent implements AfterViewInit {
  private fb = inject(UntypedFormBuilder);

  private readonly instantUpdate = 'now';
  formUpgrade!: FormGroup;
  fieldset: any;
  @Output() closeModal = new EventEmitter<any | null>();

  @ViewChild('upgradeModal')
  private upgradeModal!: CustomModalComponent;

  private upgradeVaues: UpgradeValues;

  constructor() {
    this.formUpgrade = this.fb.group({});
    this.upgradeVaues = new UpgradeValues();
  }

  ngAfterViewInit() {
    if (this.formUpgrade && this.upgradeModal) {
      this.formUpgrade.valueChanges.subscribe((status) => {
        this.upgradeModal.btnDismissDisabled = this.formUpgrade.invalid;
      });
    }
    this.upgradeModal.open();
  }

  dismissCallbackEdit() {
    const windowUpgradeData = this.formatWindowUpgradeData();
    if (windowUpgradeData.upgradeWindows === this.instantUpdate) {
      this.upgradeVaues = {
        currentValue: this.fieldset.newValue,
        newValue: this.fieldset.newValue,
        scheduledUpgrade: false,
        scheduledUpdateDate: null
      };
    } else {
      this.upgradeVaues = {
        currentValue: this.fieldset.currentValue,
        newValue: this.fieldset.newValue,
        scheduledUpgrade: true,
        scheduledUpdateDate: windowUpgradeData.upgradeWindows
      };
    }

    const fieldUpgradeData = this.setfieldUpgradeData();
    this.closeModal.emit(fieldUpgradeData);
  }

  closeCallbackEdit() {
    this.closeModal.emit(null);
    this.upgradeModal.close();
  }

  protected formatWindowUpgradeData() {
    const formatedData: any = {};
    Object.keys(this.formUpgrade.value).forEach((section: any) => {
      Object.entries(this.formUpgrade.value[section]).forEach((entry) => {
        const [key, value] = entry;
        formatedData[key] = value;
      });
    });

    return formatedData;
  }

  private setfieldUpgradeData() {
    const keyTarget = this.fieldset.fieldTarget;
    const fieldUpgradeData = {[keyTarget]: {...this.upgradeVaues}};
    return fieldUpgradeData;
  }
}
