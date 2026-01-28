import {ComponentFixture, TestBed} from '@angular/core/testing';
import {CmpChartExportComponent} from './chart-export.component';

describe('ChargeChartComponent', () => {
  let component: CmpChartExportComponent;
  let fixture: ComponentFixture<CmpChartExportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpChartExportComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CmpChartExportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
