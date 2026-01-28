import {ComponentFixture, TestBed} from '@angular/core/testing';
import {CmpChartCardComponent} from './chart-card.component';

describe('ChargeChartComponent', () => {
  let component: CmpChartCardComponent;
  let fixture: ComponentFixture<CmpChartCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpChartCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CmpChartCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
