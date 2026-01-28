import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicCardsSelectComponent} from './dynamic-cards-select.component';

describe('DynamicCardsSelectComponent', () => {
  let component: DynamicCardsSelectComponent;
  let fixture: ComponentFixture<DynamicCardsSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicCardsSelectComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicCardsSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
