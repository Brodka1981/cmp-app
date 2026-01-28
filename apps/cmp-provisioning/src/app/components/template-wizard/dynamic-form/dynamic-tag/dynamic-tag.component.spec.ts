import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicTagComponent} from './dynamic-tag.component';

describe('DynamicTagComponent', () => {
  let component: DynamicTagComponent;
  let fixture: ComponentFixture<DynamicTagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicTagComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicTagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
