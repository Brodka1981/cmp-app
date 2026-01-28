import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicSpaceComponent} from './dynamic-space.component';

describe('DynamicSpaceComponent', () => {
  let component: DynamicSpaceComponent;
  let fixture: ComponentFixture<DynamicSpaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicSpaceComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicSpaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
