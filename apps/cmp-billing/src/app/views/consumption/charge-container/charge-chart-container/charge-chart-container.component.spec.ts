import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ChargeChartContainerComponent} from './charge-chart-container.component';

describe('ChargeChartContainerComponent', () => {
  let component: ChargeChartContainerComponent;
  let fixture: ComponentFixture<ChargeChartContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChargeChartContainerComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ChargeChartContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
