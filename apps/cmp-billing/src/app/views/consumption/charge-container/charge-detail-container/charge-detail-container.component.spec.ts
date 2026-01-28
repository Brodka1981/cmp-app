import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ChargeDetailContainerComponent} from './charge-detail-container.component';

describe('ChargeDetailContainerComponent', () => {
  let component: ChargeDetailContainerComponent;
  let fixture: ComponentFixture<ChargeDetailContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChargeDetailContainerComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ChargeDetailContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
