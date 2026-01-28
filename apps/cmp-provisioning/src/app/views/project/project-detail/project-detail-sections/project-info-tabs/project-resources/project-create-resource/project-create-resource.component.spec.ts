import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ProjectCreateResourceComponent} from './project-create-resource.component';

describe('ProjectCreateResourceComponent', () => {
  let component: ProjectCreateResourceComponent;
  let fixture: ComponentFixture<ProjectCreateResourceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProjectCreateResourceComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectCreateResourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
