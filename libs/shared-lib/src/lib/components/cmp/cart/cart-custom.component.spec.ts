import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CmpCartComponent} from './cart-custom.component';

describe('CartCustomComponent', () => {
  let component: CmpCartComponent;
  let fixture: ComponentFixture<CmpCartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpCartComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmpCartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
