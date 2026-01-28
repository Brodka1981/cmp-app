import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DeploymentTypologiesComponent} from './deployment-typologies.component';

describe('DeploymentTypologiesComponent', () => {
  let component: DeploymentTypologiesComponent;
  let fixture: ComponentFixture<DeploymentTypologiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeploymentTypologiesComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeploymentTypologiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
