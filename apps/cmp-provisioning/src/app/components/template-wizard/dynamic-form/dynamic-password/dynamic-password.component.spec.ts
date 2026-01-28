import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicPasswordComponent} from './dynamic-password.component';

describe('DynamicPasswordComponent', () => {
  let component: DynamicPasswordComponent;
  let fixture: ComponentFixture<DynamicPasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicPasswordComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
