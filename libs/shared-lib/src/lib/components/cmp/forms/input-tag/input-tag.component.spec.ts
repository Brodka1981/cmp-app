import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CmpInputTag} from './input-tag.component';

describe('DynamicTagComponent', () => {
  let component: CmpInputTag;
  let fixture: ComponentFixture<CmpInputTag>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpInputTag]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmpInputTag);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
