import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ResourceDetailContainerComponent} from './resource-detail-container.component';

describe('ResourceDetailContainerComponent', () => {
  let component: ResourceDetailContainerComponent;
  let fixture: ComponentFixture<ResourceDetailContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ResourceDetailContainerComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ResourceDetailContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
