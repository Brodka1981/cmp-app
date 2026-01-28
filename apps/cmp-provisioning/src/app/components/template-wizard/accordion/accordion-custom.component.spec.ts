import {ComponentFixture, TestBed} from '@angular/core/testing';

import {AccordionCustomComponent} from './accordion-custom.component';

describe('AccordionCustomComponent', () => {
  let component: AccordionCustomComponent;
  let fixture: ComponentFixture<AccordionCustomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AccordionCustomComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccordionCustomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
