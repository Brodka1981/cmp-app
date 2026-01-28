import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ProjectEditCostComponent} from './project-edit-cost.component';

describe('ProjectEditCostComponent', () => {
  let component: ProjectEditCostComponent;
  let fixture: ComponentFixture<ProjectEditCostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProjectEditCostComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectEditCostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
