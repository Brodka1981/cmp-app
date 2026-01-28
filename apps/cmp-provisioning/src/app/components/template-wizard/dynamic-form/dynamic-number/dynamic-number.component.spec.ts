import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicNumberComponent} from './dynamic-number.component';

describe('DynamicNumberComponent', () => {
  let component: DynamicNumberComponent;
  let fixture: ComponentFixture<DynamicNumberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicNumberComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicNumberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
