import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicToggleContentComponent} from './dynamic-toggle-content.component';

describe('DynamicToggleContentComponent', () => {
  let component: DynamicToggleContentComponent;
  let fixture: ComponentFixture<DynamicToggleContentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicToggleContentComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicToggleContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
