import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ProjectInfoTabsComponent} from './project-info-tabs.component';

describe('ProjectInfoTabsComponent', () => {
  let component: ProjectInfoTabsComponent;
  let fixture: ComponentFixture<ProjectInfoTabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProjectInfoTabsComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectInfoTabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
