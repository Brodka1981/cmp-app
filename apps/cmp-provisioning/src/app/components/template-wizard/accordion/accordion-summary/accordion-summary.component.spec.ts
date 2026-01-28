import {ComponentFixture, TestBed} from '@angular/core/testing';

import {AccordionSummaryComponent} from './accordion-summary.component';

describe('AccordionSummaryComponent', () => {
  let component: AccordionSummaryComponent;
  let fixture: ComponentFixture<AccordionSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AccordionSummaryComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccordionSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
