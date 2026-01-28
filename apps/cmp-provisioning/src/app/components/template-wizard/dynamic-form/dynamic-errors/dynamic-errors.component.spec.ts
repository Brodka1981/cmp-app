import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicErrorsComponent} from './dynamic-errors.component';

describe('DynamicErrorsComponent', () => {
  let component: DynamicErrorsComponent;
  let fixture: ComponentFixture<DynamicErrorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicErrorsComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicErrorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
