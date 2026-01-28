import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicTimePickerComponent } from './dynamic-time-picker.component';

describe('DynamicTimePickerComponent', () => {
  let component: DynamicTimePickerComponent;
  let fixture: ComponentFixture<DynamicTimePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicTimePickerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicTimePickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
