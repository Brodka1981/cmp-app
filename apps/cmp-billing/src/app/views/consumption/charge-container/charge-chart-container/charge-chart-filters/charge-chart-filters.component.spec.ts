import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ChargeChartFiltersComponent} from './charge-chart-filters.component';

describe('ChargeChartFiltersComponent', () => {
  let component: ChargeChartFiltersComponent;
  let fixture: ComponentFixture<ChargeChartFiltersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChargeChartFiltersComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ChargeChartFiltersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
