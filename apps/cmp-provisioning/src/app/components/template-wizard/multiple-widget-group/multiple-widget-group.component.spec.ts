import {ComponentFixture, TestBed} from '@angular/core/testing';

import {MultipleWidgetGroupComponent} from './multiple-widget-group.component';

describe('MultipleWidgetGroupComponent', () => {
  let component: MultipleWidgetGroupComponent;
  let fixture: ComponentFixture<MultipleWidgetGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MultipleWidgetGroupComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MultipleWidgetGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
