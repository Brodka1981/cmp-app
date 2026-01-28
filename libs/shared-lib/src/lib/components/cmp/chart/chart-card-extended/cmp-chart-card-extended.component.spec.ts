import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CmpChartCardExtendedComponent} from './cmp-chart-card-extended.component';

describe('CardChartComponent', () => {
  let component: CmpChartCardExtendedComponent;
  let fixture: ComponentFixture<CmpChartCardExtendedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpChartCardExtendedComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CmpChartCardExtendedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
