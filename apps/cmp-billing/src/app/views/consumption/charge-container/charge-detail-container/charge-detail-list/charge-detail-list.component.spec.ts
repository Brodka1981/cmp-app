import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ChargeDetailListComponent} from './charge-detail-list.component';

describe('ChargeDetailListComponent', () => {
  let component: ChargeDetailListComponent;
  let fixture: ComponentFixture<ChargeDetailListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChargeDetailListComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ChargeDetailListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
