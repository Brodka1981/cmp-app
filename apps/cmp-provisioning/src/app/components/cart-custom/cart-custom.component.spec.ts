import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CartCustomComponent} from './cart-custom.component';

describe('CartCustomComponent', () => {
  let component: CartCustomComponent;
  let fixture: ComponentFixture<CartCustomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CartCustomComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CartCustomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
