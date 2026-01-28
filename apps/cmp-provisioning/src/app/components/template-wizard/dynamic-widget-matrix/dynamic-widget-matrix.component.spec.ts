import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicWidgetMatrixComponent } from './dynamic-widget-matrix.component';

describe('DynamicWidgetMatrixComponent', () => {
  let component: DynamicWidgetMatrixComponent;
  let fixture: ComponentFixture<DynamicWidgetMatrixComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DynamicWidgetMatrixComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicWidgetMatrixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
