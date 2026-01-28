import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CreatedAlertsListComponent} from './created-alerts-list.component';

describe('CreatedAlertsListComponent', () => {
  let component: CreatedAlertsListComponent;
  let fixture: ComponentFixture<CreatedAlertsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreatedAlertsListComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CreatedAlertsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
