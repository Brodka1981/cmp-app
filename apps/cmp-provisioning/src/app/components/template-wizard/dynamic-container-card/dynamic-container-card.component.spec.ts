import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicContainerCardComponent} from './dynamic-container-card.component';

describe('DynamicContainerCardComponent', () => {
  let component: DynamicContainerCardComponent;
  let fixture: ComponentFixture<DynamicContainerCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicContainerCardComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicContainerCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
