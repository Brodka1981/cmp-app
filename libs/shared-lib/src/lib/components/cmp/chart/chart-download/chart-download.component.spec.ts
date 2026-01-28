import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CmpChartDownloadComponent} from './chart-download.component';

describe('ChargeChartComponent', () => {
  let component: CmpChartDownloadComponent;
  let fixture: ComponentFixture<CmpChartDownloadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpChartDownloadComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CmpChartDownloadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
