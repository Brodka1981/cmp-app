import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ProjectInfoListComponent} from './project-info-list.component';

describe('ProjectInfoListComponent', () => {
  let component: ProjectInfoListComponent;
  let fixture: ComponentFixture<ProjectInfoListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProjectInfoListComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectInfoListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
