import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicKeyvalueComponent} from './dynamic-keyvalue.component';

describe('DynamicKeyvalueComponent', () => {
  let component: DynamicKeyvalueComponent;
  let fixture: ComponentFixture<DynamicKeyvalueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicKeyvalueComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicKeyvalueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
