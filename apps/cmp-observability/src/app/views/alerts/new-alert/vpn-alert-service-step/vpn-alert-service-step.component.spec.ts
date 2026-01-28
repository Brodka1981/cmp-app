import {ComponentFixture, TestBed} from '@angular/core/testing';

import {VpnAlertServiceStepComponent} from './vpn-alert-service-step.component';

describe('VpnAlertServiceStepComponent', () => {
  let component: VpnAlertServiceStepComponent;
  let fixture: ComponentFixture<VpnAlertServiceStepComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VpnAlertServiceStepComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(VpnAlertServiceStepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
