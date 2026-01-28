import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CmpChartComponent} from './chart.component';

describe('ChartComponent', () => {
  let component: CmpChartComponent;
  let fixture: ComponentFixture<CmpChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpChartComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CmpChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
