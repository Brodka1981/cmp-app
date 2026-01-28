import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ReceivedAlertsDetailComponent} from './received-alerts-detail.component';

describe('ReceivedAlertsDetailComponent', () => {
  let component: ReceivedAlertsDetailComponent;
  let fixture: ComponentFixture<ReceivedAlertsDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReceivedAlertsDetailComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ReceivedAlertsDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
