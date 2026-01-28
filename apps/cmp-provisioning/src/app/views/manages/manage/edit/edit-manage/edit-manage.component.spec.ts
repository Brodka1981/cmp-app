import {ComponentFixture, TestBed} from '@angular/core/testing';

import {EditManageComponent} from './edit-manage.component';

describe('EditManageComponent', () => {
  let component: EditManageComponent;
  let fixture: ComponentFixture<EditManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditManageComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
