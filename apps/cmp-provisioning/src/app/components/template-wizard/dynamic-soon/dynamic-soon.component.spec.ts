import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicSoonComponent} from './dynamic-soon.component';

describe('DynamicSoonComponent', () => {
  let component: DynamicSoonComponent;
  let fixture: ComponentFixture<DynamicSoonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicSoonComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicSoonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
