import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CmpModalComponent} from './modal.component';

describe('CmpModalComponent', () => {
  let component: CmpModalComponent;
  let fixture: ComponentFixture<CmpModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpModalComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CmpModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
