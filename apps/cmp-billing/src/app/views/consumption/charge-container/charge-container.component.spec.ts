import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ChargeContainerComponent} from './charge-container.component';

describe('ChargeContainerComponent', () => {
  let component: ChargeContainerComponent;
  let fixture: ComponentFixture<ChargeContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChargeContainerComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ChargeContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
