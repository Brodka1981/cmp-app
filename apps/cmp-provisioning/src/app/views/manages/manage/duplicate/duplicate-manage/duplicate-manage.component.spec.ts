import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DuplicateManageComponent} from './duplicate-manage.component';

describe('DuplicateManageComponent', () => {
  let component: DuplicateManageComponent;
  let fixture: ComponentFixture<DuplicateManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DuplicateManageComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DuplicateManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
