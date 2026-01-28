import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ProjectResourcesListComponent} from './project-resources-list.component';

describe('ProjectResourcesListComponent', () => {
  let component: ProjectResourcesListComponent;
  let fixture: ComponentFixture<ProjectResourcesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProjectResourcesListComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectResourcesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
