import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CmpModalInfoComponent} from './modal-info.component';

describe('CmpModalComponent', () => {
  let component: CmpModalInfoComponent;
  let fixture: ComponentFixture<CmpModalInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpModalInfoComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CmpModalInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
