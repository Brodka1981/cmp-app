import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ProjectConsumeComponent} from './project-consume.component';

describe('ProjectConsumeComponent', () => {
  let component: ProjectConsumeComponent;
  let fixture: ComponentFixture<ProjectConsumeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProjectConsumeComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectConsumeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
