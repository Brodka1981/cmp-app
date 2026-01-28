import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ReceivedAlertsListComponent} from './received-alerts-list.component';

describe('ReceivedAlertsListComponent', () => {
  let component: ReceivedAlertsListComponent;
  let fixture: ComponentFixture<ReceivedAlertsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReceivedAlertsListComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ReceivedAlertsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
