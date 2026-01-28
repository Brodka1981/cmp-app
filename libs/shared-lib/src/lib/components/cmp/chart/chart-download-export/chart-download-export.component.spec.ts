import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CmpChartDownloadExportComponent} from './chart-download-export.component';

describe('ChargeChartComponent', () => {
  let component: CmpChartDownloadExportComponent;
  let fixture: ComponentFixture<CmpChartDownloadExportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpChartDownloadExportComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CmpChartDownloadExportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
