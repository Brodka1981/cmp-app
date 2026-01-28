import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicSectionHeaderComponent} from './dynamic-section-header.component';

describe('DynamicSectionHeaderComponent', () => {
  let component: DynamicSectionHeaderComponent;
  let fixture: ComponentFixture<DynamicSectionHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicSectionHeaderComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicSectionHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
