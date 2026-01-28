import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {TranslocoModule} from '@ngneat/transloco';
import {
  AlertComponent,
  AruCmpTextComponent,
  CmpInputLookupComponent,
  CmpSelectBoxComponent
} from 'shared-lib';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'aru-vpn-alert-service-step',
  templateUrl: './vpn-alert-service-step.component.html',
  styleUrls: ['./vpn-alert-service-step.component.scss'],
  imports: [
    CmpSelectBoxComponent,
    CmpInputLookupComponent,
    FormsModule,
    ReactiveFormsModule,
    TranslocoModule,
    AlertComponent,
    AruCmpTextComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class VpnAlertServiceStepComponent implements OnInit, OnChanges {
  // Full list of available resources
  @Input() allResources: any[] = [];

  @Input() set serviceForm(form: FormGroup) {
    this._serviceForm = form;
    this.resourceIdFormControl = this._serviceForm.get(
      'resourceId'
    ) as FormControl;
    this.resourceNameFormControl = this._serviceForm.get(
      'resourceName'
    ) as FormControl;
  }

  private _serviceForm: FormGroup;
  @Input() onEdit: boolean = false;

  // Filtered list of resources matching the parent typology and having children
  filteredResources: any[] = [];
  vpcTypologyId: string = 'vpc';
  vpcIdSelected: string = '';
  vpcOptions: SelectOption[] = [];
  vpnTunnelsOptions: SelectOption[] = [];
  vpnTunnelSelected: string[] = [];

  resourceIdFormControl: FormControl;
  resourceNameFormControl: FormControl;

  // Triggered when `allResources` input changes
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['allResources'] && this.allResources?.length) {
      // Filter only resources of the given typology that have children
      this.filteredResources = this.allResources.filter(
        (res) =>
          res.resourceTypologyId === this.vpcTypologyId &&
          Array.isArray(res.resourceChilds) &&
          res.resourceChilds.length > 0
      );

      // Prepare parent options for the dropdown
      this.vpcOptions = this.filteredResources.map((res) => ({
        value: res.resourceId,
        label: res.resourceName
      }));
    }
  }

  ngOnInit() {
    this.clearValueAndValidatorsOnServiceForm();
  }

  private clearValueAndValidatorsOnServiceForm() {
    if (!this.onEdit) {
      Object.keys(this._serviceForm.controls).forEach((key) => {
        let skipKeys = ['serviceTypology', 'serviceCategory'];
        if (!skipKeys.includes(key)) {
          const serviceCtrlTarget = this._serviceForm.controls[key];
          serviceCtrlTarget.reset();
          serviceCtrlTarget.clearValidators();
        }
      });
      this._serviceForm.get('clusterTypology')?.setErrors(null);
    } else {
    }

    this.resourceIdFormControl.setValidators(Validators.required);
    this.resourceNameFormControl.setValidators(Validators.required);
  }

  // Called when a parent resource is selected
  onVpcSelect(vpcId: string): void {
    this.vpcIdSelected = vpcId;

    const selected = this.filteredResources.find((res) =>
      vpcId.includes(res.resourceId)
    );

    if (selected) {
      this.resourceNameFormControl.setValue(selected.resourceName);
    }

    if (selected?.resourceChilds?.length) {
      // Map children into selectable options
      this.vpnTunnelsOptions = selected.resourceChilds.map(
        (child: {name: string}) =>
          <SelectOption>{
            value: child.name,
            label: child.name,
            disabled: true
          }
      );

      //select all child options by default
      this.vpnTunnelSelected = this.vpnTunnelsOptions.map((opt) => opt.value);
    } else {
      // Clear selections if no valid children found
      this.vpnTunnelsOptions = [];
      this.vpnTunnelSelected = [];
    }
  }
}
