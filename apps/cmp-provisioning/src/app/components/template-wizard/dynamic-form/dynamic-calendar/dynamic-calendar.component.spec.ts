import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicCalendarComponent} from './dynamic-calendar.component';

describe('DynamicInputComponent', () => {
  let component: DynamicCalendarComponent;
  let fixture: ComponentFixture<DynamicCalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicCalendarComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
