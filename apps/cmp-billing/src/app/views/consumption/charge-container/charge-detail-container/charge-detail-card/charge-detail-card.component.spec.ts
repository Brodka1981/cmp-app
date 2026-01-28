import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ChargeDetailCardComponent} from './charge-detail-card.component';

describe('ChargeDetailCardComponent', () => {
  let component: ChargeDetailCardComponent;
  let fixture: ComponentFixture<ChargeDetailCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChargeDetailCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ChargeDetailCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
