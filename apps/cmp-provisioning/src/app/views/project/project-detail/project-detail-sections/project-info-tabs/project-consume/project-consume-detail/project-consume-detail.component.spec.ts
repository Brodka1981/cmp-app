import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ProjectConsumeDetailComponent} from './project-consume-detail.component';

describe('ProjectConsumeDetailComponent', () => {
  let component: ProjectConsumeDetailComponent;
  let fixture: ComponentFixture<ProjectConsumeDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProjectConsumeDetailComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectConsumeDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
