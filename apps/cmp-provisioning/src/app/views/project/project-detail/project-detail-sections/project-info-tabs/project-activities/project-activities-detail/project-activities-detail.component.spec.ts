import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ProjectActivitiesDetailComponent} from './project-activities-detail.component';

describe('ProjectActivitiesDetailComponent', () => {
  let component: ProjectActivitiesDetailComponent;
  let fixture: ComponentFixture<ProjectActivitiesDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProjectActivitiesDetailComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectActivitiesDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
