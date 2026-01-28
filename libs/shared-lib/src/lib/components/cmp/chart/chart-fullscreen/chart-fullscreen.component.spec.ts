import {ComponentFixture, TestBed} from '@angular/core/testing';
import {CmpChartFullscreenComponent} from './chart-fullscreen.component';

describe('ChargeChartFullscreenComponent', () => {
  let component: CmpChartFullscreenComponent;
  let fixture: ComponentFixture<CmpChartFullscreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpChartFullscreenComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CmpChartFullscreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
