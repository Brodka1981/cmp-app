import {ComponentFixture, TestBed} from '@angular/core/testing';

import {SectionScriptComponent} from './section-script.component';

describe('SectionScriptComponent', () => {
  let component: SectionScriptComponent;
  let fixture: ComponentFixture<SectionScriptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SectionScriptComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SectionScriptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
