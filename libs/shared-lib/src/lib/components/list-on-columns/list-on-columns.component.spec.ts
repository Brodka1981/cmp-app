import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ListOnColumnsComponent} from './list-on-columns.component';

describe('ListActionComponent', () => {
  let component: ListOnColumnsComponent;
  let fixture: ComponentFixture<ListOnColumnsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListOnColumnsComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListOnColumnsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
