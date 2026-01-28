import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionConsipComponent } from './section-consip.component';

describe('SectionConsipComponent', () => {
  let component: SectionConsipComponent;
  let fixture: ComponentFixture<SectionConsipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionConsipComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionConsipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
