import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ObservabilityListComponent} from './observability-list.component';

describe('ObservabilityListComponent', () => {
  let component: ObservabilityListComponent;
  let fixture: ComponentFixture<ObservabilityListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ObservabilityListComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ObservabilityListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
