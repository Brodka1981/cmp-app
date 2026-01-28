import {ComponentFixture, TestBed} from '@angular/core/testing';

import {AuditingResourceDetailContainerComponent} from './auditing-resource-detail-container.component';

describe('AuditingResourceDetailContainerComponent', () => {
  let component: AuditingResourceDetailContainerComponent;
  let fixture: ComponentFixture<AuditingResourceDetailContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AuditingResourceDetailContainerComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AuditingResourceDetailContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
