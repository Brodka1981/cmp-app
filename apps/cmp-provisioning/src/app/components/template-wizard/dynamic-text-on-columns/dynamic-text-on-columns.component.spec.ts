import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicTextOnColumnsComponent} from './dynamic-text-on-columns.component';

describe('DynamicTextOnColumnsComponent', () => {
  let component: DynamicTextOnColumnsComponent;
  let fixture: ComponentFixture<DynamicTextOnColumnsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicTextOnColumnsComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicTextOnColumnsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
